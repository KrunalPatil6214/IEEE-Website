// hover-detail-card.tsx
// Animated card with a hover overlay exposing two action buttons.
// Used on the Chapters page to present each IEEE chapter.

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ButtonConfig {
  text: string;
  /** Tailwind bg class, e.g. "bg-white/90" */
  color?: string;
  /** Tailwind hover-bg class, e.g. "hover:bg-white" */
  hoverColor?: string;
  /** Tailwind text class, e.g. "text-gray-900" */
  textColor?: string;
  onClick?: () => void;
}

interface PillConfig {
  text: string;
  color?: string;
  textColor?: string;
}

export interface HoverDetailCardProps {
  title?: string;
  subtitle?: string;
  /** Array of image URLs — first 10 are shown in the 5×2 grid */
  images?: string[];
  primaryButton?: ButtonConfig;
  secondaryButton?: ButtonConfig;
  pills?: {
    left: PillConfig;
    sparkle?: { show: boolean; color?: string };
    right: PillConfig;
  };
  enableAnimations?: boolean;
}

// ─── Animation variants ────────────────────────────────────────────────────────

const containerVariants = {
  hidden:  { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { type: "spring" as const, stiffness: 300, damping: 30, staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const contentVariants = {
  hidden:  { opacity: 0, x: -25, scale: 0.95, filter: "blur(4px)" },
  visible: {
    opacity: 1, x: 0, scale: 1, filter: "blur(0px)",
    transition: { type: "spring" as const, stiffness: 400, damping: 28, mass: 0.6 },
  },
};

const imageVariants = {
  hidden:  { opacity: 0, scale: 0.8, y: 10 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring" as const, stiffness: 400, damping: 25 } },
};

const bottomSectionVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.4 } },
};

const pillVariants = {
  hidden:  { opacity: 0, x: -20, scale: 0.9, filter: "blur(3px)" },
  visible: {
    opacity: 1, x: 0, scale: 1, filter: "blur(0px)",
    transition: { type: "spring" as const, stiffness: 450, damping: 25, mass: 0.5 },
  },
};

const textVariants = {
  hidden:  { opacity: 0, y: 15, scale: 0.95, filter: "blur(4px)" },
  visible: {
    opacity: 1, y: 0, scale: 1, filter: "blur(0px)",
    transition: { type: "spring" as const, stiffness: 400, damping: 30, mass: 0.7 },
  },
};

// ─── Component ────────────────────────────────────────────────────────────────

export function HoverDetailCard({
  title = "Chapter",
  subtitle = "IEEE Student Branch",
  images = [],
  primaryButton = {
    text: "Join Chapter",
    color: "bg-ieee-blue",
    hoverColor: "hover:bg-ieee-navy",
    textColor: "text-white",
  },
  secondaryButton = {
    text: "Learn More",
    color: "bg-white/90",
    hoverColor: "hover:bg-white",
    textColor: "text-slate-900",
  },
  pills = {
    left:    { text: "Active",    color: "bg-blue-100",  textColor: "text-blue-800" },
    sparkle: { show: true,        color: "bg-purple-100 text-purple-800" },
    right:   { text: "Open",      color: "bg-green-100", textColor: "text-green-800" },
  },
  enableAnimations = true,
}: HoverDetailCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const shouldAnimate = enableAnimations && !shouldReduceMotion;

  // Pad to exactly 10 slots (null = placeholder)
  const displayImages: (string | null)[] = [
    ...images.slice(0, 10),
    ...Array(Math.max(0, 10 - images.length)).fill(null),
  ];

  return (
    <motion.div
      className="w-full"
      initial={shouldAnimate ? "hidden" : "visible"}
      animate="visible"
      variants={shouldAnimate ? containerVariants : {}}
    >
      <motion.div
        className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
        variants={shouldAnimate ? contentVariants : {}}
      >
        {/* ── Top: Image Grid ─────────────────────────────────────────────── */}
        <motion.div
          className="bg-slate-50 p-4 border-b border-slate-100 relative"
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
          variants={shouldAnimate ? contentVariants : {}}
        >
          <div className="grid grid-cols-5 gap-2 relative">
            {displayImages.map((src, index) => (
              <motion.div
                key={index}
                className="relative aspect-square overflow-hidden rounded-lg bg-slate-200"
                variants={shouldAnimate ? imageVariants : {}}
                animate={{ scale: isHovered ? 0.85 : 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              >
                {src ? (
                  <img
                    src={src}
                    alt={`${title} ${index + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={(e) => {
                      // Hide broken image; parent div's bg-slate-200 acts as fallback
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                ) : (
                  // Shimmer placeholder for empty slots
                  <div className="w-full h-full bg-gradient-to-br from-slate-200 via-slate-100 to-slate-200 animate-pulse" />
                )}
              </motion.div>
            ))}
          </div>

          {/* Hover overlay with CTA buttons */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center rounded-t-2xl"
              >
                <div className="flex gap-3">
                  <motion.button
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25, delay: 0.1 }}
                    onClick={primaryButton.onClick}
                    className={`${primaryButton.color ?? "bg-ieee-blue"} ${primaryButton.hoverColor ?? "hover:bg-ieee-navy"} ${primaryButton.textColor ?? "text-white"} cursor-pointer px-4 py-2 rounded-xl text-sm font-semibold shadow-lg hover:shadow-xl transition-all duration-200`}
                  >
                    {primaryButton.text}
                  </motion.button>
                  <motion.button
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25, delay: 0.2 }}
                    onClick={secondaryButton.onClick}
                    className={`${secondaryButton.color ?? "bg-white/90"} ${secondaryButton.hoverColor ?? "hover:bg-white"} ${secondaryButton.textColor ?? "text-slate-900"} cursor-pointer px-4 py-2 rounded-xl text-sm font-semibold shadow-lg hover:shadow-xl transition-all duration-200`}
                  >
                    {secondaryButton.text}
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ── Bottom: Metadata ─────────────────────────────────────────────── */}
        <motion.div
          className="p-5"
          variants={shouldAnimate ? bottomSectionVariants : {}}
        >
          {/* Pills row */}
          <motion.div
            className="flex items-center justify-between mb-4"
            variants={shouldAnimate ? contentVariants : {}}
          >
            <motion.div
              className="flex items-center gap-2"
              variants={shouldAnimate ? bottomSectionVariants : {}}
            >
              <motion.span
                className={`${pills.left.color ?? "bg-blue-100"} ${pills.left.textColor ?? "text-blue-800"} px-3 py-1 rounded-full text-xs font-semibold`}
                variants={shouldAnimate ? pillVariants : {}}
              >
                {pills.left.text}
              </motion.span>
              {pills.sparkle?.show && (
                <motion.div
                  className={`${pills.sparkle.color ?? "bg-purple-100 text-purple-700"} p-1.5 rounded-full`}
                  variants={shouldAnimate ? pillVariants : {}}
                  whileHover={shouldAnimate ? { rotate: 15, scale: 1.1, transition: { type: "spring", stiffness: 400 } } : {}}
                >
                  <Sparkles className="w-3 h-3" />
                </motion.div>
              )}
            </motion.div>
            <motion.span
              className={`${pills.right.color ?? "bg-green-100"} ${pills.right.textColor ?? "text-green-800"} px-3 py-1 rounded-full text-xs font-semibold`}
              variants={shouldAnimate ? pillVariants : {}}
            >
              {pills.right.text}
            </motion.span>
          </motion.div>

          {/* Title + Subtitle */}
          <motion.div variants={shouldAnimate ? bottomSectionVariants : {}}>
            <motion.h3
              className="text-xl font-bold text-ieee-navy mb-1 leading-tight"
              variants={shouldAnimate ? textVariants : {}}
            >
              {title}
            </motion.h3>
            <motion.p
              className="text-slate-500 text-sm leading-relaxed"
              variants={shouldAnimate ? textVariants : {}}
            >
              {subtitle}
            </motion.p>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
