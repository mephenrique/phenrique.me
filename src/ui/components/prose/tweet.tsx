import type { ReactNode } from "react";

import { css } from "../../../../styled-system/css";
import type { ProseDictionary } from "../../../i18n/prose/types.ts";

/**
 * `::tweet{author="Mark Chen" href="https://x.com/markchen90/status/…"}`
 * renders an X post as first-party, static HTML. The Markdown between the
 * directive markers is the post body, so emphasis and links keep working.
 *
 * `avatar` should point at an image under `public/`. It is optional: when it is
 * absent, the card uses the author's initial and makes no third-party request.
 * A referenced post is another `::tweet`, nested with Comark's `:::` syntax.
 *
 * A translated post sets `translatedFrom="pt"` and puts the author's own words
 * in an `#original` slot after the translation. The card says it is translated
 * and keeps the original behind a native disclosure, so it needs no JavaScript.
 */

const cardStyles = css({
  px: { base: "1em", sm: "1.25em" },
  py: "1.1em",
  border: "1px solid",
  borderColor: "border.subtle",
  borderRadius: "1.25rem",
  bg: "bg.raised",
  color: "text.secondary",
  fontFamily: "var(--font-geist)",
  fontSize: "0.9375rem",
  lineHeight: 1.55,
});

const headerStyles = css({
  display: "flex",
  alignItems: "center",
  gap: "0.75em",
});

const avatarStyles = css({
  flexShrink: 0,
  width: "2.5rem",
  height: "2.5rem",
  borderRadius: "full",
  objectFit: "cover",
  border: "1px solid",
  borderColor: "border.hairline",
});

const avatarFallbackStyles = css({
  display: "grid",
  placeItems: "center",
  flexShrink: 0,
  width: "2.5rem",
  height: "2.5rem",
  borderRadius: "full",
  bg: "tint.sky.surface",
  color: "tint.sky.text",
  fontWeight: 600,
});

const identityStyles = css({
  minWidth: 0,
  display: "grid",
  lineHeight: 1.3,
});

const authorStyles = css({
  color: "text.primary",
  fontWeight: 600,
  textDecoration: "none",
  _hover: { color: "text.accent" },
});

