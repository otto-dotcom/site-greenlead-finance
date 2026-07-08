import { pickBookOfDay } from "../lib/books.js";
import { buildHeroPrompt, buildConceptPrompt } from "../lib/prompts.js";
import { generateImage } from "../lib/higgsfield.js";
import { postBookOfTheDay } from "../lib/slack.js";

const CONCEPTS_PER_BOOK = Number(process.env.CONCEPTS_PER_BOOK || 4);

function isAuthorized(req) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  return req.headers.authorization === `Bearer ${secret}`;
}

export default async function handler(req, res) {
  if (!isAuthorized(req)) {
    res.status(401).json({ ok: false, error: "Unauthorized" });
    return;
  }

  try {
    const book = pickBookOfDay();
    const referenceImageUrl = process.env.HIGGSFIELD_LOGO_REFERENCE_URL;
    const concepts = book.concepts.slice(0, CONCEPTS_PER_BOOK);

    const [heroImageUrl, conceptImages] = await Promise.all([
      generateImage({
        prompt: buildHeroPrompt(book),
        aspectRatio: "1:1",
        referenceImageUrl,
      }),
      Promise.all(
        concepts.map(async (concept) => ({
          concept,
          url: await generateImage({
            prompt: buildConceptPrompt(book, concept),
            aspectRatio: "9:16",
            referenceImageUrl,
          }),
        }))
      ),
    ]);

    const slackResult = await postBookOfTheDay({ book, heroImageUrl, conceptImages });

    res.status(200).json({
      ok: true,
      book: book.title,
      images: 1 + conceptImages.length,
      slack: slackResult,
    });
  } catch (err) {
    console.error("book-of-the-day failed:", err);
    res.status(500).json({ ok: false, error: err.message });
  }
}
