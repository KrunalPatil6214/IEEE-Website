import { useState, useEffect } from "react";

export default function ScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      setPct((scrollTop / (scrollHeight - clientHeight)) * 100);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      style={{
        position: "fixed",
        top: 0, left: 0,
        height: 2, zIndex: 1000,
        width: `${pct}%`,
        background: "linear-gradient(to right, #006699, #C8960C)",
        boxShadow: "0 0 8px rgba(0,102,153,0.6)",
        transition: "width 100ms linear",
      }}
    />
  );
}