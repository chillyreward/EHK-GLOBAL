"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A large statement whose words darken as the reader scrolls past.
 * Without JavaScript, or with reduced motion, all words show at full strength.
 */
export function RevealText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");
  const [armed, setArmed] = useState(false);
  const [count, setCount] = useState(words.length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setArmed(true);
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.88; // words begin to darken when the top reaches here
      const end = vh * 0.38; // and are all dark when the bottom reaches here
      const p = (start - r.top) / (r.height + start - end);
      setCount(Math.round(Math.min(1, Math.max(0, p)) * words.length));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [words.length]);

  return (
    <p ref={ref} className={`${className ?? ""} ${armed ? "reveal-armed" : ""}`}>
      {words.map((w, i) => (
        <span key={i} className="reveal-word" data-on={i < count}>
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
