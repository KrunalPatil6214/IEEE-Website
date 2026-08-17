// ChapterPage.tsx
// A fully data-driven IEEE Chapter page component.
// Usage: <ChapterPage chapterId="vts" /> or <ChapterPage chapterId="sensors" />

import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { getChapter } from "@/lib/chapterData";

// Map URL slugs → chapterData keys (handles plural/singular variants)
const SLUG_ALIAS: Record<string, string> = {
  sensor: "sensors",
};

// ─── pfp.bin Photo Loader (same logic as team.tsx) ────────────────────────────

const CACHE_BUST = "2026-03-01";

let photoCache: Record<string, string> | null = null;
let photoPromise: Promise<Record<string, string>> | null = null;
const photoListeners = new Set<() => void>();

function loadPhotos(): Promise<Record<string, string>> {
  if (photoCache) return Promise.resolve(photoCache);
  if (photoPromise) return photoPromise;

  photoPromise = fetch(`/pfps.bin?v=${CACHE_BUST}`, {
    priority: "low" as RequestInit["priority"],
  })
    .then((r) => {
      if (!r.ok) throw new Error(`pfps.bin ${r.status}`);
      return r.arrayBuffer();
    })
    .then(async (buf) => {
      let json: string;
      try {
        const ds = new DecompressionStream("gzip");
        const w = ds.writable.getWriter();
        w.write(new Uint8Array(buf));
        w.close();
        json = await new Response(ds.readable).text();
      } catch {
        json = new TextDecoder().decode(buf);
      }
      const parsed = JSON.parse(json) as Record<
        string,
        string | { format: string; data: string }
      >;
      const flat: Record<string, string> = {};
      for (const [k, v] of Object.entries(parsed)) {
        flat[k] = typeof v === "string" ? v : v.data;
      }
      photoCache = flat;
      photoListeners.forEach((cb) => cb());
      photoListeners.clear();
      return photoCache;
    })
    .catch((err) => {
      console.warn("[ChapterPage] pfps.bin load failed:", err);
      photoCache = {};
      photoListeners.forEach((cb) => cb());
      photoListeners.clear();
      return photoCache!;
    });

  return photoPromise;
}

function schedulePhotoLoad() {
  if (typeof window === "undefined") return;
  if ("requestIdleCallback" in window) {
    (window as Window & { requestIdleCallback: (cb: () => void) => void })
      .requestIdleCallback(loadPhotos);
  } else {
    setTimeout(loadPhotos, 300);
  }
}

function usePhoto(photoKey: string | undefined): string | null {
  const [, forceUpdate] = useState(0);
  const scheduledRef = useRef(false);

  useEffect(() => {
    if (!photoKey) return;
    if (!scheduledRef.current) {
      scheduledRef.current = true;
      schedulePhotoLoad();
    }
    if (photoCache !== null) return;
    const notify = () => forceUpdate((n) => n + 1);
    photoListeners.add(notify);
    return () => {
      photoListeners.delete(notify);
    };
  }, [photoKey]);

  if (!photoKey || photoCache === null) return null;
  return photoCache[photoKey] ?? null;
}

// ─── Avatar ───────────────────────────────────────────────────────────────────

function Avatar({
  member,
  className = "",
}: {
  member: { name: string; photoKey?: string; initials: string; bg: string };
  className?: string;
}) {
  const src = usePhoto(member.photoKey);
  return src ? (
    <img
      src={src}
      alt={`Portrait of ${member.name}`}
      width={512}
      height={512}
      loading="lazy"
      decoding="async"
      className={`h-full w-full object-cover object-top ${className}`}
    />
  ) : (
    <div
      className="flex h-full w-full items-center justify-center select-none"
      style={{ background: member.bg }}
      aria-hidden="true"
    >
      <span className="text-3xl font-bold text-white">{member.initials}</span>
    </div>
  );
}

// ─── Types ────────────────────────────────────────────────────────────────────

interface TeamMember {
  name: string;
  role: string;
  quote: string;
  photoKey?: string;
  initials: string;
  bg: string;
}

interface WhatWeDoItem {
  number: string;
  title: string;
  description: string;
  icon: string;
}

interface Benefit {
  icon: string;
  title: string;
  description: string;
}

