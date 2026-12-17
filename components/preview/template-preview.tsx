"use client";

import type { CSSProperties, ReactNode } from "react";
import {
  BrandProvider,
  useBrand,
  usePreviewWidth,
} from "@/components/preview/brand-context";
import type { PreviewImage, PreviewModel, PreviewSectionData } from "@/lib/preview-model";

function useLayout() {
  const width = usePreviewWidth();
  return {
    width,
    phone: width < 640,
    tablet: width >= 640 && width < 1024,
    gutter: width < 640 ? 18 : 28,
  };
}

function Nav() {
  const brand = useBrand();
  const { palette } = brand;
  const { phone } = useLayout();

  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 10,
        padding: phone ? "14px 18px" : "18px 28px",
        borderBottom: `1px solid ${palette.line}`,
        background: palette.bg,
        color: palette.ink,
        fontFamily: brand.bodyFont,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
        {brand.logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={brand.logo}
            alt={`${brand.brandName} logo`}
            style={{ height: phone ? 22 : 26, width: "auto", maxWidth: 96, objectFit: "contain" }}
          />
        ) : null}
        <span
          style={{
            fontFamily: brand.headingFont,
            fontWeight: 600,
            fontSize: phone ? 15 : 16,
            letterSpacing: "-0.02em",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {brand.brandName || "Your brand"}
        </span>
      </div>

      <nav style={{ display: "flex", alignItems: "center", gap: phone ? 10 : 16, flexShrink: 0 }}>
        {brand.navLinks.slice(0, phone ? 1 : 3).map((link) => (
          <a
            key={`${link.label}-${link.url}`}
            href={link.url || "#"}
            style={{
              color: palette.muted,
              textDecoration: "none",
              fontSize: phone ? 12 : 13,
              whiteSpace: "nowrap",
            }}
          >
            {link.label || "Link"}
          </a>
        ))}
        <span
          style={{
            background: palette.accent,
            color: palette.accentInk,
            borderRadius: 999,
            padding: phone ? "8px 12px" : "9px 15px",
            fontSize: phone ? 12 : 13,
            fontWeight: 500,
            whiteSpace: "nowrap",
          }}
        >
          {brand.ctaLabel}
        </span>
      </nav>
    </header>
  );
}

function Reveal({
  motion,
  children,
}: {
  motion: PreviewSectionData["motion"];
  children: ReactNode;
}) {
  return (
    <div
      className="preview-reveal"
      style={{
        animationDuration: `${motion.duration}ms`,
        animationDelay: `${motion.delay}ms`,
        animationTimingFunction: motion.easing,
      }}
    >
      {children}
    </div>
  );
}

function Media({
  media,
  motion,
  radius,
  aspect = "4 / 3",
  eager = false,
}: {
  media: PreviewImage[];
  motion: PreviewSectionData["motion"];
  radius: number;
  aspect?: string;
  eager?: boolean;
}) {
  const { phone, width } = useLayout();
  if (media.length === 0) return null;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: media.length > 1 && !phone ? "repeat(2, minmax(0,1fr))" : "1fr",
        gap: 10,
        minWidth: 0,
      }}
    >
      {media.slice(0, 4).map((image, index) => (
        <div
          key={`${image.src.slice(0, 24)}-${index}`}
          style={{
            overflow: "hidden",
            borderRadius: radius,
            background: "rgba(0,0,0,0.06)",
            aspectRatio: aspect,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={width >= 768 && image.high ? image.high : image.src}
            alt=""
            loading={eager ? "eager" : "lazy"}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              animation:
                motion.imageDuration > 0
                  ? `preview-kenburns ${motion.imageDuration}ms ${motion.imageEasing} infinite alternate`
                  : undefined,
            }}
          />
        </div>
      ))}
    </div>
  );
}

