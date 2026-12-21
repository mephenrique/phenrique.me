import * as React from "react";
import {
  GlassMenu,
  GlassMenuHeading,
  GlassMenuItem,
  GlassMenuPopup,
  GlassMenuSeparator,
  GlassMenuTrigger,
  GlassScene,
  useGlassScene,
} from "@moerat/liquid-glass/react";

import { css } from "../../../../styled-system/css";
import { languages } from "../../../utils/constants.ts";
import type { LinkbioDictionary } from "../../../i18n/linkbio/en.ts";

interface ShareLink {
  id: string;
  name: string;
  href: string;
  iconHtml: string;
}

interface TopMenuProps {
  currentLocale: string;
  dict: LinkbioDictionary;
  linkbioUrl: string;
  shareLinks: ShareLink[];
  icons: {
    check: string;
    copy: string;
    external: string;
    menu: string;
    largerCheck: string;
  };
}

const headingClass = css({ px: 4, py: 2, color: "linkbio.textSecondary" });

const itemClass = css({
  px: 4,
  py: 1,
  _focusVisible: { outline: "2px solid token(colors.linkbio.focus)", outlineOffset: "-2px" },
});

const shareIconClass = css({ display: "block", w: 6, h: 6 });

function HtmlIcon({ className, html }: { className?: string; html: string }) {
  return <span aria-hidden="true" className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

// Register the Astro-rendered links with the same renderer as the menu.
function SocialLinkSurfaces() {
  const scene = useGlassScene();

  React.useEffect(() => {
    if (!scene) return;

    const surfaces = Array.from(scene.root.querySelectorAll<HTMLAnchorElement>("[data-linkbio-glass-card]"), (link) =>
      scene.addSurface(link, { material: "regular", smoothing: 1, floating: true }),
    );
    return () => surfaces.forEach((surface) => surface.remove());
  }, [scene]);

  return null;
}

export default function TopMenu(props: TopMenuProps) {
  const [copied, setCopied] = React.useState(false);

  function handleCopyLink() {
    if (!("clipboard" in navigator)) {
      console.warn("Clipboard write failed");
      return;
    }

    void navigator.clipboard.writeText(props.linkbioUrl).then(
      () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      },
      () => {
        console.warn("Clipboard write failed");
      },
    );
  }

  const { "menu-label": menuLabel, menu } = props.dict["top-menu"];

  return (
    <GlassScene
      captureClosest="body"
      appearance="dark"
      lang={props.currentLocale}
      className={css({ mb: 6, display: "flex", justifyContent: "flex-end" })}
    >
      <SocialLinkSurfaces />
      <GlassMenu>
        <GlassMenuTrigger
          aria-label={menuLabel}
          className={css({
            w: "44px",
            h: "44px",
            p: 0,
            cursor: "pointer",
            _focusVisible: { outline: "2px solid token(colors.linkbio.focus)", outlineOffset: "2px" },
          })}
        >
          <HtmlIcon className={css({ display: "block", w: 5, h: 5 })} html={props.icons.menu} />
        </GlassMenuTrigger>
        <GlassMenuPopup
          aria-label={menuLabel}
          align="end"
          className={css({
            "--lg-menu-font": "400 1rem/1.375 var(--font-geist)",
            "--lg-menu-padding": "token(spacing.2)",
            "& [data-lg-menu-content]": { p: "var(--lg-menu-padding)" },
            // The group wrapper puts the final row outside the library's edge selector.
            '& [data-lg-menu-content] > [role="group"]:last-child > [data-lg-menu-item]:last-child': {
              borderBottomRadius: "calc(var(--lg-menu-radius) - var(--lg-menu-padding))",
            },
          })}
        >
          <div role="group" aria-label={menu.language}>
            <GlassMenuHeading className={headingClass}>{menu.language}</GlassMenuHeading>
            {languages.map((language) => (
              <GlassMenuItem
                key={language.id}
                className={itemClass}
                render={<a href={language.id === "en" ? "/linkbio" : `/${language.id}/linkbio`} />}
                aria-current={language.id === props.currentLocale ? "page" : undefined}
                detail={language.id === props.currentLocale && <HtmlIcon html={props.icons.check} />}
              >
                {language.name}
              </GlassMenuItem>
            ))}
          </div>
          <GlassMenuSeparator className={css({ mt: 2, mb: 1, mx: 4 })} />
          <div role="group" aria-label={menu.share}>
            <GlassMenuHeading className={headingClass}>{menu.share}</GlassMenuHeading>
            <GlassMenuItem
              className={itemClass}
              closeOnSelect={false}
              onSelect={handleCopyLink}
              icon={<HtmlIcon className={shareIconClass} html={copied ? props.icons.largerCheck : props.icons.copy} />}
            >
              {copied ? props.dict["copy-action-feedback"] : menu.copy}
            </GlassMenuItem>
            {props.shareLinks.map((item) => (
              <GlassMenuItem
                key={item.id}
                className={itemClass}
                render={<a href={item.href} target="_blank" rel="noopener noreferrer" />}
                icon={<HtmlIcon className={shareIconClass} html={item.iconHtml} />}
                detail={<HtmlIcon html={props.icons.external} />}
              >
                {item.name}
              </GlassMenuItem>
            ))}
          </div>
        </GlassMenuPopup>
      </GlassMenu>
    </GlassScene>
  );
}
