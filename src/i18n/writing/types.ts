import type { WritingKind } from "../../utils/writing-kinds.ts";

export interface WritingDictionary {
  "page-title": string;
  topics: {
    title: string;
    description: string;
    /** Label on the link back to the list of topics. */
    back: string;
    /** Meta description of one topic, after its name: "Faith: articles and notes." */
    about: string;
  };
  /** Meta description for the article index. */
  "page-description": string;
  /** Label on the link back to the article index, shown above a post. */
  "back-to-index": string;
  /** Suffix after the number of minutes a post takes to read. */
  "reading-time": string;
  "draft-label": string;
  /** Accessible name of the Articles/Notes filter above the index. */
  "filter-label": string;
  /** The filter's unfiltered option. */
  "filter-all": string;
  /** Per-kind copy, keyed by `WritingKind`. */
  kinds: Record<
    WritingKind,
    {
      /** Filter option and `<title>` prefix: "Notes". */
      plural: string;
      /** Marker on a post of this kind: "Note". */
      singular: string;
      /** Meta description of the filtered index. */
      description: string;
      /** Heading of the filtered index when it has nothing in it. */
      empty: string;
    }
  >;
  /** Copy for articles that belong to a series, and for the series page. */
  series: {
    label: string;
    /** Link to the index of series, and its `<title>` prefix. */
    plural: string;
    /** Meta description of the index of series. */
    description: string;
    /** Heading of the index of series when there are none. */
    empty: string;
    /** Label on the link back to the index of series. */
    "back-to-index": string;
    /** "Part 1 of 3" is assembled from `part` and `of`. */
    part: string;
    of: string;
    /** Unit after the number of parts: "3 parts". */
    parts: string;
    /** Heading of the list of parts, and accessible name of the article's outline. */
    "reading-order": string;
    /** Link from an article to the series page. */
    overview: string;
    /** Marks a part that has no article yet. */
    planned: string;
    /** Accessible name of the navigation at the end of an article. */
    continue: string;
    next: string;
    /** Replaces `next` when the next part is only planned. */
    "coming-next": string;
    /** Replaces `next` on the last part, above a link to the series. */
    end: string;
  };
  /** Shown in place of the index when no post has been published yet. */
  "empty-state": {
    title: string;
    description: string;
  };
}
