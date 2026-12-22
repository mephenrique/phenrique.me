import { useSyncExternalStore } from "react";

export const themes = ["light", "system", "dark"] as const;
export type ThemePreference = (typeof themes)[number];

function readPreference(): ThemePreference {
  const theme = localStorage.getItem("theme");
  return theme === "light" || theme === "dark" ? theme : "system";
}

function subscribe(update: () => void) {
  window.addEventListener("theme-preference-change", update);
  return () => window.removeEventListener("theme-preference-change", update);
}

export function useThemePreference() {
  return useSyncExternalStore(subscribe, readPreference, () => "system" as const);
}

export function selectTheme(theme: ThemePreference) {
  localStorage.setItem("theme", theme);
  window.dispatchEvent(new Event("theme-preference-change"));
}