interface ChapterData {
  id: string;
  society: string;
  shortName: string;
  tagline: string;
  accentColor: string;
  accentColorLight: string;
  logo: string;
  hero: {
    eyebrow: string;
    headline: string[];
    highlightWord: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    image: string;
  };
  whatWeDo: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    items: WhatWeDoItem[];
  };
  whyJoin: {
    eyebrow: string;
    headline: string;
    benefits: Benefit[];
  };
  team: {
    eyebrow: string;
    headline: string;
    members: TeamMember[];
  };
}

// ─── Root Page ─────────────────────────────────────────────────────────────────

export default function ChapterPage() {
  const { chapterId = "" } = useParams<{ chapterId: string }>();
  const resolvedId = SLUG_ALIAS[chapterId] ?? chapterId;
  const chapter = getChapter(resolvedId) as ChapterData | null;

  if (!chapter) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <div className="text-center">
          <p className="text-2xl font-headline text-on-surface-variant">
            Chapter not found: <code className="text-primary">{chapterId}</code>
          </p>
          <p className="mt-2 text-on-surface-variant/60 text-sm">
            Check your chapterData.js for a matching id.
          </p>
        </div>
      </div>
    );
  }

  // Inject accent color as a CSS custom property for this chapter instance
  const accentVars = {
    "--chapter-accent": chapter.accentColor,
    "--chapter-accent-light": chapter.accentColorLight,
  } as React.CSSProperties;

  return (
    <div
      className="bg-surface text-on-surface font-body selection:bg-primary-fixed selection:text-on-primary-fixed"
      style={accentVars}
    >
      {/* Google Fonts: DM Serif Display + DM Sans (already loaded via Tailwind config) */}
      <main className="pt-20">
        <HeroSection data={chapter.hero} society={chapter.society} />
        <WhatWeDoSection data={chapter.whatWeDo} />
        <WhyJoinSection data={chapter.whyJoin} />
        <CoreTeamSection data={chapter.team} />
      </main>
    </div>
  );
}

// ─── Hero ──────────────────────────────────────────────────────────────────────