function Section({ section, index }: { section: PreviewSectionData; index: number }) {
  const brand = useBrand();
  const { palette } = brand;
  const { phone, tablet, gutter, width } = useLayout();
  const isDark = section.dark;
  const surface = isDark ? palette.ink : palette.bg;
  const text = isDark ? palette.bg : palette.ink;
  const muted = isDark ? palette.line : palette.muted;
  const display = brand.displaySize;
  const pad = brand.sectionPadding;
  const vertical = phone ? 40 : tablet ? Math.round(pad * 0.8) : pad;

  const base: CSSProperties = {
    padding: `${vertical}px ${gutter}px`,
    background: surface,
    color: text,
    fontFamily: brand.bodyFont,
    borderTop: index === 0 ? "none" : `1px solid ${palette.line}`,
    overflow: "hidden",
  };

  const eyebrow = section.eyebrow ? (
    <p
      style={{
        margin: 0,
        fontSize: 12,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        color: isDark ? palette.accent : palette.muted,
        fontWeight: 500,
      }}
    >
      {section.eyebrow}
    </p>
  ) : null;

  const heading = (desktop: number): CSSProperties => ({
    margin: "10px 0 0",
    fontFamily: brand.headingFont,
    fontWeight: 600,
    fontSize: phone ? Math.min(desktop, 36) : tablet ? Math.min(desktop, 48) : desktop,
    lineHeight: 1.06,
    letterSpacing: "-0.03em",
    textWrap: "balance",
  });

  const body = section.body ? (
    <p
      style={{
        margin: "14px 0 0",
        fontSize: phone ? 15 : 16,
        lineHeight: 1.65,
        color: muted,
        maxWidth: "58ch",
      }}
    >
      {section.body}
    </p>
  ) : null;

  const cta = (
    <span
      style={{
        display: "inline-flex",
        marginTop: 22,
        background: palette.accent,
        color: palette.accentInk,
        borderRadius: 999,
        padding: "13px 22px",
        fontSize: 14,
        fontWeight: 500,
      }}
    >
      {brand.ctaLabel}
    </span>
  );

  if (section.variant === "hero") {
    return (
      <Reveal motion={section.motion}>
        <section style={{ ...base, paddingTop: vertical + (phone ? 8 : 12) }}>
          <div
            style={{
              display: "grid",
              gap: phone ? 20 : 28,
              alignItems: "center",
              gridTemplateColumns:
                section.media.length > 0 && !phone
                  ? "minmax(0, 1.05fr) minmax(0, 0.95fr)"
                  : "1fr",
            }}
          >
            <div style={{ minWidth: 0 }}>
              {eyebrow}
              <h1 style={heading(Math.min(display, 72))}>{section.heading}</h1>
              {body}
              {cta}
            </div>
            <Media
              media={section.media}
              motion={section.motion}
              radius={brand.radius}
              aspect={phone ? "4 / 3" : "4 / 5"}
              eager
            />
          </div>
        </section>
      </Reveal>
    );
  }

  if (section.variant === "footer") {
    return (
      <Reveal motion={section.motion}>
        <footer style={{ ...base, paddingTop: Math.round(vertical * 0.8) }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: phone ? 16 : 24, justifyContent: "space-between" }}>
            <div>
              <p
                style={{
                  margin: 0,
                  fontFamily: brand.headingFont,
                  fontSize: 22,
                  fontWeight: 600,
                  letterSpacing: "-0.02em",
                }}
              >
                {brand.brandName}
              </p>
              <p style={{ margin: "6px 0 0", fontSize: 13, color: muted }}>{brand.tagline}</p>
            </div>
            <div style={{ fontSize: 13, color: muted, display: "grid", gap: 4 }}>
              {brand.contact.address ? <span>{brand.contact.address}</span> : null}
              {brand.contact.email ? <span>{brand.contact.email}</span> : null}
              {brand.contact.phone ? <span>{brand.contact.phone}</span> : null}
            </div>
            <div style={{ display: "flex", gap: 14, fontSize: 13, flexWrap: "wrap" }}>
              {brand.navLinks.map((link) => (
                <a
                  key={`${link.label}-f`}
                  href={link.url || "#"}
                  style={{ color: muted, textDecoration: "none" }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </Reveal>
    );
  }

  if (section.variant === "panel") {
    return (
      <Reveal motion={section.motion}>
        <section style={{ ...base, background: palette.ink, color: palette.bg }}>
          <div
            style={{
              display: "grid",
              gap: phone ? 20 : 28,
              gridTemplateColumns:
                section.media.length > 0 && !phone ? "minmax(0, 1fr) minmax(0, 0.8fr)" : "1fr",
              alignItems: "center",
            }}
          >
            <div style={{ minWidth: 0 }}>
              {eyebrow}
              <h2 style={{ ...heading(Math.min(display, 56)), color: palette.bg }}>
                {section.heading}
              </h2>
              {body}
              <div style={{ display: "grid", gap: 4, marginTop: 18, fontSize: 14 }}>
                {brand.contact.email ? <span>{brand.contact.email}</span> : null}
                {brand.contact.phone ? <span>{brand.contact.phone}</span> : null}
                {brand.contact.address ? <span>{brand.contact.address}</span> : null}
              </div>
              {cta}
            </div>
            <Media
              media={section.media}
              motion={section.motion}
              radius={brand.radius}
              aspect="1 / 1"
            />
          </div>
        </section>
      </Reveal>
    );
  }

  if (section.variant === "grid") {
    return (
      <Reveal motion={section.motion}>
        <section style={base}>
          {eyebrow}
          <h2 style={heading(Math.min(display, 52))}>{section.heading}</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                phone ? "1fr" : tablet ? "repeat(2, minmax(0, 1fr))" : "repeat(3, minmax(0, 1fr))",
              gap: 12,
              marginTop: 24,
            }}
          >
            {section.items.map((item, itemIndex) => (
              <article
                key={`${item.title}-${itemIndex}`}
                style={{
                  border: `1px solid ${palette.line}`,
                  borderRadius: brand.radius,
                  padding: 18,
                  background: palette.surface,
                }}
              >
                <p style={{ margin: 0, fontSize: 15, fontWeight: 600, letterSpacing: "-0.01em" }}>
                  {item.title}
                </p>
                <p style={{ margin: "8px 0 0", fontSize: 13, lineHeight: 1.6, color: muted }}>
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </section>
      </Reveal>
    );
  }

  if (section.variant === "gallery") {
    return (
      <Reveal motion={section.motion}>
        <section style={base}>
          {eyebrow}
          <h2 style={heading(Math.min(display, 44))}>{section.heading}</h2>
          <div
            style={{
              display: "flex",
              gap: 10,
              marginTop: 20,
              overflowX: "auto",
              paddingBottom: 6,
            }}
          >
            {section.media.map((image, mediaIndex) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={`${image.src.slice(0, 20)}-${mediaIndex}`}
                src={width >= 768 && image.high ? image.high : image.src}
                alt=""
                loading="lazy"
                style={{
                  height: phone ? 150 : 190,
                  width: phone ? 120 : 150,
                  objectFit: "cover",
                  borderRadius: brand.radius,
                  flex: "0 0 auto",
                }}
              />
            ))}
          </div>
        </section>
      </Reveal>
    );
  }

  return (
    <Reveal motion={section.motion}>
      <section style={base}>
        <div
          style={{
            display: "grid",
            gap: phone ? 20 : 32,
            gridTemplateColumns:
              section.media.length > 0 && !phone
                ? "minmax(0, 1.1fr) minmax(0, 0.9fr)"
                : "1fr",
            alignItems: "center",
          }}
        >
          <div style={{ order: section.mediaRight && !phone ? 2 : 1, minWidth: 0 }}>
            {eyebrow}
            <h2 style={heading(Math.min(display, 48))}>{section.heading}</h2>
            {body}
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 16 }}>
              {brand.navLinks.slice(0, 2).map((link) => (
                <a
                  key={`${link.label}-s`}
                  href={link.url || "#"}
                  style={{ color: palette.accent, fontSize: 14, fontWeight: 500 }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div style={{ order: section.mediaRight && !phone ? 1 : 2, minWidth: 0 }}>
            <Media media={section.media} motion={section.motion} radius={brand.radius} />
          </div>
        </div>
      </section>
    </Reveal>
  );
}

export function TemplatePreview({
  model,
  width = 1280,
}: {
  model: PreviewModel;
  width?: number;
}) {
  return (
    <BrandProvider model={model} width={width}>
      <div
        style={{
          background: model.palette.bg,
          color: model.palette.ink,
          fontFamily: model.bodyFont,
          fontSize: 16,
          minHeight: "100%",
        }}
      >
        <Nav />
        {model.sections.map((section, index) => (
          <Section key={section.id} section={section} index={index} />
        ))}
      </div>
    </BrandProvider>
  );
}
