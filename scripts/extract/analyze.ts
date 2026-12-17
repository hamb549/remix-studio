import type { Page } from "playwright";
import type {
  ButtonStyle,
  Category,
  ColorToken,
  DesignSystem,
  FontToken,
  MotionToken,
  RadiusStep,
  SectionAsset,
  SectionLayout,
  SectionTypography,
  SpacingStep,
  StackInfo,
  Template,
  TemplateSection,
  TypeScaleStep,
} from "@/lib/types";

/* -------------------------------------------------------------------------- */
/* Raw shapes filled in the page                                              */
/* -------------------------------------------------------------------------- */

export type RawColor = { hex: string; count: number; kind: "bg" | "text" | "border" };

export type RawFont = {
  family: string;
  weights: number[];
  count: number;
  tags: string[];
  hasHeading: boolean;
  hasBody: boolean;
};

export type RawType = {
  level: string;
  family: string;
  weight: number;
  size: number;
  lineHeight: number;
  letterSpacing: number;
  transform: string;
  sample: string;
};

export type RawButton = {
  name: string;
  background: string;
  text: string;
  border: string;
  padding: string;
  fontSize: number;
  radius: number;
  hover: string;
};

export type RawMotion = {
  name: string;
  duration: number;
  delay: number;
  easing: string;
  note: string;
};

export type RawAsset = {
  kind: SectionAsset["kind"];
  url: string;
  alt: string;
  width: number;
  height: number;
};

export type RawSection = {
  name: string;
  className: string;
  top: number;
  height: number;
  width: number;
  copy: string;
  typography: RawType;
  layout: {
    display: string;
    columns: number;
    rows: number;
    split: boolean;
    fullWidth: boolean;
    centred: boolean;
  };
  assets: RawAsset[];
  motions: RawMotion[];
  background: string;
  textColor: string;
};

export type RawPage = {
  url: string;
  title: string;
  siteName: string;
  description: string;
  h1: string;
  lang: string;
  generator: string;
  scrollHeight: number;
  colors: RawColor[];
  fonts: RawFont[];
  type: RawType[];
  spacing: { px: number; count: number }[];
  radii: { px: number; count: number }[];
  buttons: RawButton[];
  sections: RawSection[];
  motions: RawMotion[];
  breakpoints: number[];
  bodyText: string;
  bodyBackground: string;
  heroBackground: string;
  libs: string[];
  fontSignals: { google: boolean; adobe: boolean; selfHosted: boolean };
  scripts: string[];
  generators: string[];
};

/* -------------------------------------------------------------------------- */
/* Page reader                                                                */
/* -------------------------------------------------------------------------- */

