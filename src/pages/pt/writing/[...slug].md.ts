import { topicTitles } from "../../../utils/topics.ts";
import { type CollectionEntry, getCollection } from "astro:content";
import type { APIRoute } from "astro";

import ptProse from "../../../i18n/prose/pt.ts";
import { postAlternates, routablePosts } from "../../../utils/content.ts";
import { markdownResponse } from "../../../utils/markdown/page.ts";
import { seriesForPost } from "../../../utils/series.ts";

/**
 * `/pt/writing/<slug>.md`. Paths come from `routablePosts`, the same list the HTML
 * pages are generated from, so a draft never has a Markdown twin its page does
 * not also have.
 */
export async function getStaticPaths() {
  const [posts, series] = await Promise.all([getCollection("writing"), getCollection("series")]);

  return routablePosts(posts, "pt").map((post) => ({
    params: { slug: post.data.slug },
    props: { post, alternates: postAlternates(posts, post), position: seriesForPost(series, posts, post) },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const { post, alternates, position } = props as {
    post: CollectionEntry<"writing">;
    alternates: ReturnType<typeof postAlternates>;
    position: ReturnType<typeof seriesForPost>;
  };

  return markdownResponse(
    {
      title: post.data.title,
      description: post.data.description,
      path: `/pt/writing/${post.data.slug}`,
      locale: "pt",
      date: post.data.date,
      kind: post.data.kind,
      topics: await topicTitles(post),
      draft: post.data.draft,
      series: position && {
        title: position.series.title,
        path: position.series.href,
        part: position.part.number,
      },
      alternates,
    },
    post.body ?? "",
    ptProse,
  );
};
