const WORDS_PER_MINUTE = 220;

/** Minutes it takes to read a post. Code blocks and diagrams aren't counted. */
export function getReadingTime(body = ""): number {
  const prose = body.replace(/```[\s\S]*?```/g, "");
  const words = prose.split(/\s+/).filter(word => /\w/.test(word));
  return Math.max(1, Math.round(words.length / WORDS_PER_MINUTE));
}
