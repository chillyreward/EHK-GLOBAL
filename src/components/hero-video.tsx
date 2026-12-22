"use client";

import { useEffect, useRef, useState } from "react";

type Props = { mp4: string; webm?: string; poster: string };

/**
 * Silent looping background video with a visible pause button.
 * Not rendered at all unless a video file exists at build time.
 * Skipped for people who prefer reduced motion or have data saving on.
 */
export function HeroVideo({ mp4, webm, poster }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [allowed, setAllowed] = useState(false);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    setAllowed(!reduce && !conn?.saveData);
  }, []);

  if (!allowed) return null;

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <video
        ref={ref}
        className="absolute inset-0 z-[1] h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
        aria-hidden="true"
      >
        {webm && <source src={webm} type="video/webm" />}
        <source src={mp4} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={!playing}
        className="absolute bottom-5 right-5 z-[4] inline-flex min-h-[2.75rem] items-center gap-2 border border-white/40 bg-green-950/60 px-4 text-sm font-medium text-white backdrop-blur hover:bg-green-950/85 sm:right-8 lg:right-12"
      >
        {playing ? "Pause video" : "Play video"}
      </button>
    </>
  );
}
