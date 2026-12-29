import type { WritingDictionary } from "./types";

const en: WritingDictionary = {
  topics: {
    title: "Topics",
    description: "Browse articles and notes by topic.",
    back: "Back to topics",
    about: "articles and notes.",
  },
  "page-title": "Writing",
  "page-description": "Articles and notes on topics I am passionate about.",
  "back-to-index": "Back to writing",
  "draft-label": "Draft",
  "filter-label": "Filter by type",
  "filter-all": "All",
  kinds: {
    article: {
      plural: "Articles",
      singular: "Article",
      description: "Longer, comprehensive pieces on topics I am passionate about.",
      empty: "No articles yet",
    },
    note: {
      plural: "Notes",
      singular: "Note",
      description: "Short notes: one thought each, written down while it is fresh.",
      empty: "No notes yet",
    },
  },
  "reading-time": "min read",
  series: {
    label: "Series",
    plural: "Series",
    description: "Articles that belong together, in the order to read them.",
    empty: "No series yet",
    "back-to-index": "Back to all series",
    part: "Part",
    of: "of",
    parts: "parts",
    "reading-order": "Reading order",
    overview: "About this series",
    planned: "Planned",
    continue: "Continue the series",
    next: "Next in the series",
    "coming-next": "Planned next",
    end: "End of the series",
  },
  "empty-state": {
    title: "Nothing here yet",
    description: "The first pieces are still being written. There will be something to read here soon.",
  },
};

export default en;
