import { GlassScene, GlassSegmented, GlassSegmentedItem } from "@moerat/liquid-glass/react";
import { css } from "../../../styled-system/css";
import type { MainDictionary } from "../../i18n/main/en";
import ThemeIcon from "./theme-icon";
import { selectTheme, themes, useThemePreference, type ThemePreference } from "./use-theme-preference";

export default function ThemeSwitch({
  labels,
  embedded = false,
}: {
  labels: MainDictionary["header"]["theme"];
  /** Flat track for use inside an existing glass surface (mobile menu), avoiding glass-on-glass. */
  embedded?: boolean;
}) {
  const theme = useThemePreference();

  if (embedded) {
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

  return (
    <GlassScene captureClosest="body" appearance={theme === "system" ? "auto" : theme}>
      <GlassSegmented
        kind="radio"
        value={theme}
        onValueChange={(value) => selectTheme(value as ThemePreference)}
        aria-label={labels.label}
        segmentRadius="capsule"
        style={{ padding: 4 }}
      >
        {themes.map((value) => (
          <GlassSegmentedItem
            key={value}
            value={value}
            aria-label={labels[value]}
            title={labels[value]}
            className={css({
              flex: "none",
              boxSize: "36px",
              p: 0,
              cursor: "pointer",
              _focusVisible: { outline: "2px solid token(colors.border.focus)", outlineOffset: "-2px" },
            })}
          >
            <ThemeIcon theme={value} />
          </GlassSegmentedItem>
        ))}
      </GlassSegmented>
    </GlassScene>
  );
}
