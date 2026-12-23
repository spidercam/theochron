// Content fingerprint only. A changed quote or URL needs a fresh review.
export function signature(item: { url: string; quote?: string }) {
  let value = 2166136261;
  const text = item.url.split("#")[0] + "\n" + item.quote;
  for (let i = 0; i < text.length; i++)
    value = Math.imul(value ^ text.charCodeAt(i), 16777619);
  return (value >>> 0).toString(36);
}
