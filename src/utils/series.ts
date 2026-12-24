import type { CollectionEntry } from "astro:content";

import { routablePosts } from "./content.ts";
import { LOCALES, localizedPath, type Alternates, type Locale } from "./i18n-routes.ts";

/**
 * A series is an ordered list of questions, each answered by one article.
 *
 * The series file owns the order and the questions; an article does not know it
 * belongs to one. That keeps "Part 2 of 3" in a single place, and lets a part be
 * announced before it is written: it links as soon as its post exists.
 */

export interface SeriesPart {
  number: number;
  title: string;
  question: string;
  /** Unset while the part is planned: there is no page to send a reader to. */
  href?: string;
  draft: boolean;
}

export interface Series {
  title: string;
  description: string;
  href: string;
  parts: SeriesPart[];
}

export function seriesPath(entry: CollectionEntry<"series">): string {
  return localizedPath(`/writing/series/${entry.data.slug}`, entry.data.locale);
}

export function resolveSeries(entry: CollectionEntry<"series">, posts: CollectionEntry<"writing">[]): Series {
  const { locale } = entry.data;
  const local = routablePosts(posts, locale);

  const parts = entry.data.parts.map((part, index): SeriesPart => {
    const post = part.post === undefined ? undefined : local.find((p) => p.data.translationKey === part.post);
    const title = post?.data.title ?? part.title;

    // A mistyped key would otherwise ship as a part with no name.
    if (title === undefined) {
      throw new Error(
        `Series "${entry.data.slug}", part ${index + 1}: no ${locale} post has the translationKey "${part.post}", and the part has no title of its own.`,
      );
    }

    return {
      number: index + 1,
      title,
      question: part.question,
      href: post && localizedPath(`/writing/${post.data.slug}`, locale),
      draft: post?.data.draft === true,
    };
  });

  return { title: entry.data.title, description: entry.data.description, href: seriesPath(entry), parts };
}

export interface SeriesPosition {
  series: Series;
  part: SeriesPart;
}

/** The series an article belongs to and its place in it, if any. */
export function seriesForPost(
  entries: CollectionEntry<"series">[],
  posts: CollectionEntry<"writing">[],
  post: CollectionEntry<"writing">,
): SeriesPosition | undefined {
  const key = post.data.translationKey;
  if (key === undefined) return undefined;

  for (const entry of entries) {
    if (entry.data.locale !== post.data.locale) continue;

    const index = entry.data.parts.findIndex((part) => part.post === key);
    if (index === -1) continue;

    const series = resolveSeries(entry, posts);
    return { series, part: series.parts[index] };
  }

  return undefined;
}

export function seriesForLocale(entries: CollectionEntry<"series">[], locale: Locale): CollectionEntry<"series">[] {
  return entries.filter((entry) => entry.data.locale === locale);
}

/** Series slugs are translated, like article slugs, so the pair is declared. */
export function seriesAlternates(entries: CollectionEntry<"series">[], entry: CollectionEntry<"series">): Alternates {
  return Object.fromEntries(
    LOCALES.flatMap((locale) => {
      const match = seriesForLocale(entries, locale).find((s) => s.data.translationKey === entry.data.translationKey);
      return match ? [[locale, seriesPath(match)] as const] : [];
    }),
  );
}
