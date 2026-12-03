import { getCollection } from "astro:content";
import type { Lang } from "./i18n";

export async function getProjects(lang: Lang) {
  const projects = await getCollection("projects", ({ id, data }) =>
    id.startsWith(`${lang}/`) && (import.meta.env.DEV || !data.draft),
  );

  return projects.sort((a, b) => {
    if (a.data.featured !== b.data.featured) return a.data.featured ? -1 : 1;
    return b.data.date.valueOf() - a.data.date.valueOf();
  });
}
