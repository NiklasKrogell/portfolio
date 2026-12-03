export type Lang = "fi" | "en";

export function getSlug(entry: {id: string}) {
  return entry.id.split("/").slice(1).join("/");
}
