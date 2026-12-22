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
 * An icon button in the header pill that opens a glass menu. The trigger is a real glass button,
 * because the library only swells a button and morphs it into its panel when it is one; its glass
 * stays invisible at rest, so the pill is still the only surface the header shows.
 */
export default function HeaderMenu({ label, menuLabel = label, icon, width, children }: HeaderMenuProps) {
  const theme = useThemePreference();

  return (
    <GlassScene captureClosest="body" appearance={theme === "system" ? "auto" : theme}>
      <GlassMenu>
        <GlassMenuTrigger
          aria-label={label}
          title={label}
          labelsInGlass={false}
          // Follow the theme like the rest of the pill, not whatever scrolls behind the button.
          adaptive={false}
          className={css({
            boxSize: "36px",
            p: 0,
            borderRadius: "full",
            cursor: "pointer",
            bg: "transparent",
            color: "text.secondary",
            transition: "color 0.15s ease-in-out, background-color 0.15s ease-in-out",
            _hover: { color: "text.primary", bg: "bg.hover" },
            _focusVisible: { outline: "2px solid token(colors.border.focus)", outlineOffset: "-2px" },
            // Without WebGL the library keeps its old light/dark tone after a theme change and
            // forces its own label color; both point back at ours.
            "--lg-label-light": "token(colors.text.secondary)",
            "--lg-label-dark": "token(colors.text.secondary)",
            // At rest the button shows no glass of its own. It appears under a press, and stays
            // until the panel has sprung back into it (`data-lg-hidden`), then fades out.
            "& > [data-lg-canvas]": { opacity: 0, transition: "opacity 0.25s ease-out" },
            "&:is(:active, [aria-expanded=true], [data-lg-hidden]) > [data-lg-canvas]": {
              opacity: 1,
              transitionDuration: "0.08s",
            },
          })}
        >
          {icon}
        </GlassMenuTrigger>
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
