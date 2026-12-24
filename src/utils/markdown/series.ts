import type { CollectionEntry } from "astro:content";

import type { ProseDictionary } from "../../i18n/prose/types.ts";
import type { WritingDictionary } from "../../i18n/writing/types.ts";
import type { Alternates } from "../i18n-routes.ts";
import type { Series, SeriesPart } from "../series.ts";
import { markdownResponse } from "./page.ts";

/** One part of the reading order, with the same status label the page shows. */
function partItem(part: SeriesPart, dict: WritingDictionary): string {
  const title = part.href ? `[${part.title}](${new URL(`${part.href}.md`, import.meta.env.SITE).href})` : part.title;
  const status = !part.href ? ` (${dict.series.planned})` : part.draft ? ` (${dict["draft-label"]})` : "";

  return `${part.number}. ${title}${status}: ${part.question}`;
}

/** The Markdown twin of a series page: the introduction, then the reading order. */
export function seriesMarkdownResponse(
  entry: CollectionEntry<"series">,
  series: Series,
  alternates: Alternates,
  dict: WritingDictionary,
  prose: ProseDictionary,
): Response {
  const body = [
    series.description,
    entry.body ?? "",
    `## ${dict.series["reading-order"]}`,
    series.parts.map((part) => partItem(part, dict)).join("\n"),
  ].join("\n\n");

  return markdownResponse(
    { title: series.title, description: series.description, path: series.href, locale: entry.data.locale, alternates },
    body,
    prose,
  );
}
