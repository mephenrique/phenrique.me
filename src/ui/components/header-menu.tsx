import type { ReactNode } from "react";
import { GlassMenu, GlassMenuPopup, GlassMenuTrigger, GlassScene } from "@moerat/liquid-glass/react";

import { css } from "../../../styled-system/css";
import { useThemePreference } from "./use-theme-preference";

interface HeaderMenuProps {
  /** Accessible name of the button. */
  label: string;
  /** Accessible name of the panel. Defaults to the button's. */
  menuLabel?: string;
  icon: ReactNode;
  /** Panel width in px: wide enough for the longest label plus its checkmark, in every locale. */
  width: number;
  children: ReactNode;
}

/**
 * An icon button in the header pill that opens a glass menu. The button is flat, because the pill
 * behind it is the glass; only the panel, which opens over the button, is a surface of its own.
 */
export default function HeaderMenu({ label, menuLabel = label, icon, width, children }: HeaderMenuProps) {
  const theme = useThemePreference();

  return (
    <GlassScene captureClosest="body" appearance={theme === "system" ? "auto" : theme}>
      <GlassMenu>
        <GlassMenuTrigger
          render={
            <button
              type="button"
              aria-label={label}
              title={label}
              className={css({
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                boxSize: "36px",
                borderRadius: "full",
                cursor: "pointer",
                color: "text.secondary",
                transition: "color 0.15s ease-in-out, background-color 0.15s ease-in-out",
                _hover: { color: "text.primary", bg: "bg.hover" },
                _expanded: { color: "text.primary", bg: "bg.hover" },
                _focusVisible: { outline: "2px solid token(colors.border.focus)", outlineOffset: "-2px" },
                // The panel opens over the button and grows out of it. The library animates this from
                // 1 to 0 as it opens, and back, so the icon never ghosts through the glass.
                opacity: "var(--lg-menu-icon, 1)",
              })}
            >
              {icon}
            </button>
          }
        />
        <GlassMenuPopup
          aria-label={menuLabel}
          // Not inside the header: its hide/show transform would become the containing block of
          // this fixed panel and shift it.
          container={typeof document === "undefined" ? null : document.body}
          align="end"
          width={width}
          className={css({
            "--lg-menu-font": "400 1rem/1.375 var(--font-geist)",
            "& [data-lg-menu-content]": { p: 2 },
          })}
        >
          {children}
        </GlassMenuPopup>
      </GlassMenu>
    </GlassScene>
  );
}
