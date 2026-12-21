import { GlassMenu, GlassMenuItem, GlassMenuPopup, GlassMenuTrigger, GlassScene } from "@moerat/liquid-glass/react";
import { useThemePreference } from "./use-theme-preference";

import { css, cx } from "../../../styled-system/css";
import { hstack } from "../../../styled-system/patterns";

interface LanguageOption {
  id: string;
  name: string;
  href: string;
}

interface LanguageMenuProps {
  currentLocale: string;
  menuLabel: string;
  languages: LanguageOption[];
  /** Popup alignment relative to the trigger. */
  align?: "start" | "end";
  /** Renders the active locale next to the globe, inside a pill-shaped trigger. */
  withLabel?: boolean;
}

function GlobeIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m5 8 6 6" />
      <path d="m4 14 6-6 2-3" />
      <path d="M2 5h12" />
      <path d="M7 2h1" />
      <path d="m22 22-5-10-5 10" />
      <path d="M14 18h6" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default function LanguageMenu(props: LanguageMenuProps) {
  const { align = "end", withLabel = false } = props;

  const theme = useThemePreference();

  return (
    <GlassScene captureClosest="body" appearance={theme === "system" ? "auto" : theme}>
      <GlassMenu>
        <GlassMenuTrigger
          aria-label={props.menuLabel}
          className={cx(
            css({
              h: 10,
              cursor: "pointer",
              _focusVisible: { outline: "2px solid token(colors.border.focus)", outlineOffset: "2px" },
            }),
            withLabel ? hstack({ px: 3, gap: 2, fontSize: "sm", textTransform: "uppercase" }) : css({ w: 10, p: 0 }),
          )}
        >
          <GlobeIcon />
          {withLabel && <span>{props.currentLocale}</span>}
        </GlassMenuTrigger>
        <GlassMenuPopup
          aria-label={props.menuLabel}
          align={align}
          width={192}
          className={css({
            "--lg-menu-font": "400 1rem/1.375 var(--font-geist)",
            "& [data-lg-menu-content]": { p: 2 },
          })}
        >
          {props.languages.map((language) => (
            <GlassMenuItem
              key={language.id}
              // A fresh document disposes the glass canvas before rendering the translated page.
              render={<a href={language.href} hrefLang={language.id} lang={language.id} data-astro-reload />}
              current={language.id === props.currentLocale}
              detail={language.id === props.currentLocale && <CheckIcon />}
              className={css({
                "&[aria-current=page]:not([data-lg-menu-active])": { bg: "transparent!" },
                px: 4,
                py: 1,
                _focusVisible: { outline: "2px solid token(colors.border.focus)", outlineOffset: "-2px" },
              })}
            >
              {language.name}
            </GlassMenuItem>
          ))}
        </GlassMenuPopup>
      </GlassMenu>
    </GlassScene>
  );
}
