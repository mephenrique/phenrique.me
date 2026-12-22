import { useCallback, useEffect, useRef, useState } from "react";
import {
  GlassActionSheet,
  GlassActionSheetAction,
  GlassActionSheetPopup,
  GlassActionSheetTitle,
  GlassActionSheetTrigger,
  GlassScene,
} from "@moerat/liquid-glass/react";

import { css } from "../../../styled-system/css";
import { CheckIcon, LanguageIcon } from "./language-icons";
import { useThemePreference } from "./use-theme-preference";

interface LanguageOption {
  id: string;
  name: string;
  href: string;
}

interface MobileLanguageSheetProps {
  currentLocale: string;
  menuLabel: string;
  cancelLabel: string;
  languages: LanguageOption[];
}

/** Stops the page scrolling under the sheet, unless the sheet itself is too tall and has to scroll. */
function blockPageScroll(event: Event) {
  const content = event.target instanceof Element ? event.target.closest("[data-lg-dialog-content]") : null;
  if (content === null || content.scrollHeight <= content.clientHeight) event.preventDefault();
}

/** The language switcher in the mobile header: an icon that opens a Liquid Glass action sheet. */
export default function MobileLanguageSheet({
  currentLocale,
  languages,
  menuLabel,
  cancelLabel,
}: MobileLanguageSheetProps) {
  const theme = useThemePreference();
  const [open, setOpen] = useState(false);

  const openedByKeyboard = useRef(false);

  // From the keyboard, the sheet opens on the language in use. After a tap the panel takes focus
  // instead: Safari would draw a focus ring around the row.
  const focusOnOpen = useCallback((link: HTMLAnchorElement | null) => {
    const target = openedByKeyboard.current ? link : link?.closest<HTMLElement>("[role=dialog]");
    target?.focus({ preventScroll: true });
  }, []);

  // The library's sheet is modal but does not lock the page. Gestures are blocked rather than hiding
  // the root's overflow, which left iOS Safari's toolbar white beside the dimmed page.
  useEffect(() => {
    if (!open) return;
    document.addEventListener("touchmove", blockPageScroll, { passive: false });
    document.addEventListener("wheel", blockPageScroll, { passive: false });
    return () => {
      document.removeEventListener("touchmove", blockPageScroll);
      document.removeEventListener("wheel", blockPageScroll);
    };
  }, [open]);

  return (
    <GlassScene captureClosest="body" appearance={theme === "system" ? "auto" : theme}>
      <GlassActionSheet open={open} onOpenChange={setOpen}>
        <GlassActionSheetTrigger
          // A plain button: it already sits on the header pill's glass.
          render={<button type="button" />}
          aria-label={menuLabel}
          onClick={(event) => {
            openedByKeyboard.current = event.detail === 0;
          }}
          className={css({
            display: "flex",
            w: 10,
            h: 10,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "full",
            color: "text.secondary",
            cursor: "pointer",
            transition: "color 0.15s ease-in-out, background-color 0.15s ease-in-out",
            // A tap leaves `:hover` stuck on touch screens.
            "@media (hover: hover)": { _hover: { color: "text.primary", bgColor: "bg.hover" } },
            _focusVisible: { outline: "2px solid token(colors.border.focus)", outlineOffset: "2px" },
          })}
        >
          <LanguageIcon size={20} />
        </GlassActionSheetTrigger>

        <GlassActionSheetPopup
          // Not inside the header: its hide/show transform would become the containing block.
          container={typeof document === "undefined" ? null : document.body}
          adaptive={false}
          autoFocus={false}
          className={css({
            color: "text.primary",
            "--lg-dialog-font": "400 1rem/1.25 var(--font-geist)",
            "--lg-label-light": "token(colors.text.primary)",
            "--lg-label-dark": "token(colors.text.primary)",
            // The reset outranks the library's own `:where()` padding, so the insets are set here.
            // The sides line up with the header pill.
            maxW: "calc(100% - 2.5rem)",
            mb: "max(1rem, env(safe-area-inset-bottom))",
            "& [data-lg-dialog-content]": { p: "10px" },
          })}
        >
          <GlassActionSheetTitle
            className={css({ mt: 2, mb: 1, fontSize: "sm", fontWeight: "medium", color: "text.secondary" })}
          >
            {menuLabel}
          </GlassActionSheetTitle>

          {languages.map((language) => {
            const isCurrent = language.id === currentLocale;

            return (
              // A real link, which `GlassActionSheetAction` cannot render: it keeps the address,
              // the announced role and opening in a new tab.
              <a
                key={language.id}
                ref={isCurrent ? focusOnOpen : undefined}
                href={language.href}
                hrefLang={language.id}
                lang={language.id}
                aria-current={isCurrent ? "page" : undefined}
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
                  // Already on this page: just close.
                  if (isCurrent) event.preventDefault();
                  setOpen(false);
                }}
                className={css({
                  position: "relative",
                  display: "flex",
                  flexShrink: 0,
                  minH: "48px",
                  px: 12,
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "full",
                  bg: "bg.hover",
                  color: "text.primary",
                  fontWeight: "medium",
                  textDecoration: "none",
                  userSelect: "none",
                  WebkitTapHighlightColor: "transparent",
                  touchAction: "manipulation",
                  transition: "background-color 0.14s ease",
                  _active: { bg: "bg.track" },
                  _currentPage: { color: "text.accent", fontWeight: "semibold" },
                  _focusVisible: { outline: "2px solid token(colors.border.focus)", outlineOffset: "2px" },
                })}
              >
                {language.name}
                {isCurrent && (
                  <span className={css({ position: "absolute", right: 4, display: "flex" })}>
                    <CheckIcon size={20} strokeWidth={2.5} />
                  </span>
                )}
              </a>
            );
          })}

          {/* Tapping outside closes the sheet, but a screen reader cannot reach the backdrop. So the
              button stays, out of sight until the keyboard lands on it. */}
          <GlassActionSheetAction
            variant="cancel"
            className={css({
              mt: "7px",
              py: "10px",
              borderRadius: "full",
              cursor: "pointer",
              fontWeight: "semibold",
              bg: "bg.hover",
              color: "text.primary",
              _active: { bg: "bg.track" },
              _focusVisible: { outline: "2px solid token(colors.border.focus)", outlineOffset: "2px" },
              "&:not(:focus-visible)": { srOnly: true },
            })}
          >
            {cancelLabel}
          </GlassActionSheetAction>
        </GlassActionSheetPopup>
      </GlassActionSheet>
    </GlassScene>
  );
}
