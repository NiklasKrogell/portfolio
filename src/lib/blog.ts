import { getCollection, type CollectionEntry } from "astro:content";

export type Lang = "fi" | "en";

export async function getPosts(lang: Lang) {
  const posts = await getCollection("blog", ({ id, data }: CollectionEntry<"blog">) => {
    const isRightLang = id.startsWith(`${lang}/`);
    const isVisible = import.meta.env.DEV || !data.draft;
    return isRightLang && isVisible;
  });

  return posts.sort(
    (a: CollectionEntry<"blog">, b: CollectionEntry<"blog">) =>
      b.data.date.valueOf() - a.data.date.valueOf(),
  );
}

export function getPostSlug(post: CollectionEntry<"blog">) {
  return post.id.split("/").slice(1).join("/");
}