const handleStyles = css({
  color: "text.muted",
  fontSize: "0.8125rem",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

const xLinkStyles = css({
  display: "grid",
  placeItems: "center",
  flexShrink: 0,
  width: "1.25rem",
  height: "1.25rem",
  ml: "auto",
  color: "text.muted",
  _hover: { color: "text.accent" },
  "& svg": { width: "full", height: "full" },
});

const bodyStyles = css({
  mt: "0.9em",
  overflowWrap: "anywhere",
  "& > :first-child": { mt: 0 },
  // A plain quote inside a post is still interface content, not the site's
  // editorial pull-quote treatment, so it stays in Geist.
  "& blockquote": {
    px: "0.85em",
    py: "0.7em",
    border: "1px solid",
    borderColor: "border.subtle",
    borderRadius: "xl",
    color: "text.secondary",
    fontFamily: "var(--font-geist)",
    fontSize: "0.875rem",
    fontStyle: "normal",
    lineHeight: 1.55,
    letterSpacing: "normal",
  },
  // Nested `::tweet` directives are referenced posts. Keep the full identity
  // and link semantics, but tighten the card to match X's inset treatment.
  "& [data-prose-block='tweet']": {
    mt: "1em",
    px: "0.85em",
    py: "0.8em",
    borderRadius: "xl",
    bg: "transparent",
    fontSize: "0.875rem",
  },
  "& [data-prose-block='tweet'] [data-tweet-avatar]": {
    width: "2rem",
    height: "2rem",
  },
  "& [data-prose-block='tweet'] [data-tweet-header]": {
    gap: "0.6em",
  },
  "& [data-prose-block='tweet'] [data-tweet-body]": {
    mt: "0.65em",
  },
  "& [data-prose-block='tweet'] [data-tweet-x]": {
    width: "1rem",
    height: "1rem",
  },
});

const translationStyles = css({
  mt: "0.35em",
  fontSize: "0.8125rem",
  "& summary": {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    columnGap: "0.4em",
    minHeight: "2.75rem",
    color: "text.muted",
    cursor: "pointer",
    listStyle: "none",
  },
  "& summary::-webkit-details-marker": { display: "none" },
  "& summary:focus-visible": {
    outline: "2px solid token(colors.border.focus)",
    outlineOffset: "2px",
  },
  "& [data-tweet-toggle]": { color: "text.accent" },
  "& [data-when-open], &[open] [data-when-closed]": { display: "none" },
  "&[open] [data-when-open]": { display: "inline" },
});

const originalStyles = css({
  pl: "0.85em",
  borderLeft: "2px solid",
  borderColor: "border.subtle",
  fontSize: "0.9375rem",
  overflowWrap: "anywhere",
  "& > :first-child": { mt: 0 },
});

const footerStyles = css({
  display: "block",
  mt: "0.85em",
  color: "text.muted",
  fontSize: "0.75rem",
  textDecoration: "none",
  _hover: { color: "text.accent" },
});

const XMark = () => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
      d="M1 1.5625h5.906l4.201 5.862 5.08-5.862h2.25l-6.311 7.283L19 18.438h-5.906l-4.201-5.862-5.08 5.862h-2.25l6.311-7.283L1 1.562Zm12.96 15.188L4.286 3.25H6.04l9.675 13.5H13.96Z"
    />
  </svg>
);

interface Props {
  author?: string;
  handle?: string;
  href?: string;
  avatar?: string;
  /** Human-readable publication date, for example `Mar 11, 2025`. */
  date?: string;
  /** Language the post was written in, when `children` is a translation of it. */
  translatedFrom?: string;
  /** The `#original` slot: the post in the author's own words. */
  slotOriginal?: ReactNode;
  children?: ReactNode;
}

const TRANSLATED_FROM = {
  en: "tweet-translated-from-en",
  pt: "tweet-translated-from-pt",
} as const;

function translationLabelFor(
  translatedFrom: string | undefined,
  original: ReactNode,
  dictionary: ProseDictionary,
): string | undefined {
  if (translatedFrom === undefined && original === undefined) return undefined;
  if (translatedFrom === undefined || original === undefined) {
    throw new Error("[prose] ::tweet needs both translatedFrom and an #original slot, or neither.");
  }
  if (!Object.hasOwn(TRANSLATED_FROM, translatedFrom)) {
    throw new Error(`[prose] ::tweet cannot be translated from "${translatedFrom}".`);
  }
  return dictionary[TRANSLATED_FROM[translatedFrom as keyof typeof TRANSLATED_FROM]];
}

function assertXHref(href: string): void {
  let hostname: string;
  try {
    hostname = new URL(href).hostname.replace(/^www\./, "");
  } catch {
    throw new Error(`[prose] ::tweet received an invalid href: "${href}".`);
  }

  if (hostname !== "x.com" && hostname !== "twitter.com") {
    throw new Error(`[prose] ::tweet href must point to x.com or twitter.com, received "${hostname}".`);
  }
}

function displayHandleFor(handle: string | undefined, href: string): string {
  const handleFromHref = new URL(href).pathname.split("/").filter(Boolean)[0];
  const source = handle ?? handleFromHref ?? "";
  // Comark's React renderer currently normalises paired underscores in string
  // props as paired asterisks. X handles only allow letters, numbers and
  // underscores, so restoring those characters here is unambiguous.
  const normalized = source.replace(/^@/, "").replaceAll("*", "_").replaceAll("\\", "");
  if (!/^[A-Za-z0-9_]{1,15}$/.test(normalized)) {
    throw new Error(`[prose] ::tweet could not resolve a valid handle from "${source}".`);
  }
  return `@${normalized}`;
}

function Tweet({
  author,
  handle,
  href,
  avatar,
  date,
  translatedFrom,
  slotOriginal,
  children,
  dictionary,
}: Props & { dictionary: ProseDictionary }) {
  if (author === undefined || href === undefined) {
    throw new Error("[prose] ::tweet requires author and href attributes.");
  }
  assertXHref(href);

  const displayHandle = displayHandleFor(handle, href);
  const translationLabel = translationLabelFor(translatedFrom, slotOriginal, dictionary);
  const initial = author.trim().charAt(0).toLocaleUpperCase() || "X";

  return (
    <article className={cardStyles} data-prose-panel data-prose-block="tweet" aria-label={`Post on X by ${author}`}>
      <header className={headerStyles} data-tweet-header>
        {avatar === undefined ? (
          <span className={avatarFallbackStyles} data-tweet-avatar aria-hidden="true">
            {initial}
          </span>
        ) : (
          <img
            className={avatarStyles}
            data-tweet-avatar
            src={avatar}
            alt=""
            width="40"
            height="40"
            loading="lazy"
            decoding="async"
          />
        )}
        <span className={identityStyles}>
          <a className={authorStyles} href={href} target="_blank" rel="noopener noreferrer">
            {author}
          </a>
          <span className={handleStyles}>{displayHandle}</span>
        </span>
        <a
          className={xLinkStyles}
          data-tweet-x
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View post on X"
        >
          <XMark />
        </a>
      </header>
      <div className={bodyStyles} data-tweet-body>
        {children}
      </div>
      {translationLabel !== undefined && (
        <details className={translationStyles}>
          <summary>
            <span>{translationLabel}</span>
            <span aria-hidden="true">·</span>
            <span data-tweet-toggle>
              <span data-when-closed>{dictionary["tweet-show-original"]}</span>
              <span data-when-open>{dictionary["tweet-hide-original"]}</span>
            </span>
          </summary>
          <div className={originalStyles} lang={translatedFrom}>
            {slotOriginal}
          </div>
        </details>
      )}
      {date !== undefined && (
        <a className={footerStyles} href={href} target="_blank" rel="noopener noreferrer">
          {date}
        </a>
      )}
    </article>
  );
}

export function createTweet(dictionary: ProseDictionary) {
  return function ProseTweet(props: Props) {
    return <Tweet {...props} dictionary={dictionary} />;
  };
}
