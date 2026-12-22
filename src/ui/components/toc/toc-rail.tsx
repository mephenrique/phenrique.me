import { useEffect, useRef, useState } from "react";
import { GlassPopover, GlassPopoverPopup, GlassPopoverTrigger, GlassScene } from "@moerat/liquid-glass/react";

import { css } from "../../../../styled-system/css";
import { trackReadingPosition, type TocEntry } from "../../../utils/toc.ts";
import { useThemePreference } from "../use-theme-preference";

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
 * everything else gets the reading pill (`toc-sheet.tsx`), hydrated with the inverse of this media
 * query. Panda extracts styles statically, so the query is written out in both places.
 *
 * A nonmodal popover, not a menu: its rows are navigation, so they stay links in the tab order.
 */
export default function TocRail({ entries, label }: TocRailProps) {
  const theme = useThemePreference();
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(
    () =>
      trackReadingPosition(
        entries.map((entry) => entry.id),
        (position) => setActiveId(position.activeId),
      ),
    [entries],
  );

  // Start on the section being read, not the first row; in a long outline this also scrolls to it.
  useEffect(() => {
    if (!open) return;
    const target =
      panelRef.current?.querySelector<HTMLElement>("a[aria-current]") ?? panelRef.current?.querySelector("a");
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [open]);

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
              justifyContent: "flex-start",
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
          <GlassPopoverPopup
            ref={panelRef}
            aria-label={label}
            side="right"
            align="center"
            replaceTrigger
            autoFocus={false}
            adaptive={false}
            width={288}
            maxHeight={528}
            className={css({
              "--lg-popover-font": "400 0.875rem/1.35 var(--font-geist)",
              // The CSS reset outranks the library's own padding.
              "& [data-lg-popover-content]": { p: 2, gap: 0 },
            })}
          >
            {/* The panel is already named by `aria-label`; this is its visible twin. */}
            <p aria-hidden="true" className={css({ px: 3, py: 1.5, fontSize: "xs", color: "text.muted" })}>
              {label}
            </p>
            <ol className={css({ listStyle: "none" })}>
              {entries.map((entry) => (
                <li key={entry.id}>
                  <a
                    href={`#${entry.id}`}
                    data-depth={entry.depth}
                    aria-current={entry.id === activeId ? "location" : undefined}
                    onClick={() => setOpen(false)}
                    className={css({
                      position: "relative",
                      display: "flex",
                      minH: "36px",
                      alignItems: "center",
                      px: 3,
                      py: 1.5,
                      // Concentric with the panel: its 24px radius less the 8px padding.
                      borderRadius: "16px",
                      color: "text.secondary",
                      textDecoration: "none",
                      textWrap: "pretty",
                      transition: "color 0.15s ease-out, background-color 0.15s ease-out",
                      "&[data-depth='3']": { pl: 6 },
                      _hover: { color: "text.primary", bg: "bg.hover" },
                      // The capsule's active tick, repeated beside the title: a fill would read as hover.
                      "&[aria-current]": {
                        color: "text.primary",
                        fontWeight: "medium",
                        _before: {
                          content: '""',
                          position: "absolute",
                          left: 1,
                          w: "2px",
                          h: 3.5,
                          borderRadius: "full",
                          bg: "accent.default",
                        },
                      },
                      _focusVisible: { outline: "2px solid token(colors.border.focus)", outlineOffset: "-2px" },
                    })}
                  >
                    {entry.text}
                  </a>
                </li>
              ))}
            </ol>
          </GlassPopoverPopup>
        </GlassPopover>
      </GlassScene>
    </nav>
  );
}
