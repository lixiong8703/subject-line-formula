// Self-checks for the house gate and the sponsor's word cap.
// Gate (kit RULES.txt): /output/entry.txt is UTF-8 text of 1 to 280
// characters, not only whitespace. Sponsor/judge cap: formula plus
// filled example under 40 words in total (whitespace-split count).
export const MAX_CHARS = 280;
export const MAX_WORDS = 39; // "fewer than 40 words"

export function countWords(text: string): number {
  return text.split(/\s+/).filter((token) => token.length > 0).length;
}

export function validateEntry(text: string): { words: number; chars: number } {
  const chars = [...text].length;
  const words = countWords(text);
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry.txt must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (words > MAX_WORDS) {
    throw new Error(`formula + example must be under 40 words, got ${words}`);
  }
  if (!text.startsWith("Formula: ") || !text.includes("\nExample: ")) {
    throw new Error("entry must be a Formula line plus an Example line");
  }
  const slots = text.match(/\[[^\]]+\]/g) ?? [];
  if (slots.length === 0) {
    throw new Error("formula must contain fill-in slots like [Trigger]");
  }
  return { words, chars };
}
