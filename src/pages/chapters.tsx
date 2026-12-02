// chapters.tsx
// Chapters listing page — data-driven via chapterData.ts CHAPTER_CARDS.
// Each chapter is rendered with the HoverDetailCard component.
// Hover the image grid to reveal "Join Chapter" / "Learn More" buttons.

import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { HoverDetailCard } from "@/components/ui/hover-detail-card";
import { CHAPTER_CARDS } from "@/lib/chapterData";

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** Returns the route a chapter card should navigate to. */
function chapterRoute(id: string, hasPage: boolean): string {
  return hasPage ? `/chapters/${id}` : "/coming-soon";
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ChaptersPage() {
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        <title>Our Chapters — IEEE Student Branch</title>
        <meta
          name="description"
          content="Explore the various IEEE technical chapters and affinity groups within our IEEE Student Branch. Join the one that matches your passion."
        />
      </Helmet>

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden bg-ieee-blue py-20 text-white md:py-28"
        aria-label="Chapters hero"
      >
        {/* Decorative shapes */}
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rotate-45 bg-white/5"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-16 right-48 h-64 w-64 rotate-12 bg-ieee-navy/30"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-white/60">
              IEEE Student Branch
            </p>
            <h1 className="mb-4 text-4xl font-black tracking-tight md:text-5xl lg:text-6xl">
              Our Technical Chapters
            </h1>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-white/80">
              Dive deep into specific domains of technology, connect with domain
              experts, and participate in specialized events through our
              technical chapters and affinity groups.
            </p>
          </motion.div>
        
        </div>
      </section>

      {/* ── Chapter Cards Grid ───────────────────────────────────────────── */}
      <section
        className="py-16 md:py-24 bg-slate-50"
        aria-labelledby="chapters-heading"
      >
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <h2 id="chapters-heading" className="sr-only">
            Active Chapters
          </h2>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {CHAPTER_CARDS.map((chapter, i) => (
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-48px" }}
                transition={{ duration: 0.4, delay: i * 0.08, ease: "easeOut" }}
              >
                <HoverDetailCard
                  title={chapter.name}
                  subtitle={chapter.tagline}
                  images={chapter.images}
                  pills={chapter.pills}
                  enableAnimations
                  primaryButton={{
                    text: "Join Chapter",
                    color: "bg-ieee-blue",
                    hoverColor: "hover:bg-ieee-navy",
                    textColor: "text-white",
                    onClick: () => navigate(chapterRoute(chapter.id, chapter.hasPage)),
                  }}
                  secondaryButton={{
                    text: "Learn More",
                    color: "bg-white/90",
                    hoverColor: "hover:bg-white",
                    textColor: "text-slate-900",
                    onClick: () => navigate(chapterRoute(chapter.id, chapter.hasPage)),
                  }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Join CTA ──────────────────────────────────────────────────────── */}
      <section
        className="bg-ieee-blue py-16 text-white md:py-20"
        aria-label="Pitch a new chapter"
      >
        <div className="mx-auto max-w-3xl px-4 text-center md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <h2 className="mb-3 text-3xl font-black md:text-4xl">
              Looking for something else?
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-white/80">
              Don't see a chapter for your technical interest? We're always
              looking to expand our scope. If you have a group of passionate
              students ready to start a new IEEE technical chapter, reach out!
            </p>
            <Button
              asChild
              className="rounded-full bg-white px-8 py-3 font-bold text-ieee-blue hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Link to="/contact">Pitch a New Chapter</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
