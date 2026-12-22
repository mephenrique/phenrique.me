import { useEffect, useRef, type RefObject } from "react";
import { GlassPopoverPopup, type GlassPopoverPopupProps } from "@moerat/liquid-glass/react";

import { css } from "../../../../styled-system/css";
import type { TocEntry } from "../../../utils/toc.ts";

interface TocPanelProps extends Pick<GlassPopoverPopupProps, "side" | "width" | "maxHeight" | "container"> {
  entries: TocEntry[];
  /** Accessible name of the panel, and its heading. */
  label: string;
  activeId: string | null;
  open: boolean;
  onClose: () => void;
  /** Set by the trigger: whether the last press came from the keyboard. */
  openedByKeyboard: RefObject<boolean>;
}

/**
 * The glass panel of links both tables of contents spring open into: the desktop rail
 * (`toc-rail.tsx`) and the mobile pill (`toc-pill.tsx`). Must sit inside their `GlassPopover`.
 *
 * A nonmodal popover, not a menu: its rows are navigation, so they stay links in the tab order.
 */
export default function TocPanel({
  entries,
  label,
  activeId,
  open,
  onClose,
  openedByKeyboard,
  ...placement
}: TocPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  // Start on the section being read, not the first row; in a long outline this also scrolls to it.
  // After a click or tap the panel itself takes focus: Safari would draw a focus ring on the row.
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const row = panel?.querySelector<HTMLElement>("a[aria-current]") ?? panel?.querySelector("a");
    (openedByKeyboard.current ? row : panel)?.focus({ preventScroll: true });
    row?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [open, openedByKeyboard]);

  return (
    <GlassPopoverPopup
      {...placement}
      ref={panelRef}
      aria-label={label}
      align="center"
      replaceTrigger
      autoFocus={false}
      // Follow the theme, not whatever scrolls behind the panel.
      adaptive={false}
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
              onClick={onClose}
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
                // Fingers need taller rows and larger text than a pointer does.
                "@media (pointer: coarse)": { minH: "44px", fontSize: "md" },
                "&[data-depth='3']": { pl: 6 },
                "@media (hover: hover)": { _hover: { color: "text.primary", bg: "bg.hover" } },
                _active: { bg: "bg.hover" },
                // An accent bar beside the title: a fill would read as hover.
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
  );
}
