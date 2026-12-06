"use client";

import { useEffect, useRef } from "react";

export function InteractiveEffects() {
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const spotlight = spotlightRef.current;
    if (!spotlight) return;

    const supportsMouseHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let frameId = 0;
    let pointerX = 0;
    let pointerY = 0;

    const handlePointerMove = (event: PointerEvent) => {
      if (
        event.pointerType !== "mouse" ||
        !supportsMouseHover.matches ||
        motionPreference.matches
      ) {
        return;
      }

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

    const updatePointerTracking = () => {
      if (supportsMouseHover.matches && !motionPreference.matches) {
        window.addEventListener("pointermove", handlePointerMove, {
          passive: true,
        });
        return;
      }

      window.removeEventListener("pointermove", handlePointerMove);
      hideSpotlight();
      spotlight.style.removeProperty("transform");
      if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
    };

    window.addEventListener("blur", hideSpotlight);
    document.addEventListener("pointerleave", hideSpotlight);
    supportsMouseHover.addEventListener("change", updatePointerTracking);
    motionPreference.addEventListener("change", updatePointerTracking);
    updatePointerTracking();

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("blur", hideSpotlight);
      document.removeEventListener("pointerleave", hideSpotlight);
      supportsMouseHover.removeEventListener("change", updatePointerTracking);
      motionPreference.removeEventListener("change", updatePointerTracking);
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
