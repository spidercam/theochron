export function tokenizeQuery(raw: string): string[] {
  return raw.trim().toLowerCase().split(/\s+/).filter(Boolean);
}

export function matchesTokens(
  haystack: string,
  tokens: readonly string[],
): boolean {
  if (!tokens.length) return true;
  const lower = haystack.toLowerCase();
  return tokens.every((tok) => lower.includes(tok));
}
