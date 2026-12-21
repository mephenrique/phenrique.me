import { useSyncExternalStore } from "react";

function readPreference() {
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
