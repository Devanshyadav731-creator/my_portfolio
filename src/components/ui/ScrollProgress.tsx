"use client";

import { useEffect, useRef } from "react";

const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * 18;

export function ScrollProgress() {
  const progressRef = useRef<SVGCircleElement | null>(null);
  const progressBarRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    let frameId = 0;

    const updateProgress = () => {
      frameId = 0;
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollableHeight > 0
          ? Math.min(Math.max(window.scrollY / scrollableHeight, 0), 1)
          : 0;

      if (progressRef.current) {
        progressRef.current.style.strokeDashoffset = `${
          CIRCLE_CIRCUMFERENCE * (1 - progress)
        }`;
      }
      progressBarRef.current?.setAttribute(
        "aria-valuenow",
        String(Math.round(progress * 100))
      );
    };

    const scheduleUpdate = () => {
      if (!frameId) frameId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <a
      href="#home"
      aria-label="Back to top"
      title="Back to top"
      className="scroll-progress fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-canvas/85 text-ink shadow-glow backdrop-blur-md transition-colors hover:border-ink/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:right-6"
    >
      <svg
        ref={progressBarRef}
        aria-label="Page scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
        className="h-full w-full -rotate-90"
        role="progressbar"
        viewBox="0 0 44 44"
      >
        <circle
          className="fill-none stroke-line"
          cx="22"
          cy="22"
          r="18"
          strokeWidth="1.5"
        />
        <circle
          ref={progressRef}
          className="scroll-progress-value fill-none stroke-accentBlue"
          cx="22"
          cy="22"
          r="18"
          strokeDasharray={CIRCLE_CIRCUMFERENCE}
          strokeDashoffset={CIRCLE_CIRCUMFERENCE}
          strokeLinecap="round"
          strokeWidth="1.8"
        />
      </svg>
      <span aria-hidden="true" className="absolute h-1 w-1 rounded-full bg-ink/50" />
    </a>
  );
}
