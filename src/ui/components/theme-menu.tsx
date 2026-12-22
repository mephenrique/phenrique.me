import { GlassMenuItem } from "@moerat/liquid-glass/react";

import { css } from "../../../styled-system/css";
import type { MainDictionary } from "../../i18n/main/en";
import HeaderMenu from "./header-menu";
import ThemeIcon from "./theme-icon";
import { selectTheme, themes, useThemePreference } from "./use-theme-preference";

export default function ThemeMenu({ labels }: { labels: MainDictionary["header"]["theme"] }) {
  const theme = useThemePreference();

  return (
    <HeaderMenu
      label={`${labels.label}: ${labels[theme]}`}
      menuLabel={labels.label}
      icon={<ThemeIcon theme={theme} />}
      width={232}
    >
      {themes.map((value) => (
        <GlassMenuItem
          key={value}
          role="menuitemradio"
          checked={value === theme}
          icon={<ThemeIcon theme={value} />}
          onSelect={() => selectTheme(value)}
          className={css({
            px: 4,
            py: 1,
            // The library puts the checkmark at the start, where the icon already is.
            "& [data-lg-menu-check]": { insetInlineStart: "auto", insetInlineEnd: 4, w: 4, h: 4, strokeWidth: 2 },
            _focusVisible: { outline: "2px solid token(colors.border.focus)", outlineOffset: "-2px" },
          })}
        >
          {labels[value]}
        </GlassMenuItem>
      ))}
    </HeaderMenu>
  );
}
