import { useEffect, useRef, useState } from "react";
import { GlassPopover, GlassPopoverTrigger, GlassScene } from "@moerat/liquid-glass/react";

import { css } from "../../../../styled-system/css";
import { trackReadingPosition, type ReadingPosition, type TocEntry } from "../../../utils/toc.ts";
import { useThemePreference } from "../use-theme-preference";
import TocPanel from "./toc-panel.tsx";

interface TocPillProps {
  entries: TocEntry[];
  /** Accessible name of the navigation and its panel, and the pill's text before the first heading. */
  label: string;
}

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const RING_RADIUS = 7;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

function ChevronIcon() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={css({ flexShrink: 0, color: "text.muted" })}
    >
      <path d="m18 15-6-6-6 6" />
    </svg>
  );
}

/**
 * Mobile table of contents: a floating glass pill that names the section being read and rings the
 * article's progress, springing open into a panel of every heading.
 *
 * Hydrated only where the desktop rail is absent (see `toc-rail.tsx`). It stays out of the way
 * until the reader is inside the article.
 */
export default function TocPill({ entries, label }: TocPillProps) {
  const theme = useThemePreference();
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<ReadingPosition>({ activeId: null, progress: 0, inArticle: false });
  const openedByKeyboard = useRef(false);

  useEffect(
    () =>
      trackReadingPosition(
        entries.map((entry) => entry.id),
        setPosition,
      ),
    [entries],
  );

  const active = entries.find((entry) => entry.id === position.activeId);
  const shown = position.inArticle || open;

  return (
    <nav
      aria-label={label}
      data-shown={shown}
      // Hidden off-screen outside the article; `inert` keeps it out of the tab order and the
      // accessibility tree while it is.
      inert={!shown}
      className={css({
        position: "fixed",
        zIndex: 1,
        insetX: 0,
        bottom: "max(1rem, env(safe-area-inset-bottom))",
        // Full width only to center the pill: the page stays reachable on either side of it.
        pointerEvents: "none",
        transition: `transform 0.5s ${EASE}, opacity 0.3s ${EASE}`,
        "&[data-shown=false]": { opacity: 0, transform: "translateY(calc(100% + 2rem))" },
        _motionReduce: {
          transition: "opacity 0.15s ease-out",
          "&[data-shown=false]": { transform: "none" },
        },
        // Server-rendered everywhere; never shown beside the desktop rail.
        "@media (min-width: 80rem) and (hover: hover)": { display: "none" },
      })}
    >
      <GlassScene
        captureClosest="body"
        appearance={theme === "system" ? "auto" : theme}
        className={css({ display: "flex", justifyContent: "center" })}
      >
        <GlassPopover open={open} onOpenChange={setOpen}>
          <GlassPopoverTrigger
            labelsInGlass={false}
            // Follow the theme, not whatever scrolls behind the pill.
            adaptive={false}
            onClick={(event) => {
              openedByKeyboard.current = event.detail === 0;
            }}
            className={css({
              pointerEvents: "auto",
              display: "flex",
              h: 11,
              maxW: "calc(100vw - 2.5rem)",
              pl: 3,
              pr: 3.5,
              alignItems: "center",
              gap: 2.5,
              borderRadius: "full",
              color: "text.primary",
              fontFamily: "var(--font-geist)",
              fontSize: "sm",
              fontWeight: "medium",
              cursor: "pointer",
              _focusVisible: { outline: "2px solid token(colors.border.focus)", outlineOffset: "2px" },
              // Without WebGL the library forces its own label color; point it back at ours.
              "--lg-label-light": "token(colors.text.primary)",
              "--lg-label-dark": "token(colors.text.primary)",
            })}
          >
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              strokeWidth="2"
              className={css({ flexShrink: 0, transform: "rotate(-90deg)" })}
            >
              <circle cx="9" cy="9" r={RING_RADIUS} className={css({ stroke: "bg.track" })} />
              <circle
                cx="9"
                cy="9"
                r={RING_RADIUS}
                strokeDasharray={RING_LENGTH}
                strokeDashoffset={RING_LENGTH * (1 - position.progress)}
                className={css({ stroke: "accent.default", transition: "stroke-dashoffset 0.15s linear" })}
              />
            </svg>
            {/* The visible text is the section's title, so its purpose is announced first. */}
            {active !== undefined && <span className="sr-only">{label}: </span>}
            <span
              className={css({ maxW: "15rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" })}
            >
              {active?.text ?? label}
            </span>
            <ChevronIcon />
          </GlassPopoverTrigger>
          <TocPanel
            // Not inside the pill's wrapper: its hide/show transform would become the containing block.
            container={typeof document === "undefined" ? null : document.body}
            entries={entries}
            label={label}
            activeId={position.activeId}
            open={open}
            onClose={() => setOpen(false)}
            openedByKeyboard={openedByKeyboard}
            side="top"
            width={320}
            maxHeight={440}
          />
        </GlassPopover>
      </GlassScene>
    </nav>
  );
}
