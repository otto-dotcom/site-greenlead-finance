// Brand lock: every generated image must carry these tokens so the daily
// set reads as one cohesive feed. See handoff doc section 3.
export const STYLE_TOKENS =
  "black background, metallic gold and white accents, minimalist luxury " +
  "finance-podcast aesthetic, high contrast, elegant serif + clean sans " +
  "typography, thin gold divider lines, premium editorial layout";

export function buildHeroPrompt(book) {
  return (
    `Minimalist luxury "Book of the Day" announcement card. ${STYLE_TOKENS}. ` +
    `Small gold label at the top: "BOOK OF THE DAY". Large elegant serif ` +
    `headline: "${book.title}". Smaller white subtitle: "by ${book.author}". ` +
    `Thin gold divider line beneath the title. Original typographic ` +
    `composition only — do not reproduce any existing book cover artwork, ` +
    `logos, or imagery. 1:1 square format.`
  );
}

export function buildConceptPrompt(book, concept) {
  return (
    `Minimalist luxury quote card. Black background (#000). Headline in ` +
    `metallic gold: "${concept.title}". One supporting line in white: ` +
    `"${concept.blurb}". Thin gold divider. Editorial finance-podcast ` +
    `branding, consistent with a "Book of the Day: ${book.title}" series. ` +
    `9:16. High contrast.`
  );
}
