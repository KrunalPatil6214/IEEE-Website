import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Zap, Cpu } from 'lucide-react';
import { ProfileCard } from '@/components/ui/profile-card';
import {
  TEAM_SECTIONS,
  CHAPTER_META,
  getMainCommitteeTeam,
  getChapterTeam,
  getMainCommitteeMemberCount,
  getChapterMemberCount,
  getInitials,
} from '@/lib/members';
import type { ResolvedMember, TeamSection } from '@/lib/members';
import { useMemo, useState, useEffect, useRef, useCallback } from 'react';

// ─── Photo loader ─────────────────────────────────────────────────────────────
// pfps.bin is NOT fetched on module load — it is deferred until the browser is
// idle (requestIdleCallback) so it never sits on the critical path.

const CACHE_BUST = '2026-03-01';

let photoCache: Record<string, string> | null = null;
let photoPromise: Promise<Record<string, string>> | null = null;
const photoListeners = new Set<() => void>();

function loadPhotos(): Promise<Record<string, string>> {
  if (photoCache) return Promise.resolve(photoCache);
  if (photoPromise) return photoPromise;

  photoPromise = fetch(`/pfps.bin?v=${CACHE_BUST}`, {
    priority: 'low' as RequestInit['priority'],
  })
    .then((r) => {
      if (!r.ok) throw new Error(`pfps.bin ${r.status}`);
      return r.arrayBuffer();
    })
    .then(async (buf) => {
      let json: string;
      try {
        const ds = new DecompressionStream('gzip');
        const w = ds.writable.getWriter();
        w.write(new Uint8Array(buf));
        w.close();
        json = await new Response(ds.readable).text();
      } catch {
        json = new TextDecoder().decode(buf);
      }
      const parsed = JSON.parse(json) as Record<string, string | { format: string; data: string }>;
      const flat: Record<string, string> = {};
      for (const [k, v] of Object.entries(parsed)) {
        flat[k] = typeof v === 'string' ? v : v.data;
      }
      photoCache = flat;
      photoListeners.forEach((cb) => cb());
      photoListeners.clear();
      return photoCache;
    })
    .catch((err) => {
      console.warn('[team] pfps.bin load failed:', err);
      photoCache = {};
      photoListeners.forEach((cb) => cb());
      photoListeners.clear();
      return photoCache!;
    });

  return photoPromise;
}

function schedulePhotoLoad() {
  if (typeof window === 'undefined') return;
  if ('requestIdleCallback' in window) {
    (window as Window & { requestIdleCallback: (cb: () => void) => void })
      .requestIdleCallback(loadPhotos);
  } else {
    setTimeout(loadPhotos, 300);
  }
}

// ─── usePhoto hook ────────────────────────────────────────────────────────────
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
    return () => { photoListeners.delete(notify); };
  }, [photoKey]);

  if (!photoKey || photoCache === null) return null;
  return photoCache[photoKey] ?? null;
}

// ─── Group definitions ────────────────────────────────────────────────────────

interface GroupTab {
  id: string;
  label: string;
  shortLabel: string;
  icon: React.ReactNode;
  count: number;
}

function useGroupTabs(): GroupTab[] {
  return useMemo(() => [
    {
      id: 'main',
      label: 'Main Committee',
      shortLabel: 'Main',
      icon: <Users className="h-4 w-4" />,
      count: getMainCommitteeMemberCount(),
    },
    ...CHAPTER_META.map((ch) => ({
      id: ch.id,
      label: ch.shortName + ' Chapter',
      shortLabel: ch.shortName,
      icon: ch.id === 'vts' ? <Zap className="h-4 w-4" /> : <Cpu className="h-4 w-4" />,
      count: getChapterMemberCount(ch.id),
    })),
  ], []);
}

// ─── Member Card Wrapper ──────────────────────────────────────────────────────

function MemberProfileCard({ member, index }: { member: ResolvedMember; index: number }) {
  const src = usePhoto(member.photoKey);
  const initials = getInitials(member.name);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, delay: (index % 8) * 0.04, ease: 'easeOut' }}
    >
      <ProfileCard
        name={member.name}
        role={member.role}
        photoSrc={src}
        initials={initials}
        email={member.email}
        linkedin={member.linkedin}
      />
    </motion.div>
  );
}

