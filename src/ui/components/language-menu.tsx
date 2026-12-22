import { GlassMenuItem } from "@moerat/liquid-glass/react";

import { css } from "../../../styled-system/css";
import HeaderMenu from "./header-menu";

interface LanguageOption {
  id: string;
  name: string;
  href: string;
}

interface LanguageMenuProps {
  currentLocale: string;
  menuLabel: string;
  languages: LanguageOption[];
}

function GlobeIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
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
  return (
    <HeaderMenu label={props.menuLabel} icon={<GlobeIcon />} width={192}>
      {props.languages.map((language) => (
        <GlassMenuItem
          key={language.id}
          render={<a href={language.href} hrefLang={language.id} lang={language.id} />}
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
    </HeaderMenu>
  );
}
