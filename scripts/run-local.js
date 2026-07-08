// Manual end-to-end test runner: exercises the same pipeline as
// api/book-of-the-day.js without needing a deployed route or CRON_SECRET.
// Usage: cp .env.example .env && fill it in && npm run book-of-the-day
import { pickBookOfDay } from "../lib/books.js";
import { buildHeroPrompt, buildConceptPrompt } from "../lib/prompts.js";
import { generateImage } from "../lib/higgsfield.js";
import { postBookOfTheDay } from "../lib/slack.js";

const CONCEPTS_PER_BOOK = Number(process.env.CONCEPTS_PER_BOOK || 4);

async function main() {
  const book = pickBookOfDay();
  console.log(`Book of the day: ${book.title} — ${book.author}`);

  const referenceImageUrl = process.env.HIGGSFIELD_LOGO_REFERENCE_URL;
  const concepts = book.concepts.slice(0, CONCEPTS_PER_BOOK);

  console.log("Generating hero + concept images...");
  const [heroImageUrl, conceptImages] = await Promise.all([
    generateImage({ prompt: buildHeroPrompt(book), aspectRatio: "1:1", referenceImageUrl }),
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

  console.log("Hero image:", heroImageUrl);
  conceptImages.forEach(({ concept, url }) => console.log(`${concept.title}:`, url));

  const slackResult = await postBookOfTheDay({ book, heroImageUrl, conceptImages });
  console.log("Posted to Slack:", slackResult);
}

main().catch((err) => {
  console.error("Local run failed:", err);
  process.exit(1);
});