// ─── Section block (for main committee) ───────────────────────────────────────

function TeamSectionBlock({ section, groupKey }: { section: TeamSection; groupKey: string }) {
  const members = useMemo(() => getMainCommitteeTeam(section.key), [section.key]);
  if (members.length === 0) return null;

  return (
    <section
      className={`py-16 md:py-20 ${section.alternate ? 'bg-slate-50' : 'bg-white'}`}
      aria-labelledby={`section-${groupKey}-${section.key}`}
    >
      <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-64px' }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="mb-10 flex flex-col gap-1 border-l-4 border-ieee-blue pl-4"
        >
          <h2
            id={`section-${groupKey}-${section.key}`}
            className="text-2xl font-black tracking-tight text-ieee-navy md:text-3xl"
          >
            {section.label}
          </h2>
          {section.description && (
            <p className="max-w-2xl text-sm text-slate-500 md:text-base">{section.description}</p>
          )}
          <p className="text-xs font-medium text-ieee-blue/70 mt-0.5">
            {members.length} {members.length === 1 ? 'member' : 'members'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {members.map((m, i) => (
            <MemberProfileCard key={m.id} member={m} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Chapter team section ─────────────────────────────────────────────────────

function ChapterSection({ chapterId }: { chapterId: string }) {
  const meta = CHAPTER_META.find((c) => c.id === chapterId);
  const members = useMemo(() => getChapterTeam(chapterId), [chapterId]);

  if (!meta || members.length === 0) return null;

  return (
    <section className="py-16 md:py-20 bg-white" aria-labelledby={`chapter-${chapterId}`}>
      <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-64px' }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="mb-10 flex flex-col gap-1 border-l-4 border-ieee-blue pl-4"
        >
          <h2
            id={`chapter-${chapterId}`}
            className="text-2xl font-black tracking-tight text-ieee-navy md:text-3xl"
          >
            {meta.label} — Leadership
          </h2>
          <p className="max-w-2xl text-sm text-slate-500 md:text-base">{meta.description}</p>
          <p className="text-xs font-medium text-ieee-blue/70 mt-0.5">
            {members.length} {members.length === 1 ? 'member' : 'members'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {members.map((m, i) => (
            <MemberProfileCard key={`${chapterId}-${m.id}`} member={m} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Orbital Pill Switcher ────────────────────────────────────────────────────

function OrbitalPillSwitcher({
  tabs,
  activeId,
  onChange,
}: {
  tabs: GroupTab[];
  activeId: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="flex items-center justify-center gap-1 rounded-2xl bg-white/80 p-1.5 shadow-lg shadow-slate-200/60 backdrop-blur-xl border border-slate-200/60">
      {tabs.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`
              relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold
              transition-colors duration-300 ease-out
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ieee-blue focus-visible:ring-offset-2
              ${isActive ? 'text-white' : 'text-slate-600 hover:text-ieee-blue'}
            `}
            aria-pressed={isActive}
          >
            {/* Sliding backdrop */}
            {isActive && (
              <motion.div
                layoutId="pill-indicator"
                className="absolute inset-0 rounded-xl bg-ieee-blue shadow-md shadow-ieee-blue/30"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                style={{ zIndex: 0 }}
              />
            )}

            {/* Content above backdrop */}
            <span className="relative z-10 flex items-center gap-2">
              {tab.icon}
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="inline sm:hidden">{tab.shortLabel}</span>
              <span
                className={`
                  inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-bold
                  transition-colors duration-300
                  ${isActive
                    ? 'bg-white/25 text-white'
                    : 'bg-slate-100 text-slate-500'
                  }
                `}
              >
                {tab.count}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

// ─── Sticky wrapper for the switcher ──────────────────────────────────────────

function StickyPillBar({
  tabs,
  activeId,
  onChange,
}: {
  tabs: GroupTab[];
  activeId: string;
  onChange: (id: string) => void;
}) {
  const [isSticky, setIsSticky] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsSticky(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Sentinel — when this scrolls out of view, the bar becomes sticky */}
      <div ref={sentinelRef} className="h-0" aria-hidden="true" />

      <div
        className={`
          sticky top-0 z-50 flex justify-center py-4 transition-all duration-300
          ${isSticky
            ? 'bg-white/70 backdrop-blur-xl shadow-sm border-b border-slate-100'
            : 'bg-transparent'
          }
        `}
      >
        <OrbitalPillSwitcher tabs={tabs} activeId={activeId} onChange={onChange} />
      </div>
    </>
  );
}

// ─── Sub-team quick jump pills (main committee only) ──────────────────────────

function SubTeamPills({ activeGroupId }: { activeGroupId: string }) {
  if (activeGroupId !== 'main') return null;

  const sectionsWithMembers = TEAM_SECTIONS.filter(
    (s) => getMainCommitteeTeam(s.key).length > 0
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, delay: 0.1 }}
      className="flex justify-center"
    >
      <div className="flex flex-wrap justify-center gap-2 px-4 pb-4">
        {sectionsWithMembers.map((s) => (
          <a
            key={s.key}
            href={`#section-main-${s.key}`}
            className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600
                       transition-all duration-200
                       hover:border-ieee-blue hover:bg-ieee-blue/5 hover:text-ieee-blue
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ieee-blue"
          >
            {s.label}
          </a>
        ))}
      </div>
    </motion.div>
  );
}

// ─── Content renderer ─────────────────────────────────────────────────────────

function GroupContent({ activeId }: { activeId: string }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeId}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      >
        {activeId === 'main' ? (
          <>
            {/* Counselor placeholder */}
            {getMainCommitteeTeam('counselor').length === 0 && (
              <div className="bg-ieee-navy/5 border-b border-slate-200">
                <div className="mx-auto max-w-[1440px] px-4 py-4 md:px-8 lg:px-16">
                  <p className="text-sm text-slate-500 italic">
                    <span className="font-semibold text-ieee-navy">Faculty Counselor</span> — details will be added shortly.
                  </p>
                </div>
              </div>
            )}
            {TEAM_SECTIONS.map((section) => (
              <TeamSectionBlock key={section.key} section={section} groupKey="main" />
            ))}
          </>
        ) : (
          <ChapterSection chapterId={activeId} />
        )}
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TeamPage() {
  const tabs = useGroupTabs();
  const [activeGroup, setActiveGroup] = useState('main');

  // Scroll to top of content when switching groups
  const handleGroupChange = useCallback((id: string) => {
    setActiveGroup(id);
    // Smooth scroll to just below hero
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <Helmet>
        <title>Our Team — IEEE Student Chapter</title>
        <meta
          name="description"
          content="Meet the students behind the IEEE Student Chapter — Counselor, core committee, chapter leadership, and every team that makes the branch run."
        />
      </Helmet>

      {/* Hero */}
      <section className="relative overflow-hidden bg-ieee-blue py-20 text-white md:py-28">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rotate-45 bg-white/5" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-16 right-48 h-64 w-64 rotate-12 bg-ieee-navy/30" aria-hidden="true" />

        <div className="relative mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-white/60">
              IEEE Student Branch
            </p>
            <h1 className="mb-4 text-4xl font-black tracking-tight md:text-5xl lg:text-6xl">
              Meet Our People
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-white/80">
              The IEEE Student Branch is driven by a passionate group of students spanning
              engineering, technology, and innovation. From the main committee to our specialized
              chapters — together we advance technology for the benefit of humanity.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sticky Orbital Pill Switcher */}
      <StickyPillBar tabs={tabs} activeId={activeGroup} onChange={handleGroupChange} />

      {/* Sub-team pills (main committee only) */}
      <AnimatePresence mode="wait">
        <SubTeamPills activeGroupId={activeGroup} />
      </AnimatePresence>

      {/* Group content */}
      <GroupContent activeId={activeGroup} />

      {/* Join CTA */}
      <section className="bg-ieee-blue py-16 text-white md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 text-center md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <h2 className="mb-3 text-3xl font-black md:text-4xl">Want to join us?</h2>
            <p className="mx-auto mb-8 max-w-xl text-lg text-white/80">
              We are always looking for motivated students to join our teams. Reach out and
              become part of the IEEE Student Branch family.
            </p>
            <a
              href="/contact"
              className="inline-block rounded-full bg-white px-8 py-3 text-sm font-bold text-ieee-blue transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Get in touch
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
