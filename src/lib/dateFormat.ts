import type { Lang } from "./blog";

export function formatDate(date: Date, lang: Lang) {
  return new Intl.DateTimeFormat(lang === "fi" ? "fi-FI" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}
