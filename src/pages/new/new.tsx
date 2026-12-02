import { useState, useEffect, createContext, useContext } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// THEME CONTEXT
// ─────────────────────────────────────────────────────────────────────────────
interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextType>({
  isDark: false,
  toggleTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);

// ─────────────────────────────────────────────────────────────────────────────
// SCROLL REVEAL — must re-run after content mounts (loaded=true)
// ─────────────────────────────────────────────────────────────────────────────
function useScrollReveal(loaded: boolean) {
  useEffect(() => {
    if (!loaded) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [loaded]);
}

// ─────────────────────────────────────────────────────────────────────────────
// IMPORTS
// ─────────────────────────────────────────────────────────────────────────────
import HeroSection from "./hero";
import StatsSection from "./stats";
import DomainsSection from "./domains";
import EventsSection from "./events";
import AchievementsSection from "./achievements";
import TeamSection from "./teams";
import ContactSection from "./contacts";
import TelemetryBar from "./telemetry_bar";
import Footer from "./footer";
import CustomCursor from "./cursor";
import ScrollProgress from "./scrollprogress";
import Preloader from "./preloader";
import Navbar from "./navbar";

// ─────────────────────────────────────────────────────────────────────────────
// MAIN PAGE COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
export default function NewPage() {
  const [loaded, setLoaded] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => setIsDark((prev) => !prev);

  useScrollReveal(loaded);

  // Apply theme attribute to document
  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      isDark ? "dark" : "light"
    );
  }, [isDark]);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {!loaded && <Preloader onComplete={() => setLoaded(true)} />}
      {loaded && (
        <>
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          <main>
            <HeroSection />
            <TelemetryBar />
            <StatsSection />
            <DomainsSection />
            <EventsSection />
            <AchievementsSection />
            <TeamSection />
            <ContactSection />
          </main>
          <Footer />
        </>
      )}
    </ThemeContext.Provider>
  );
}