export async function readPage(page: Page): Promise<RawPage> {
  return page.evaluate(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const toHex = (value: string): string | null => {
      if (!value || value === "transparent") return null;
      const match = value.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?\s*\)/i);
      if (!match) return null;
      const alpha = match[4] === undefined ? 1 : Number(match[4]);
      if (alpha < 0.12) return null;
      const hex = [match[1], match[2], match[3]]
        .map((part) => Math.max(0, Math.min(255, Math.round(Number(part)))).toString(16).padStart(2, "0"))
        .join("");
      return `#${hex}`.toUpperCase();
    };

    const firstFamily = (stack: string): string => {
      const first = (stack || "").split(",")[0]?.trim() ?? "";
      return first.replace(/^["']|["']$/g, "") || "System UI";
    };

    // Next.js exposes fonts as __inter_20b187. Turn that back into "Inter".
    const cleanFamily = (stack: string): string => {
      const family = firstFamily(stack);
      const internal = family.match(/^__([a-zA-Z0-9]+)_[a-z0-9]+$/);
      const base = internal ? internal[1] : family;
      return base
        .replace(/^Gt(?=[A-Z])/, "GT ")
        .replace(/([a-z])([A-Z])/g, "$1 $2")
        .replace(/[_-]+/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase())
        .trim();
    };

    const px = (value: string, fallback = 0): number => {
      if (!value || value === "normal" || value === "auto" || value === "none") return fallback;
      const n = Number.parseFloat(value);
      return Number.isFinite(n) ? Math.round(n * 100) / 100 : fallback;
    };

    const visible = (el: Element): boolean => {
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return false;
      const s = getComputedStyle(el);
      if (s.display === "none" || s.visibility === "hidden" || Number(s.opacity) < 0.05) return false;
      if (r.bottom < -vh * 2 || r.top > document.documentElement.scrollHeight + vh) return false;
      return true;
    };

    const textOf = (el: Element): string =>
      (el.textContent ?? "").replace(/\s+/g, " ").trim();

    const labelOf = (el: Element): string => {
      const own = textOf(el);
      if (own) return own;
      const alt = el.getAttribute("alt") || el.getAttribute("aria-label") || el.getAttribute("title");
      return (alt ?? "").replace(/\s+/g, " ").trim();
    };

    const allNodes = document.querySelectorAll<HTMLElement>("body *");
    const all: HTMLElement[] = [];
    for (let index = 0; index < Math.min(allNodes.length, 2000); index += 1) {
      all.push(allNodes[index]);
    }
    const colorMap = new Map<string, { count: number; kind: "bg" | "text" | "border" }>();

    const addColor = (hex: string | null, kind: "bg" | "text" | "border", weight = 1) => {
      if (!hex) return;
      const key = `${kind}:${hex}`;
      const prev = colorMap.get(key);
      if (prev) prev.count += weight;
      else colorMap.set(key, { count: weight, kind });
    };

    const fonts = new Map<string, { weights: Set<number>; count: number; tags: Set<string>; hasHeading: boolean; hasBody: boolean }>();
    const spacing = new Map<number, number>();
    const radii = new Map<number, number>();
    const breakpointSet = new Set<number>();

    const addSpacing = (value: number) => {
      if (value < 2 || value > 240) return;
      const rounded = Math.round(value);
      spacing.set(rounded, (spacing.get(rounded) ?? 0) + 1);
    };

    for (const el of all) {
      if (!visible(el)) continue;
      const style = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      const area = rect.width * rect.height;

      const bg = toHex(style.backgroundColor);
      if (bg && area > 1200) addColor(bg, "bg", Math.min(4, Math.max(1, Math.round(area / 150000))));

      const hasOwnText = Array.from(el.childNodes).some(
        (node) => node.nodeType === Node.TEXT_NODE && (node.textContent ?? "").trim().length > 1,
      );
      if (hasOwnText) addColor(toHex(style.color), "text");

      if (px(style.borderTopWidth) > 0 && style.borderTopStyle !== "none") {
        addColor(toHex(style.borderTopColor), "border");
      }

      if (hasOwnText || /^(H1|H2|H3|H4|P|BUTTON|A|LI|LABEL|SPAN)$/.test(el.tagName)) {
        const family = cleanFamily(style.fontFamily);
        const key = family.toLowerCase();
        const entry = fonts.get(key) ?? {
          weights: new Set<number>(),
          count: 0,
          tags: new Set<string>(),
          hasHeading: false,
          hasBody: false,
        };
        entry.weights.add(Math.round(Number(style.fontWeight) || 400));
        entry.count += 1;
        entry.tags.add(el.tagName.toLowerCase());
        if (/^H[1-4]$/.test(el.tagName)) entry.hasHeading = true;
        if (el.tagName === "P" || el.tagName === "LI") entry.hasBody = true;
        fonts.set(key, entry);
      }

      addSpacing(px(style.paddingTop));
      addSpacing(px(style.paddingBottom));
      addSpacing(px(style.paddingLeft));
      addSpacing(px(style.rowGap));
      addSpacing(px(style.columnGap));
      addSpacing(px(style.gap));
      addSpacing(px(style.marginBottom));

      const radius = px(style.borderTopLeftRadius);
      if (radius > 0) radii.set(Math.min(999, Math.round(radius)), (radii.get(Math.min(999, Math.round(radius))) ?? 0) + 1);
    }

    // Breakpoints: min-width media queries that can be read.
    for (const sheet of Array.from(document.styleSheets)) {
      let rules: CSSRuleList | undefined;
      try {
        rules = sheet.cssRules;
      } catch {
        continue;
      }
      if (!rules) continue;
      const walk = (list: CSSRuleList) => {
        for (const rule of Array.from(list)) {
          if (rule instanceof CSSMediaRule) {
            const match = rule.conditionText.match(/min-width:\s*(\d+)px/);
            if (match) {
              const value = Number(match[1]);
              if (value >= 380 && value <= 1600) breakpointSet.add(value);
            }
          }
          if ("cssRules" in rule) {
            try {
              walk((rule as CSSGroupingRule).cssRules);
            } catch {
              // ignore
            }
          }
        }
      };
      walk(rules);
    }

    const typeFor = (el: HTMLElement, level: string): RawType => {
      const style = getComputedStyle(el);
      const size = px(style.fontSize, 16);
      const lineHeight = style.lineHeight === "normal" ? Math.round(size * 1.2) : px(style.lineHeight, Math.round(size * 1.2));
      return {
        level,
        family: cleanFamily(style.fontFamily),
        weight: Math.round(Number(style.fontWeight) || 400),
        size: Math.round(size),
        lineHeight: Math.round(lineHeight),
        letterSpacing: px(style.letterSpacing),
        transform: style.textTransform === "none" ? "none" : style.textTransform,
        sample: textOf(el).slice(0, 70),
      };
    };

    const headings = Array.from(document.querySelectorAll<HTMLElement>("h1, h2, h3")).filter(visible);
    const h1 = document.querySelector<HTMLElement>("h1");
    const h2 = Array.from(document.querySelectorAll<HTMLElement>("h2")).find(visible);
    const h3 = Array.from(document.querySelectorAll<HTMLElement>("h3")).find(visible);

    const paragraphs = Array.from(document.querySelectorAll<HTMLElement>("p")).filter(
      (el) => visible(el) && textOf(el).length > 60,
    );
    const readableParagraphs = paragraphs.filter((el) => px(getComputedStyle(el).fontSize, 16) >= 14);
    const bodyEl =
      (readableParagraphs.length ? readableParagraphs : paragraphs).sort(
        (a, b) => textOf(b).length - textOf(a).length,
      )[0] ?? document.body;

    const captionEl =
      Array.from(document.querySelectorAll<HTMLElement>("figcaption, small, caption, [class*='caption'], [class*='eyebrow'], [class*='label']")).find(
        (el) => visible(el) && textOf(el).length > 2,
      ) ?? bodyEl;

    const type: RawType[] = [];
    if (headings[0]) type.push(typeFor(headings[0], "Display"));
    if (h1) type.push(typeFor(h1, "H1"));
    if (h2) type.push(typeFor(h2, "H2"));
    if (h3) type.push(typeFor(h3, "H3"));
    type.push(typeFor(bodyEl, "Body"));
    type.push(typeFor(captionEl, "Caption"));

    // Buttons: visible, with a label, not a full card link.
    const buttonEls = Array.from(document.querySelectorAll<HTMLElement>("button, a[role='button'], a")).filter((el) => {
      if (!visible(el)) return false;
      const rect = el.getBoundingClientRect();
      const label = textOf(el);
      return label.length > 1 && label.length < 60 && rect.height >= 24 && rect.height <= 90 && rect.width >= 40;
    });

    const hoverFor = (el: HTMLElement): string => {
      const family = el.className && typeof el.className === "string" ? el.className.split(/\s+/).filter(Boolean) : [];
      for (const sheet of Array.from(document.styleSheets)) {
        let rules: CSSRuleList | undefined;
        try {
          rules = sheet.cssRules;
        } catch {
          continue;
        }
        if (!rules) continue;
        for (const rule of Array.from(rules)) {
          if (!(rule instanceof CSSStyleRule) || !rule.selectorText.includes(":hover")) continue;
          const selector = rule.selectorText;
          const matches = family.some((name) => selector.includes(`.${CSS.escape(name)}`));
          if (!matches) continue;
          const style = rule.style;
          const parts = [
            style.backgroundColor ? `background ${style.backgroundColor}` : "",
            style.color ? `text ${style.color}` : "",
            style.borderColor ? `border ${style.borderColor}` : "",
            style.transform ? `transform ${style.transform}` : "",
          ].filter(Boolean);
          if (parts.length) return parts.join(", ");
        }
      }
      const style = getComputedStyle(el);
      if (style.transitionDuration && style.transitionDuration !== "0s") {
        return `Transition on ${style.transitionProperty} for ${style.transitionDuration} ${style.transitionTimingFunction}; hover values not readable`;
      }
      return "No hover style found in computed CSS";
    };

    const buttons: RawButton[] = [];
    const seenButtons = new Set<string>();
    for (const el of buttonEls) {
      const style = getComputedStyle(el);
      const bg = toHex(style.backgroundColor);
      const borderWidth = px(style.borderTopWidth);
      if (!bg && borderWidth === 0) continue;
      const key = `${Math.round(el.getBoundingClientRect().height)}:${bg ?? "none"}:${style.color}`;
      if (seenButtons.has(key)) continue;
      seenButtons.add(key);

      const padding = `${Math.round(px(style.paddingTop))}px ${Math.round(px(style.paddingRight))}px`;
      const radius = px(style.borderTopLeftRadius);
      buttons.push({
        name: bg ? (buttons.length === 0 ? "Primary" : "Filled") : "Outline",
        background: bg ?? "transparent",
        text: toHex(style.color) ?? "#111111",
        border: borderWidth > 0 ? `${Math.round(borderWidth)}px ${style.borderTopStyle} ${toHex(style.borderTopColor) ?? "currentColor"}` : "none",
        padding,
        fontSize: Math.round(px(style.fontSize, 15)),
        radius: radius >= 999 ? 999 : Math.round(radius),
        hover: hoverFor(el),
      });
      if (buttons.length >= 2) break;
    }

    // Section candidates: semantic first, wrappers as a fallback.
    const semantic = Array.from(document.querySelectorAll<HTMLElement>("main > section, body > section, section, main > article, article, header, footer")).filter(
      (el) => visible(el) && el.getBoundingClientRect().height >= 140,
    );

    let candidates = semantic.filter(
      (el) => !semantic.some((other) => other !== el && other.contains(el)),
    );

    if (candidates.length < 2) {
      const main = document.querySelector<HTMLElement>("main") ?? document.body;
      candidates = Array.from(main.children)
        .filter((child): child is HTMLElement => child instanceof HTMLElement)
        .filter((el) => visible(el) && el.getBoundingClientRect().height >= 140);
    }
    if (candidates.length < 2) {
      candidates = Array.from(document.body.querySelectorAll<HTMLElement>("body > div > div")).filter(
        (el) => visible(el) && el.getBoundingClientRect().height >= 200,
      );
    }

    // Order by page position, drop exact duplicates, keep at most 14.
    const ordered = candidates
      .map((el) => ({ el, rect: el.getBoundingClientRect() }))
      .sort((a, b) => a.rect.top + window.scrollY - (b.rect.top + window.scrollY));
    const topLevel = ordered.filter(
      (item, index) =>
        !ordered.some(
          (other, otherIndex) =>
            otherIndex !== index &&
            Math.abs(other.rect.top - item.rect.top) < 4 &&
            Math.abs(other.rect.height - item.rect.height) < 4,
        ) || index === 0,
    );

    const unique = topLevel.filter(
      (item, index, list) =>
        list.findIndex((other) => Math.abs(other.rect.top - item.rect.top) < 4 && Math.abs(other.rect.height - item.rect.height) < 4) === index,
    );

    const chosen = unique.slice(0, 14);

    const backgroundOf = (el: Element): string => {
      let node: Element | null = el;
      while (node) {
        const hex = toHex(getComputedStyle(node).backgroundColor);
        if (hex) return hex;
        node = node.parentElement;
      }
      return "#FFFFFF";
    };

    const kept = chosen.filter((item) => {
      const text = textOf(item.el);
      const media = item.el.querySelectorAll("img, video, picture img").length;
      return text.length > 40 || media > 0;
    });

    const sections: RawSection[] = (kept.length > 1 ? kept : chosen).map((item, index) => {
      const el = item.el;
      const rect = item.rect;
      const inner = el.querySelector<HTMLElement>("h1, h2, h3, h4");
      const headingText = inner && visible(inner) ? textOf(inner) : "";
      const ariaLabel = el.getAttribute("aria-label") ?? "";
      const classNames = typeof el.className === "string" ? el.className.split(/\s+/).filter(Boolean) : [];
      const readableClass = classNames.find(
        (part) =>
          /^[a-z][a-z-]{2,24}$/i.test(part) &&
          !/^(css|sc|jsx|styled|hide|laptop|mobile|desktop|wrapper|container|inner|outer|section|block|grid|flex|row|col)/i.test(part) &&
          /.?[aeiou].?/i.test(part),
      );
      const readableHeading = headingText.length >= 3 && headingText.length <= 90 ? headingText : "";
      const readableLabel = ariaLabel.length >= 3 && ariaLabel.length <= 60 ? ariaLabel : "";
      const name = (readableHeading || readableLabel || `Section ${index + 1}`).slice(0, 70).trim();

      const copyParts: string[] = [];
      const copyEls = Array.from(
        el.querySelectorAll<HTMLElement>("h1, h2, h3, h4, p, blockquote, li, figcaption, button, a, label"),
      ).slice(0, 120);
      for (const copyEl of copyEls) {
        if (!visible(copyEl)) continue;
        const label = labelOf(copyEl);
        if (label.length < 2 || label.length > 400) continue;
        if (copyParts.includes(label)) continue;
        copyParts.push(label);
        if (copyParts.join(" | ").length > 1500) break;
      }

      const typoEl = (inner && visible(inner) ? inner : copyEls.find((candidate) => /^(P|LI|A|SPAN)$/.test(candidate.tagName) && textOf(candidate).length > 20)) ?? el;

      const style = getComputedStyle(el);
      const gridColumns = style.display.includes("grid")
        ? style.gridTemplateColumns.split(/\s+/).filter((part) => part && part !== "none").length
        : 0;

      const kids = Array.from(el.children).filter((child) => {
        if (!visible(child)) return false;
        const childRect = child.getBoundingClientRect();
        return childRect.width > 40 && childRect.height > 40;
      });
      const wideKids = kids.filter((child) => child.getBoundingClientRect().width > rect.width * 0.32);
      const split = wideKids.length >= 2 && style.display !== "block";
      const fullWidth = rect.width >= vw * 0.94;
      const centred = rect.width < vw * 0.78;

      const assets: RawAsset[] = [];
      const seenAssets = new Set<string>();
      const mediaEls = Array.from(el.querySelectorAll<HTMLElement>("img, video, picture img, [style*='background-image']")).slice(0, 60);
      for (const media of mediaEls) {
        if (!visible(media)) continue;
        const mediaRect = media.getBoundingClientRect();
        if (mediaRect.width < 80 || mediaRect.height < 60) continue;
        let url = "";
        let kind: SectionAsset["kind"] = "image";
        if (media.tagName === "IMG") {
          url = (media as HTMLImageElement).currentSrc || (media as HTMLImageElement).src;
        } else if (media.tagName === "VIDEO") {
          url = (media as HTMLVideoElement).currentSrc || (media as HTMLVideoElement).src || (media as HTMLVideoElement).poster;
          kind = "video";
        } else {
          const bgImage = getComputedStyle(media).backgroundImage;
          const match = bgImage.match(/url\(["']?([^"')]+)["']?\)/);
          url = match?.[1] ?? "";
          kind = "background";
        }
        try {
          url = new URL(url, location.href).href;
        } catch {
          continue;
        }
        if (!/^https?:/i.test(url) || seenAssets.has(url)) continue;
        seenAssets.add(url);
        assets.push({
          kind,
          url,
          alt: (media.getAttribute("alt") || media.getAttribute("aria-label") || name).slice(0, 120),
          width: Math.round(mediaRect.width),
          height: Math.round(mediaRect.height),
        });
        if (assets.length >= 6) break;
      }

      const motions: RawMotion[] = [];
      const seenMotion = new Set<string>();
      const motionEls = Array.from(el.querySelectorAll<HTMLElement>("*")).slice(0, 220);
      for (const motionEl of motionEls) {
        const ms = getComputedStyle(motionEl);
        const durations = ms.animationDuration.split(",").map((part) => px(part));
        const maxDuration = Math.max(0, ...durations);
        if (maxDuration > 0 && ms.animationName !== "none") {
          const key = `${ms.animationName}:${maxDuration}`;
          if (!seenMotion.has(key)) {
            seenMotion.add(key);
            motions.push({
              name: ms.animationName.split(",")[0]?.trim() || "CSS animation",
              duration: Math.round(maxDuration),
              delay: Math.round(px(ms.animationDelay.split(",")[0] ?? "0", 0)),
              easing: ms.animationTimingFunction.split(",")[0]?.trim() || "ease",
              note: `Runs on ${motionEl.tagName.toLowerCase()}${motionEl.className && typeof motionEl.className === "string" ? `.${motionEl.className.split(/\s+/)[0]}` : ""}, ${ms.animationIterationCount}`,
            });
          }
        }
        const transitionDurations = ms.transitionDuration.split(",").map((part) => px(part));
        const maxTransition = Math.max(0, ...transitionDurations);
        if (maxTransition > 0 && maxTransition < 5000) {
          const property = ms.transitionProperty.split(",")[0]?.trim() || "all";
          const key = `t:${property}:${maxTransition}`;
          if (!seenMotion.has(key)) {
            seenMotion.add(key);
            motions.push({
              name: `Transition on ${property}`,
              duration: Math.round(maxTransition),
              delay: Math.round(px(ms.transitionDelay.split(",")[0] ?? "0", 0)),
              easing: ms.transitionTimingFunction.split(",")[0]?.trim() || "ease",
              note: `Hover or state change on ${motionEl.tagName.toLowerCase()}`,
            });
          }
        }
        if (motions.length >= 4) break;
      }

      return {
        name: name || `Section ${index + 1}`,
        className: readableClass ?? "",
        top: Math.round(rect.top + window.scrollY),
        height: Math.round(rect.height),
        width: Math.round(rect.width),
        copy: copyParts.join(" | ").slice(0, 1500),
        typography: typeFor(typoEl, "Section"),
        layout: {
          display: style.display,
          columns: gridColumns,
          rows: kids.length,
          split,
          fullWidth,
          centred,
        },
        assets,
        motions,
        background: backgroundOf(el),
        textColor: toHex(getComputedStyle(typoEl).color) ?? "#111111",
      };
    });

    // Global motion: most common named animations and transitions.
    const motions: RawMotion[] = [];
    const seenGlobal = new Set<string>();
    for (const el of all) {
      if (!visible(el)) continue;
      const style = getComputedStyle(el);
      const maxAnimation = Math.max(0, ...style.animationDuration.split(",").map((part) => px(part)));
      if (maxAnimation > 0 && style.animationName !== "none") {
        const key = `a:${style.animationName}`;
        if (!seenGlobal.has(key)) {
          seenGlobal.add(key);
          motions.push({
            name: style.animationName,
            duration: Math.round(maxAnimation),
            delay: Math.round(px(style.animationDelay.split(",")[0] ?? "0")),
            easing: style.animationTimingFunction.split(",")[0]?.trim() || "ease",
            note: `CSS animation on ${el.tagName.toLowerCase()}, ${style.animationIterationCount}`,
          });
        }
      }
      const maxTransition = Math.max(0, ...style.transitionDuration.split(",").map((part) => px(part)));
      if (maxTransition > 0 && maxTransition < 5000) {
        const property = style.transitionProperty.split(",")[0]?.trim() || "all";
        const key = `t:${property}`;
        if (!seenGlobal.has(key)) {
          seenGlobal.add(key);
          motions.push({
            name: `Transition on ${property}`,
            duration: Math.round(maxTransition),
            delay: Math.round(px(style.transitionDelay.split(",")[0] ?? "0")),
            easing: style.transitionTimingFunction.split(",")[0]?.trim() || "ease",
            note: `State change on ${el.tagName.toLowerCase()}`,
          });
        }
      }
      if (motions.length >= 8) break;
    }

    const html = document.documentElement.outerHTML;
    const scripts = Array.from(document.querySelectorAll<HTMLScriptElement>("script[src]")).map((script) => script.src);
    const haystack = `${html.slice(0, 250_000)} ${scripts.join(" ")}`;
    const libs: string[] = [];
    if (/gsap|ScrollTrigger/i.test(haystack)) libs.push("GSAP");
    if (/framer-motion|data-framer|framer\.com/i.test(haystack)) libs.push("Framer Motion");
    if (/locomotive/i.test(haystack)) libs.push("Locomotive Scroll");
    if (/data-aos|aos\.js|aos@/i.test(haystack)) libs.push("AOS");
    if (/lenis/i.test(haystack)) libs.push("Lenis");
    if (/three\.module|three@|THREE\./i.test(haystack)) libs.push("Three.js");

    const meta = (name: string): string =>
      document.querySelector<HTMLMetaElement>(`meta[name="${name}"], meta[property="${name}"]`)?.content?.trim() ?? "";

    const fontsUsed = Array.from(fonts.entries()).map(([family, entry]) => ({
      family:
        family === "system ui" || family === "inherit"
          ? "System UI"
          : family
              .replace(/^gt(?=[a-z])/, "GT ")
              .replace(/\b\w/g, (char) => char.toUpperCase()),
      weights: Array.from(entry.weights).sort((a, b) => a - b),
      count: entry.count,
      tags: Array.from(entry.tags),
      hasHeading: entry.hasHeading,
      hasBody: entry.hasBody,
    }));

    const colors = Array.from(colorMap.entries()).map(([key, value]) => ({
      hex: key.split(":")[1],
      count: value.count,
      kind: value.kind,
    }));

    return {
      url: location.href,
      title: document.title.trim(),
      bodyText: toHex(getComputedStyle(document.body).color) ?? "#111111",
      bodyBackground: toHex(getComputedStyle(document.body).backgroundColor) ?? "#FFFFFF",
      heroBackground: (() => {
        let node = document.elementFromPoint(Math.round(vw / 2), Math.round(vh * 0.45));
        while (node) {
          const hex = toHex(getComputedStyle(node).backgroundColor);
          if (hex) return hex;
          node = node.parentElement;
        }
        return "";
      })(),
      siteName: meta("og:site_name") || meta("application-name"),
      description: meta("description") || meta("og:description"),
      h1: h1 && visible(h1) ? textOf(h1) : "",
      lang: document.documentElement.lang || "",
      generator: meta("generator"),
      scrollHeight: document.documentElement.scrollHeight,
      colors,
      fonts: fontsUsed,
      type,
      spacing: Array.from(spacing.entries()).map(([value, count]) => ({ px: value, count })),
      radii: Array.from(radii.entries()).map(([value, count]) => ({ px: value, count })),
      buttons,
      sections,
      motions,
      breakpoints: Array.from(breakpointSet).sort((a, b) => a - b),
      libs,
      fontSignals: {
        google: Array.from(document.querySelectorAll<HTMLLinkElement>("link[href]")).some((link) => /fonts\.googleapis\.com|fonts\.gstatic\.com/.test(link.href)),
        adobe: Array.from(document.querySelectorAll<HTMLLinkElement>("link[href]")).some((link) => /use\.typekit\.net|adobe\.com\/fonts/.test(link.href)),
        selfHosted: Array.from(document.querySelectorAll<HTMLLinkElement>("link[rel='preload'][as='font'], link[rel='stylesheet'][href*='.woff']")).length > 0,
      },
      scripts,
      generators: Array.from(document.querySelectorAll<HTMLMetaElement>("meta[name='generator']")).map((metaEl) => metaEl.content),
    };
  });
}

