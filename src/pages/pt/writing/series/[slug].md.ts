import { getCollection, type CollectionEntry } from "astro:content";
import type { APIRoute } from "astro";

import prose from "../../../../i18n/prose/pt.ts";
import dict from "../../../../i18n/writing/pt.ts";
import { seriesMarkdownResponse } from "../../../../utils/markdown/series.ts";
import { resolveSeries, seriesAlternates, seriesForLocale } from "../../../../utils/series.ts";

/** `/pt/writing/series/<slug>.md`, from the same list as the HTML pages. */
export async function getStaticPaths() {
  const entries = seriesForLocale(await getCollection("series"), "pt");
  return entries.map((entry) => ({ params: { slug: entry.data.slug }, props: { entry } }));
}

export const GET: APIRoute = async ({ props }) => {
  const { entry } = props as { entry: CollectionEntry<"series"> };
  const [entries, posts] = await Promise.all([getCollection("series"), getCollection("writing")]);

  return seriesMarkdownResponse(entry, resolveSeries(entry, posts), seriesAlternates(entries, entry), dict, prose);
};