function HeroSection({
  data,
  society,
}: {
  data: ChapterData["hero"];
  society: string;
}) {
  return (
    <section className="relative overflow-hidden min-h-[820px] flex items-center bg-surface-container-low">
      {/* Blueprint grid background */}
      <div className="absolute inset-0 pointer-events-none blueprint-grid opacity-40" />

      {/* Accent gradient orb */}
      <div
        className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-[0.07] blur-3xl pointer-events-none"
        style={{ background: "var(--chapter-accent)" }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 w-full max-w-screen-2xl mx-auto items-stretch">
        {/* ── Left: Image Panel ── */}
        <div className="relative min-h-[460px] lg:min-h-0 order-2 lg:order-1 overflow-hidden">
          {/* Diagonal wedge clip */}
          <div
            className="absolute inset-0 z-10 opacity-20 wedge-clip"
            style={{ background: "var(--chapter-accent)" }}
          />
          <div className="absolute inset-0 wedge-clip z-0 scale-105 overflow-hidden">
            <img
              src={data.image}
              alt={society}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Bottom fade */}
          <div className="absolute inset-x-0 bottom-0 h-24 z-20 bg-gradient-to-t from-surface-container-low to-transparent" />

          {/* Society badge */}
          <div className="absolute top-8 left-8 z-30">
            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] rounded-sm"
              style={{
                background: "var(--chapter-accent)",
                color: "#fff",
              }}
            >
              <span className="material-symbols-outlined text-[14px]">verified</span>
              IEEE Student Chapter
            </span>
          </div>
        </div>

        {/* ── Right: Copy Panel ── */}
        <div className="p-10 lg:p-20 xl:p-28 flex flex-col justify-center order-1 lg:order-2 relative">
          <span className="font-label text-[11px] tracking-[0.35em] uppercase text-tertiary mb-5 font-semibold block">
            {data.eyebrow}
          </span>

          <h1 className="font-headline text-5xl lg:text-6xl xl:text-7xl font-light text-on-surface leading-[1.05] mb-8">
            {data.headline.map((line, i) => (
              <span key={i} className="block">
                {line === data.highlightWord ? (
                  <strong
                    className="font-bold"
                    style={{ color: "var(--chapter-accent)" }}
                  >
                    {line}
                  </strong>
                ) : (
                  line
                )}
              </span>
            ))}
          </h1>

          <p className="text-on-surface-variant text-lg leading-relaxed max-w-xl mb-10">
            {data.description}
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              className="px-8 py-4 rounded-sm font-bold text-white shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-transform duration-150"
              style={{
                background: "var(--chapter-accent)",
                boxShadow: `0 8px 24px color-mix(in srgb, var(--chapter-accent) 30%, transparent)`,
              }}
            >
              {data.ctaPrimary}
            </button>
            <button className="text-tertiary font-bold flex items-center gap-2 px-8 py-4 hover:gap-3 transition-all duration-200">
              {data.ctaSecondary}
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── What We Do ────────────────────────────────────────────────────────────────

function WhatWeDoSection({ data }: { data: ChapterData["whatWeDo"] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="py-28 bg-surface px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="font-label text-[11px] tracking-[0.35em] uppercase text-tertiary mb-2 font-semibold block">
              {data.eyebrow}
            </span>
            <h2 className="text-4xl lg:text-5xl font-headline font-semibold text-on-surface">
              {data.headline}
            </h2>
          </div>
          <p className="text-on-surface-variant max-w-sm leading-relaxed">{data.subtitle}</p>
        </div>

        {/* Accordion rows */}
        <div className="space-y-px">
          {data.items.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={item.number}
                className={`group relative overflow-hidden transition-all duration-500 cursor-pointer ${
                  isOpen
                    ? "bg-primary-container"
                    : "bg-surface-container-low hover:bg-surface-container"
                }`}
                onClick={() => toggle(i)}
              >
                {/* Left accent bar */}
                <div
                  className={`absolute left-0 top-0 bottom-0 w-1 transition-all duration-300 ${
                    isOpen ? "opacity-100" : "opacity-0"
                  }`}
                  style={{ background: "var(--chapter-accent)" }}
                />

                <div className="flex items-center justify-between p-8 pl-10">
                  <div className="flex items-center gap-8">
                    {/* Number */}
                    <span
                      className={`font-headline text-2xl font-light transition-colors duration-300 ${
                        isOpen ? "text-on-primary-container" : "text-outline"
                      }`}
                    >
                      {item.number}
                    </span>

                    {/* Icon */}
                    <span
                      className={`material-symbols-outlined text-2xl transition-colors duration-300 ${
                        isOpen ? "text-on-primary-container" : "text-tertiary"
                      }`}
                      style={isOpen ? { fontVariationSettings: "'FILL' 1" } : {}}
                    >
                      {item.icon}
                    </span>

                    {/* Title */}
                    <h3
                      className={`text-2xl lg:text-3xl font-headline font-medium transition-colors duration-300 ${
                        isOpen ? "text-on-primary-container" : "text-on-surface"
                      }`}
                    >
                      {item.title}
                    </h3>
                  </div>

                  <span
                    className={`material-symbols-outlined text-3xl transition-all duration-300 ${
                      isOpen
                        ? "text-on-primary-container rotate-90"
                        : "text-primary group-hover:translate-x-1"
                    }`}
                  >
                    north_east
                  </span>
                </div>

                {/* Expandable description */}
                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    isOpen ? "max-h-48 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-on-primary-container/80 text-lg leading-relaxed pb-8 pl-[calc(2.5rem+3rem+2rem+2rem)] pr-16 max-w-3xl">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Why Join ──────────────────────────────────────────────────────────────────

function WhyJoinSection({ data }: { data: ChapterData["whyJoin"] }) {
  return (
    <section
      className="py-28 text-on-primary relative overflow-hidden"
      style={{ background: "var(--chapter-accent)" }}
    >
      {/* Subtle grid texture */}
      <div className="absolute inset-0 opacity-[0.05] blueprint-grid pointer-events-none" />

      {/* Large faded text watermark */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-[180px] font-headline font-bold text-white/5 whitespace-nowrap select-none pointer-events-none leading-none">
        IEEE
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <div className="text-center mb-20">
          <span className="font-label text-[11px] tracking-[0.4em] uppercase text-white/50 mb-4 block">
            {data.eyebrow}
          </span>
          <h2 className="text-5xl lg:text-6xl font-headline font-light text-white">
            {data.headline}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-16">
          {data.benefits.map((benefit, i) => (
            <BenefitCard key={benefit.title} benefit={benefit} rotations={[3, -3, 6]} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BenefitCard({
  benefit,
  rotations,
  index,
}: {
  benefit: Benefit;
  rotations: number[];
  index: number;
}) {
  const rot = rotations[index % rotations.length];
  return (
    <div className="flex flex-col items-center text-center group">
      <div
        className="w-24 h-24 rounded-sm bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center mb-8 transition-transform duration-500 hover:rotate-0"
        style={{ transform: `rotate(${rot}deg)` }}
      >
        <span
          className="material-symbols-outlined text-5xl text-white"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          {benefit.icon}
        </span>
      </div>
      <h3 className="text-2xl font-headline font-semibold mb-4 text-white">{benefit.title}</h3>
      <p className="text-white/60 leading-relaxed">{benefit.description}</p>
    </div>
  );
}

// ─── Core Team ─────────────────────────────────────────────────────────────────

function CoreTeamSection({ data }: { data: ChapterData["team"] }) {
  const chair = data.members[0]; // Always feature chair prominently
  const rest = data.members.slice(1);

  return (
    <section className="py-28 bg-surface-container-low px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-end justify-between mb-16 flex-wrap gap-6">
          <div>
            <span className="font-label text-[11px] tracking-[0.35em] uppercase text-tertiary mb-2 font-semibold block">
              {data.eyebrow}
            </span>
            <h2 className="text-4xl lg:text-5xl font-headline font-semibold text-on-surface">
              {data.headline}
            </h2>
          </div>
          <button
            className="font-bold text-sm tracking-widest uppercase pb-1 transition-colors duration-200"
            style={{
              color: "var(--chapter-accent)",
              borderBottom: "2px solid var(--chapter-accent)",
            }}
          >
            Full Directory
          </button>
        </div>

        {/* Featured Chair + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8">
          {/* Chair — tall featured card */}
          <TeamCardFeatured member={chair} />

          {/* Rest — 2×2 grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {rest.map((member) => (
              <TeamCardCompact key={member.name} member={member} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TeamCardFeatured({ member }: { member: TeamMember }) {
  return (
    <div className="group relative overflow-hidden rounded-sm bg-surface-container h-full min-h-[420px]">
      {/* Avatar */}
      <div className="absolute inset-0 overflow-hidden">
        <Avatar member={member} className="transition-transform duration-700 group-hover:scale-105" />
      </div>

      {/* Always-visible name strip */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-8 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
        <div
          className="w-8 h-1 mb-4 rounded-full"
          style={{ background: "var(--chapter-accent)" }}
        />
        <h4 className="text-2xl font-headline font-bold text-white">{member.name}</h4>
        <p
          className="font-label text-[11px] uppercase font-semibold tracking-wider mt-1"
          style={{ color: "var(--chapter-accent)" }}
        >
          {member.role}
        </p>
      </div>

      {/* Hover overlay */}
      <div
        className="absolute inset-0 z-20 p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `color-mix(in srgb, var(--chapter-accent) 93%, black)` }}
      >
        <span className="material-symbols-outlined text-white/40 text-5xl mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>
          format_quote
        </span>
        <p className="text-white/90 text-lg italic leading-relaxed mb-6">"{member.quote}"</p>
        <button className="self-start bg-white text-[color:var(--chapter-accent)] py-2 px-5 rounded-sm text-xs font-bold uppercase tracking-widest">
          View Bio
        </button>
      </div>
    </div>
  );
}

function TeamCardCompact({ member }: { member: TeamMember }) {
  return (
    <div className="group relative overflow-hidden rounded-sm bg-surface-container">
      {/* Avatar square */}
      <div className="aspect-[4/3] relative overflow-hidden bg-surface-container-high">
        <Avatar member={member} className="transition-transform duration-700 group-hover:scale-110" />
        {/* Colored top-right corner badge */}
        <div
          className="absolute top-3 right-3 w-10 h-10 rounded-sm flex items-center justify-center text-white text-xs font-bold"
          style={{ background: "var(--chapter-accent)" }}
        >
          {member.initials}
        </div>
      </div>

      {/* Name / Role strip */}
      <div className="p-5 bg-surface-container">
        <h4 className="text-lg font-headline font-bold text-on-surface">{member.name}</h4>
        <p
          className="font-label text-[11px] uppercase font-semibold tracking-wider mt-0.5"
          style={{ color: "var(--chapter-accent)" }}
        >
          {member.role}
        </p>
      </div>

      {/* Hover quote overlay */}
      <div
        className="absolute inset-0 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `color-mix(in srgb, var(--chapter-accent) 95%, black)` }}
      >
        <p className="text-white text-sm italic leading-relaxed mb-4">"{member.quote}"</p>
        <button
          className="self-start bg-white py-1.5 px-4 rounded-sm text-[11px] font-bold uppercase tracking-widest"
          style={{ color: "var(--chapter-accent)" }}
        >
          View Bio
        </button>
      </div>
    </div>
  );
}