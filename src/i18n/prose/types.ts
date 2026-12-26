/**
 * Strings that belong to rendered Markdown rather than to any one page.
 *
 * These are consumed in two places that cannot reach an Astro dictionary on
 * their own: the Comark parse step (which injects the footnote section heading)
 * and the React components in the prose registry (which render static HTML at
 * build time, with no access to `Astro.currentLocale`). Both receive the
 * dictionary explicitly — see `parseContent` and `createProseComponents`.
 */
export interface ProseDictionary {
  /** Heading above the footnote list the parser appends to a document. */
  "footnotes-label": string;
  /** Accessible name for the scroll region wrapped around a wide table. */
  "table-label": string;
  /** Back-reference title on a footnote's return link. */
  "footnote-back": string;
  /** Default callout labels, overridable per block with `title`. */
  "callout-note": string;
  "callout-warning": string;
  "callout-insight": string;
  /** `::tweet`: what its body was translated from, and the original's disclosure. */
  "tweet-translated-from-en": string;
  "tweet-translated-from-pt": string;
  "tweet-show-original": string;
  "tweet-hide-original": string;
  /** Label introducing an `::aside` block. */
  "aside-label": string;
  /** Label for the link under the prose that returns to the top of the page. */
  "top-label": string;
  /** Table of contents: its accessible name, and the panel's title. */
  "toc-label": string;
  /** Read by screen readers after a link that opens in a new tab. */
  "new-tab": string;
}
