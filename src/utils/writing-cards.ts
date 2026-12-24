import type { CollectionEntry } from "astro:content";
import type { WritingDictionary } from "../i18n/writing/types.ts";
import { localizedPath, type Locale } from "./i18n-routes.ts";
import { seriesForPost, type Series } from "./series.ts";

export interface WritingCard {
  href: string;
  title: string;
  description: string;
  labels: string[];
  draftLabel?: string;
  date?: string;
  dateTime?: string;
}

export function seriesCard(series: Series, dict: WritingDictionary): WritingCard {
  return {
    href: series.href,
    title: series.title,
    description: series.description,
    labels: [`${series.parts.length} ${dict.series.parts}`],
  };
}

/** Series positions need the full collection even when the visible posts are filtered. */
export function postCardFor(
  posts: CollectionEntry<"writing">[],
  series: CollectionEntry<"series">[],
  locale: Locale,
  dict: WritingDictionary,
  showKind = true,
) {
  const dateFormatter = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    // Dates are authored as plain YAML days and parsed as UTC midnight; formatting
    // in the build machine's zone would render the previous day west of Greenwich.
    timeZone: "UTC",
  });

  return (post: CollectionEntry<"writing">): WritingCard => {
    const labels = showKind && post.data.kind === "note" ? [dict.kinds.note.singular] : [];
    const position = seriesForPost(series, posts, post);
    if (position)
      labels.push(`${dict.series.part} ${position.part.number} ${dict.series.of} ${position.series.parts.length}`);
    return {
      href: localizedPath(`/writing/${post.data.slug}`, locale),
      title: post.data.title,
      description: post.data.description,
      labels,
      draftLabel: post.data.draft ? dict["draft-label"] : undefined,
      date: dateFormatter.format(post.data.date),
      dateTime: post.data.date.toISOString(),
    };
  };
}
