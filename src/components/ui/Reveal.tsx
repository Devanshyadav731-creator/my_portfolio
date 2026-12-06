"use client";

import { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Reveals its children smoothly when entering the viewport.
 * Respects `prefers-reduced-motion` and reveals immediately if IntersectionObserver is unavailable.
 */
export function Reveal({ children, className = "", delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (motionPreference.matches || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (!entry) return;

        setIsReady(true);
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -32px 0px",
      }
    );

    observer.observe(node);

    const handleMotionPreferenceChange = () => {
      if (motionPreference.matches) {
        setIsVisible(true);
        setIsReady(false);
        observer.disconnect();
      }
    };
    motionPreference.addEventListener("change", handleMotionPreferenceChange);

    return () => {
      observer.disconnect();
      motionPreference.removeEventListener(
        "change",
        handleMotionPreferenceChange
      );
    };
  }, []);

  return (
    <div
      ref={ref}
      data-reveal-ready={isReady}
      data-reveal-visible={isVisible}
      style={
        isReady && !isVisible ? { transitionDelay: `${delayMs}ms` } : undefined
      }
      className={`${
        isReady
          ? `transition-[opacity,transform] duration-700 ease-out ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
            }`
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
