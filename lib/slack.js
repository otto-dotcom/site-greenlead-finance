import { requireEnv } from "./util.js";

const SLACK_POST_MESSAGE_URL = "https://slack.com/api/chat.postMessage";

export async function postBookOfTheDay({ book, heroImageUrl, conceptImages }) {
  const token = requireEnv("SLACK_BOT_TOKEN");
  const channel = requireEnv("SLACK_CHANNEL_ID");

  const blocks = [
    {
      type: "section",
      text: {
        type: "mrkdwn",
        text: `📚 *Book of the Day: ${book.title}* — ${book.author}\n${book.hook}`,
      },
    },
    {
      type: "image",
      image_url: heroImageUrl,
      alt_text: `${book.title} — Book of the Day`,
      title: { type: "plain_text", text: "Book of the Day" },
    },
    ...conceptImages.map(({ concept, url }) => ({
      type: "image",
      image_url: url,
      alt_text: concept.title,
      title: { type: "plain_text", text: concept.title },
    })),
  ];

  const res = await fetch(SLACK_POST_MESSAGE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      channel,
      text: `Book of the Day: ${book.title} — ${book.author}`,
      blocks,
    }),
  });

  const data = await res.json();
  if (!data.ok) {
    throw new Error(`Slack post failed: ${data.error}`);
  }
  return { ts: data.ts, channel: data.channel };
}