/* -------------------------------------------------------------------------- */
/* Mapping raw data onto the catalog types                                    */
/* -------------------------------------------------------------------------- */

function colorName(hex: string, role: string): string {
  const value = hex.replace("#", "");
  const r = parseInt(value.slice(0, 2), 16) / 255;
  const g = parseInt(value.slice(2, 4), 16) / 255;
  const b = parseInt(value.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const light = (max + min) / 2;
  const delta = max - min;
  let hue = 0;
  if (delta > 0.02) {
    if (max === r) hue = ((g - b) / delta) % 6;
    else if (max === g) hue = (b - r) / delta + 2;
    else hue = (r - g) / delta + 4;
    hue = (hue * 60 + 360) % 360;
  }
  const family =
    delta < 0.06
      ? light > 0.82
        ? "Paper"
        : light < 0.18
          ? "Ink"
          : "Grey"
      : hue < 15 || hue >= 345
        ? "Red"
        : hue < 40
          ? "Orange"
          : hue < 65
            ? "Amber"
            : hue < 160
              ? "Green"
              : hue < 200
                ? "Teal"
                : hue < 260
                  ? "Blue"
                  : hue < 310
                    ? "Violet"
                    : "Pink";
  const tone = light < 0.22 ? "Deep " : light > 0.84 ? "Light " : "";
  if (role === "Page background") return light > 0.8 ? "Paper" : family === "Grey" ? "Ink" : `${tone}${family}`;
  if (role === "Body text") return light < 0.3 ? "Ink" : `${tone}${family}`;
  return `${tone}${family}`.trim();
}

function buildColors(raw: RawPage): ColorToken[] {
  const byKind = (kind: RawColor["kind"]) => raw.colors.filter((color) => color.kind === kind).sort((a, b) => b.count - a.count);

  const bg = raw.heroBackground || byKind("bg")[0]?.hex || raw.bodyBackground || "#FFFFFF";
  // The body colour is the real reading colour. The most frequent colour is
  // often muted label text, which would be wrong for "Body text".
  let text = raw.bodyText || byKind("text")[0]?.hex || "#111111";
  const luminance = (hex: string) => {
    const value = hex.replace("#", "");
    const channels = [0, 2, 4].map((index) => parseInt(value.slice(index, index + 2), 16) / 255);
    const linear = channels.map((channel) => (channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4));
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
  };
  if (Math.abs(luminance(bg) - luminance(text)) < 0.18) {
    const readable = byKind("text").find((color) => Math.abs(luminance(bg) - luminance(color.hex)) > 0.3);
    if (readable) text = readable.hex;
  }
  const borderCandidates = byKind("border");
  const border =
    borderCandidates.find((color) => Math.abs(luminance(bg) - luminance(color.hex)) > 0.09)?.hex ??
    borderCandidates[0]?.hex ??
    "#DDDDDD";

  const accentCandidate = raw.colors
    .filter((color) => {
      const value = color.hex.replace("#", "");
      const r = parseInt(value.slice(0, 2), 16) / 255;
      const g = parseInt(value.slice(2, 4), 16) / 255;
      const b = parseInt(value.slice(4, 6), 16) / 255;
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const saturation = max === 0 ? 0 : (max - min) / max;
      return saturation > 0.22 && max > 0.15 && min < 0.9;
    })
    .sort((a, b) => b.count - a.count)[0]?.hex;

  let accent = accentCandidate ?? (border !== bg && border !== text ? border : byKind("text")[1]?.hex ?? text);
  if (Math.abs(luminance(accent) - luminance(bg)) < 0.12) accent = text;
  const surface = byKind("bg").find((color) => color.hex !== bg)?.hex ?? bg;

  return [
    { name: colorName(bg, "Page background"), hex: bg, role: "Page background" },
    { name: colorName(text, "Body text"), hex: text, role: "Body text" },
    { name: colorName(accent, "Accent"), hex: accent, role: "Accent, buttons and links" },
    { name: colorName(border, "Border"), hex: border, role: "Borders and hairlines" },
    { name: colorName(surface, "Surface"), hex: surface, role: "Secondary surface" },
    { name: colorName(byKind("text")[1]?.hex ?? text, "Secondary text"), hex: byKind("text")[1]?.hex ?? text, role: "Secondary text" },
  ].filter(
    (color, index, list) =>
      color.role.startsWith("Accent") ||
      list.findIndex((other) => other.hex === color.hex) === index,
  );
}

function buildFonts(raw: RawPage): FontToken[] {
  const source = raw.fontSignals.google
    ? "Google Fonts, loaded over the network"
    : raw.fontSignals.adobe
      ? "Adobe Fonts, loaded over the network"
      : raw.fontSignals.selfHosted
        ? "Self-hosted font files"
        : "System or custom font stack";

  const ICON_FONT = /font awesome|fontawesome|material icons|material symbols|ionicons|feather icons|bootstrap icons|lucide/i;

  return raw.fonts
    .filter((font) => !ICON_FONT.test(font.family))
    .sort((a, b) => b.count - a.count)
    .slice(0, 4)
    .map((font) => {
      const role = font.hasHeading && font.hasBody ? "Headings and body" : font.hasHeading ? "Headings" : "Body, labels and buttons";
      const tags = font.tags.slice(0, 4).join(", ");
      return {
        family: font.family,
        weights: font.weights.length ? font.weights : [400],
        role,
        usage: `${font.count} visible elements (${tags})`,
        source,
      };
    });
}

function buildTypeScale(raw: RawPage): TypeScaleStep[] {
  const priority: Record<string, number> = { H1: 0, H2: 1, H3: 2, Display: 3, Body: 4, Caption: 5 };
  const best = new Map<string, RawType>();
  for (const step of raw.type) {
    const signature = `${step.family}:${step.size}:${step.lineHeight}:${step.weight}`;
    const previous = best.get(signature);
    if (!previous || (priority[step.level] ?? 9) < (priority[previous.level] ?? 9)) {
      best.set(signature, step);
    }
  }
  return Array.from(best.values())
    .map((step) => ({
      level: step.level,
      fontFamily: step.family,
      fontWeight: step.weight,
      size: step.size,
      lineHeight: step.lineHeight,
      letterSpacing: step.letterSpacing,
      usage: `${step.transform === "none" ? "normal case" : step.transform}${step.sample ? ` · "${step.sample}"` : ""}`,
    }));
}

function buildSpacing(raw: RawPage): SpacingStep[] {
  const values = raw.spacing
    .filter((step) => step.px >= 4)
    .sort((a, b) => b.count - a.count)
    .slice(0, 6)
    .map((step, index) => ({
      token: String(index + 1),
      px: step.px,
      usage: `Seen ${step.count} times as padding or gap`,
    }));

  if (values.length === 0) {
    return [
      { token: "1", px: 8, usage: "Small gap" },
      { token: "2", px: 24, usage: "Card padding" },
      { token: "3", px: 64, usage: "Section spacing" },
    ];
  }
  return values;
}

function buildRadii(raw: RawPage): RadiusStep[] {
  const values = raw.radii
    .sort((a, b) => b.count - a.count)
    .slice(0, 4)
    .map((step, index) => ({
      token: step.px >= 999 ? "pill" : index === 0 ? "md" : index === 1 ? "sm" : "lg",
      px: step.px,
      usage: `Seen ${step.count} times`,
    }));

  if (values.length === 0) return [{ token: "none", px: 0, usage: "Square corners" }];
  return values;
}

function buildButtons(raw: RawPage, background: string): ButtonStyle[] {
  const buttons = raw.buttons.slice(0, 3);
  if (buttons.length === 0) {
    return [
      {
        name: "Primary",
        background,
        text: raw.colors.find((color) => color.kind === "text")?.hex ?? "#FFFFFF",
        border: "none",
        padding: "14px 24px",
        fontSize: 15,
        radius: 8,
        hover: "No button styles found on the page",
      },
    ];
  }
  return buttons;
}

function stackOf(raw: RawPage, headers: Record<string, string>): StackInfo {
  const html = raw.scripts.join(" ");
  const all = `${raw.generator} ${raw.generators.join(" ")} ${html}`;

  const framework = /__NEXT_DATA__|\/_next\//.test(all)
    ? "Next.js"
    : /__NUXT__|\/_nuxt\//.test(all)
      ? "Nuxt"
      : /astro-island|\/_astro\//.test(all)
        ? "Astro"
        : /__sveltekit|_app\/immutable/.test(all)
          ? "SvelteKit"
          : /cdn\.shopify\.com/.test(all)
            ? "Shopify"
            : /wp-content|wp-includes/.test(all)
              ? "WordPress"
              : /data-wf-|webflow\.(js|com)/.test(all)
                ? "Webflow"
                : /squarespace/.test(all)
                  ? "Squarespace"
                  : /framer\.com|data-framer/.test(all)
                    ? "Framer"
                    : /gatsby/.test(all)
                      ? "Gatsby"
                      : /react/.test(all)
                        ? "React"
                        : "No framework detected";

  const styling = /tailwind|tw-/.test(all)
    ? "Tailwind CSS"
    : /data-styled|styled-components/.test(all)
      ? "styled-components"
      : /\.module\.css|\/css\/|\/_next\/static\/css/.test(all)
        ? "CSS files and CSS modules"
        : "Custom CSS";

  const animation = raw.libs.length ? raw.libs.join(", ") : "CSS transitions and animations";

  const cms = /sanity/.test(all)
    ? "Sanity"
    : /contentful/.test(all)
      ? "Contentful"
      : /storyblok/.test(all)
        ? "Storyblok"
        : /prismic/.test(all)
          ? "Prismic"
          : /wp-content/.test(all)
            ? "WordPress"
            : "No CMS detected";

  const fontSource = raw.fontSignals.google
    ? "Google Fonts"
    : raw.fontSignals.adobe
      ? "Adobe Fonts"
      : raw.fontSignals.selfHosted
        ? "Self-hosted webfonts"
        : "System fonts";

  const server = (headers["server"] ?? "").toLowerCase();
  const hosting = /vercel/.test(`${server} ${headers["x-vercel-id"] ?? ""}`)
    ? "Vercel"
    : /netlify/.test(`${server} ${headers["x-nf-request-id"] ?? ""}`)
      ? "Netlify"
      : /cloudflare/.test(server)
        ? "Cloudflare"
        : /shopify/.test(server)
          ? "Shopify"
          : "Unknown hosting";

  return { framework, styling, animation, cms, fontSource, hosting };
}

const FRIENDLY_NAMES: Record<string, string> = {
  "text-tout": "Statement",
  "card-grid": "Card grid",
  diptych: "Diptych",
  "global-footer": "Footer",
  "site-header": "Navigation",
  "site-footer": "Footer",
  hero: "Hero",
  nav: "Navigation",
  header: "Navigation",
  footer: "Footer",
  gallery: "Gallery",
  carousel: "Carousel",
  "hero-section": "Hero",
};

function friendlyName(section: RawSection): string {
  const key = section.className.trim().toLowerCase();
  if (FRIENDLY_NAMES[key]) return FRIENDLY_NAMES[key];
  return section.name;
}

function purposeFor(name: string, index: number, total: number): string {
  const lower = name.toLowerCase();
  if (/nav|menu|header/.test(lower)) return "Navigation. Links to the main parts of the page.";
  if (index === 0) return "First screen. The page makes its main promise here.";
  if (/hero|intro|title/.test(lower)) return "Opens the page with the main headline and image.";
  if (/work|project|feature|product|service|menu|collection|pricing/.test(lower)) return "Shows the main offer in a structured list or grid.";
  if (/about|story|studio|team|mission|quote/.test(lower)) return "Explains who is behind the work.";
  if (/testimonial|customer|review|logo/.test(lower)) return "Adds proof from customers or partners.";
  if (/gallery|image|photo|reel|showcase/.test(lower)) return "Uses images or video to carry the mood.";
  if (/faq|question/.test(lower)) return "Answers common questions.";
  if (/contact|cta|subscribe|sign|book|visit|start|ready|footer/.test(lower)) return "Asks for the next action and gives contact details.";
  return `Section ${index + 1} of ${total} on the live page.`;
}

export function toTemplate(
  raw: RawPage,
  options: {
    category: Category;
    slug: string;
    name?: string;
    headers: Record<string, string>;
    poster: string;
    video: string;
    videoMaster: string;
    fullPage: string;
    capturedAt: string;
  },
): Template {
  const host = new URL(raw.url).hostname.replace(/^www\./, "");
  const colors = buildColors(raw);
  // An accent that matches the page or the text does no work in the swatches.
  const accentRow = colors[2];
  if (accentRow && (accentRow.hex === colors[0]?.hex || accentRow.hex === colors[1]?.hex)) {
    const alternative = colors.slice(3).find(
      (color) => color.hex !== colors[0]?.hex && color.hex !== colors[1]?.hex,
    );
    if (alternative) {
      accentRow.hex = alternative.hex;
      accentRow.name = colorName(alternative.hex, "Accent");
    }
  }

  const uniqueColors = colors.filter(
    (color, index, list) =>
      color.role.startsWith("Accent") ||
      list.findIndex((other) => other.hex === color.hex) === index,
  );

  const design: DesignSystem = {
    colors: uniqueColors,
    fonts: buildFonts(raw),
    typeScale: buildTypeScale(raw),
    spacing: buildSpacing(raw),
    radii: buildRadii(raw),
    buttons: [],
    breakpoints:
      raw.breakpoints.length > 0
        ? raw.breakpoints.slice(0, 5).map((width) => ({
            name: `${width}px`,
            px: width,
            note: `Media query found at min-width ${width}px`,
          }))
        : [
            { name: "sm", px: 640, note: "Typical mobile breakpoint; no query readable" },
            { name: "lg", px: 1024, note: "Typical tablet breakpoint; no query readable" },
            { name: "xl", px: 1440, note: "Desktop capture width" },
          ],
  };
  design.buttons = buildButtons(raw, design.colors[0]?.hex ?? "#FFFFFF");

  const sections: TemplateSection[] = raw.sections.map((section, index) => {
    const next = raw.sections[index + 1];
    const layout: SectionLayout = {
      position: `${Math.round(section.top)}px from the top, ${section.height}px tall, ${Math.round((section.width / 1440) * 100)}% of the 1440px window`,
      beside: section.layout.split
        ? "Side-by-side columns"
        : section.layout.columns > 1
          ? `${section.layout.columns}-column grid`
          : section.layout.fullWidth
            ? "Full width, stacked content"
            : "Single centred column",
      structure: `${section.layout.display}${section.layout.columns > 1 ? `, ${section.layout.columns} columns` : ""}, ${section.layout.rows} visible blocks${section.layout.centred ? ", content centred and narrower than the window" : ""}`,
    };

    const typography: SectionTypography = {
      fontFamily: section.typography.family,
      fontWeight: section.typography.weight,
      fontSize: section.typography.size,
      lineHeight: section.typography.lineHeight,
    };

    return {
      id: `${options.slug}-${index + 1}`,
      name: friendlyName(section),
      order: index + 1,
      purpose: purposeFor(section.name, index, raw.sections.length),
      copy: section.copy || "No readable text in this section.",
      typography,
      layout,
      assets: section.assets.map((asset) => ({
        kind: asset.kind,
        url: asset.url,
        alt: `${asset.alt} (${asset.width}x${asset.height})`,
      })),
      motions: section.motions.map<MotionToken>((motion) => ({
        name: motion.name,
        duration: motion.duration,
        delay: motion.delay,
        easing: motion.easing,
        note: motion.note,
      })),
      transitionToNext: next
        ? `Scroll continues into "${next.name}". Detected motion: ${next.motions[0]?.name ?? "none"}.`
        : "End of page.",
    };
  });

  if (raw.libs.length > 0 && sections[0]) {
    const scrollLibs = raw.libs.filter((lib) => /GSAP|Locomotive|AOS|Lenis|Framer/.test(lib));
    if (scrollLibs.length) {
      sections[0].motions.push({
        name: `${scrollLibs.join(" + ")} detected`,
        duration: 0,
        delay: 0,
        easing: "driven by the library",
        note: "Scroll-linked reveals are present on the live page; exact timings are set in JavaScript.",
      });
    }
  }

  const titleClean = raw.title.split(/\s+[|–—]\s+/)[0]?.trim() || host;
  const name = options.name?.trim() || raw.siteName || titleClean;
  const firstSentence = (raw.description || raw.h1 || raw.sections[0]?.copy || "")
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s/)[0]
    .slice(0, 160);

  const descriptionParts = [
    raw.description || raw.h1 || firstSentence,
    raw.h1 && raw.description ? `The page leads with “${raw.h1.slice(0, 90)}”.` : "",
    `${raw.sections.length} top-level sections, ${design.colors.length} colour tokens and ${design.fonts.length} font families, read from the live DOM.`,
  ].filter(Boolean);

  return {
    id: options.slug,
    slug: options.slug,
    name,
    category: options.category,
    tagline: firstSentence || `${name} — live design study.`,
    description: descriptionParts.join(" ").slice(0, 420),
    url: raw.url,
    poster: options.poster,
    video: options.video,
    videoMaster: options.videoMaster,
    fullPage: options.fullPage,
    kind: "live",
    credit: `Study of ${host}, captured ${new Date(options.capturedAt).toISOString().slice(0, 10)}. Design and copy belong to ${host}.`,
    capturedAt: options.capturedAt,
    stack: stackOf(raw, options.headers),
    design,
    sections,
  };
}
