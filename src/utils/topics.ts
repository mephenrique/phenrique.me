import { getCollection, type CollectionEntry } from "astro:content";

import type { WritingDictionary } from "../i18n/writing/types.ts";
import { listedPosts } from "./content.ts";
import { LOCALES, localizedPath, type Alternates, type Locale } from "./i18n-routes.ts";
import { postCardFor, type WritingCard } from "./writing-cards.ts";

type Post = CollectionEntry<"writing">;
type Topic = CollectionEntry<"topics">;

/**
 * A topic has a page, and is linked, once this many posts share it. With one,
 * its page would list only the post the reader came from.
 */
const MIN_POSTS = 2;

export interface TopicLink {
  title: string;
  href: string;
}

function linkFor(topic: Topic, locale: Locale): TopicLink {
  const { title, slug } = topic.data[locale];
  return { title, href: localizedPath(`/writing/topics/${slug}`, locale) };
}

function postsAbout(topic: Topic, posts: Post[], locale: Locale): Post[] {
  return listedPosts(posts, locale).filter((post) => post.data.topics.includes(topic.id));
}

function hasPage(topic: Topic, posts: Post[], locale: Locale): boolean {
  return postsAbout(topic, posts, locale).length >= MIN_POSTS;
}

/** A post's topics in the order it lists them. An unknown one fails the build. */
async function topicsOf(post: Post): Promise<Topic[]> {
  const topics = await getCollection("topics");

  return post.data.topics.map((id) => {
    const topic = topics.find((t) => t.id === id);
    if (!topic) throw new Error(`Unknown topic "${id}" in ${post.id}`);
    return topic;
  });
}

/** Every topic a post names, linked or not, for its Markdown twin. */
export async function topicTitles(post: Post): Promise<string[]> {
  return (await topicsOf(post)).map((topic) => topic.data[post.data.locale].title);
}

/** The topics worth offering at the end of a post: those with another post to read. */
export async function topicLinks(post: Post): Promise<TopicLink[]> {
  const { locale } = post.data;
  const posts = await getCollection("writing");

  return (await topicsOf(post)).filter((topic) => hasPage(topic, posts, locale)).map((topic) => linkFor(topic, locale));
}

export interface TopicPage extends TopicLink {
  slug: string;
  description: string;
  alternates: Alternates;
  cards: WritingCard[];
}

/**
 * Every topic page in one locale. Series are not listed: their parts are, and
 * each says which part of the series it is.
 */
export async function topicPages(locale: Locale, dict: WritingDictionary): Promise<TopicPage[]> {
  const [topics, posts, series] = await Promise.all([
    getCollection("topics"),
    getCollection("writing"),
    getCollection("series"),
  ]);
  const postCard = postCardFor(posts, series, locale, dict);
  const slugs = new Set<string>();

  for (const topic of topics) {
    const { slug } = topic.data[locale];
    if (slugs.has(slug)) throw new Error(`Duplicate ${locale} topic slug: ${slug}`);
    slugs.add(slug);
  }

  return topics
    .filter((topic) => hasPage(topic, posts, locale))
    .map((topic) => ({
      ...linkFor(topic, locale),
      slug: topic.data[locale].slug,
      description: `${topic.data[locale].title}: ${dict.topics.about}`,
      // The other language may not have enough posts for a page of its own yet.
      alternates: Object.fromEntries(
        LOCALES.filter((l) => hasPage(topic, posts, l)).map((l) => [l, linkFor(topic, l).href]),
      ),
      cards: postsAbout(topic, posts, locale).map(postCard),
    }))
    .sort((a, b) => a.title.localeCompare(b.title, locale));
}
