import results from "./sourceAudit.json";
import { signature } from "./signature";
export function auditLabel(item: { url: string; quote?: string }) {
  if (!item.quote) return "Paraphrase";
  const status = (results as Record<string, string>)[signature(item)];
  return status === "matched"
    ? "Text match"
    : status === "unavailable"
      ? "Source unavailable"
      : status === "review"
        ? "Wording needs review"
        : "Unchecked";
}
import editions from "./editions.json";
export function editionCredit(item: { url: string }) {
  const url = item.url.split("#")[0];
  const info = (editions as Record<string, string[]>)[url];
  return info ? `${info[1]} · Translated by ${info[0]}` : new URL(url).hostname;
}
