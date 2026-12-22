import { useEffect, useRef, useState } from "react";
import { GlassPopover, GlassPopoverTrigger, GlassScene } from "@moerat/liquid-glass/react";

import { css } from "../../../../styled-system/css";
import { trackReadingPosition, type TocEntry } from "../../../utils/toc.ts";
import { useThemePreference } from "../use-theme-preference";
import TocPanel from "./toc-panel.tsx";

interface TocRailProps {
  entries: TocEntry[];
  /** Accessible name of the navigation and its button, and the panel's heading. */
  label: string;
}

/**
 * Desktop table of contents: a glass capsule of ticks at the viewport's left edge, one per heading,
 * that springs open into a panel of links.
 *
 * It lives at the viewport edge rather than in the article's gutter because the gutter is the
 * `wide` grid track that tables and figures break out into. Only where a real pointer can hover;
 * everything else gets the reading pill (`toc-pill.tsx`), hydrated with the inverse of this media
 * query. Panda extracts styles statically, so the query is written out in both places.
 */
export default function TocRail({ entries, label }: TocRailProps) {
  const theme = useThemePreference();
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const openedByKeyboard = useRef(false);

  useEffect(
    () =>
      trackReadingPosition(
        entries.map((entry) => entry.id),
        (position) => setActiveId(position.activeId),
      ),
    [entries],
  );

  return (
    <nav
      aria-label={label}
      className={css({
        display: "none",
        "@media (min-width: 80rem) and (hover: hover)": { display: "block" },
        position: "fixed",
        zIndex: 1,
        top: "50%",
        left: 4,
        // Zero height, so the capsule centers on this line without a transform.
        h: 0,
      })}
    >
      <GlassScene
        captureClosest="body"
        appearance={theme === "system" ? "auto" : theme}
        className={css({ display: "flex", h: 0, alignItems: "center" })}
      >
        <GlassPopover open={open} onOpenChange={setOpen}>
          <GlassPopoverTrigger
            aria-label={label}
            title={label}
            onClick={(event) => {
              openedByKeyboard.current = event.detail === 0;
            }}
            labelsInGlass={false}
            // Follow the theme, not whatever scrolls behind the capsule.
            adaptive={false}
            className={css({
              flexShrink: 0,
              w: "44px",
              h: "auto",
              minH: "44px",
              px: 3,
              py: 4,
              justifyContent: "center",
              borderRadius: "22px",
              cursor: "pointer",
              _focusVisible: { outline: "2px solid token(colors.border.focus)", outlineOffset: "2px" },
            })}
          >
            <span aria-hidden="true" className={css({ display: "flex", flexDirection: "column" })}>
              {entries.map((entry) => (
                <span
                  key={entry.id}
                  data-depth={entry.depth}
                  data-active={entry.id === activeId ? "" : undefined}
                  className={css({
                    display: "flex",
                    h: 2.5,
                    alignItems: "center",
                    // On the capsule's axis, so it stays balanced before any section is active.
                    justifyContent: "center",
                    _before: {
                      content: '""',
                      w: 3,
                      h: "2px",
                      borderRadius: "full",
                      bg: "border.strong",
                      transition: "width 0.2s ease, background-color 0.2s ease",
                    },
                    "&[data-depth='3']::before": { w: 1.5 },
                    "&[data-active]::before": { w: 5, bg: "accent.default" },
                    _motionReduce: { _before: { transition: "none" } },
                  })}
                />
              ))}
            </span>
          </GlassPopoverTrigger>
          <TocPanel
            entries={entries}
            label={label}
            activeId={activeId}
            open={open}
            onClose={() => setOpen(false)}
            openedByKeyboard={openedByKeyboard}
            side="right"
            width={288}
            maxHeight={528}
          />
        </GlassPopover>
      </GlassScene>
    </nav>
  );
}
