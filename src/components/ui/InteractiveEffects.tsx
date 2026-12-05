"use client";

import { useEffect, useRef } from "react";

export function InteractiveEffects() {
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const spotlight = spotlightRef.current;
    const supportsMouseHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (
      !spotlight ||
      !supportsMouseHover.matches ||
      motionPreference.matches
    ) {
      return;
    }

    let frameId = 0;
    let pointerX = 0;
    let pointerY = 0;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || motionPreference.matches) return;

      pointerX = event.clientX;
      pointerY = event.clientY;

      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        spotlight.style.transform = `translate3d(${pointerX - 280}px, ${pointerY - 280}px, 0)`;
        spotlight.style.opacity = "1";
      });
    };

    const hideSpotlight = () => {
      spotlight.style.opacity = "0";
    };
    const handleMotionPreferenceChange = () => {
      if (motionPreference.matches) {
        hideSpotlight();
        if (frameId) {
          window.cancelAnimationFrame(frameId);
          frameId = 0;
        }
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("blur", hideSpotlight);
    document.addEventListener("pointerleave", hideSpotlight);
    motionPreference.addEventListener("change", handleMotionPreferenceChange);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("blur", hideSpotlight);
      document.removeEventListener("pointerleave", hideSpotlight);
      motionPreference.removeEventListener(
        "change",
        handleMotionPreferenceChange
      );
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div
      ref={spotlightRef}
      aria-hidden="true"
      className="cursor-spotlight pointer-events-none fixed left-0 top-0 z-0 h-[560px] w-[560px] opacity-0"
    />
  );
}
