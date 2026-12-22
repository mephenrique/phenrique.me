import { css } from "../../../styled-system/css";
import type { MainDictionary } from "../../i18n/main/en";
import ThemeIcon from "./theme-icon";
import { selectTheme, themes, useThemePreference } from "./use-theme-preference";

/** The mobile menu's theme control: a flat track, because the menu around it is already glass. */
export default function ThemeSwitch({ labels }: { labels: MainDictionary["header"]["theme"] }) {
  const theme = useThemePreference();

  return (
    <div
      role="radiogroup"
      aria-label={labels.label}
      className={css({
        display: "inline-flex",
        alignItems: "center",
        p: "4px",
        borderRadius: "full",
        bg: "bg.hover",
        border: "1px solid token(colors.border.subtle)",
      })}
    >
      {themes.map((value) => {
        const isChecked = theme === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={isChecked}
            aria-label={labels[value]}
            title={labels[value]}
            onClick={() => selectTheme(value)}
            className={css({
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              boxSize: "32px",
              p: 0,
              borderRadius: "full",
              cursor: "pointer",
              color: isChecked ? "text.primary" : "text.muted",
              bg: isChecked ? "bg.raised" : "transparent",
              boxShadow: isChecked ? "elevation.avatar" : "none",
              transition: "color 150ms ease-out, background-color 150ms ease-out",
              _hover: { color: "text.primary" },
              _focusVisible: { outline: "2px solid token(colors.border.focus)", outlineOffset: "-2px" },
            })}
          >
            <ThemeIcon theme={value} />
          </button>
        );
      })}
    </div>
  );
}
