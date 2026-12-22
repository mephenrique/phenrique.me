import { GlassMenuItem } from "@moerat/liquid-glass/react";

import { css } from "../../../styled-system/css";
import HeaderMenu from "./header-menu";
import { CheckIcon, LanguageIcon } from "./language-icons";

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

export default function LanguageMenu(props: LanguageMenuProps) {
  return (
    <HeaderMenu label={props.menuLabel} icon={<LanguageIcon size={18} />} width={192}>
      {props.languages.map((language) => (
        <GlassMenuItem
          key={language.id}
          render={<a href={language.href} hrefLang={language.id} lang={language.id} />}
          current={language.id === props.currentLocale}
          detail={language.id === props.currentLocale && <CheckIcon size={16} />}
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
