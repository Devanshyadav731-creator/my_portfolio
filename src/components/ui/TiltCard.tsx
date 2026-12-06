"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";

interface TiltCardProps {
  children: ReactNode;
}

export function TiltCard({ children }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const boundsRef = useRef<DOMRect | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const frameRef = useRef(0);
  const tapFeedbackTimeoutRef = useRef<number | null>(null);
  const [isTilting, setIsTilting] = useState(false);
  const [isTapActive, setIsTapActive] = useState(false);

  useEffect(
    () => () => {
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
      if (tapFeedbackTimeoutRef.current) {
        window.clearTimeout(tapFeedbackTimeoutRef.current);
      }
    },
    []
  );

  const handlePointerDown = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (
        event.pointerType !== "touch" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      if (tapFeedbackTimeoutRef.current) {
        window.clearTimeout(tapFeedbackTimeoutRef.current);
      }
      setIsTapActive(true);
      tapFeedbackTimeoutRef.current = window.setTimeout(() => {
        tapFeedbackTimeoutRef.current = null;
        setIsTapActive(false);
      }, 180);
    },
    []
  );

  const resetTilt = useCallback(() => {
    boundsRef.current = null;
    if (frameRef.current) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
    }

    cardRef.current?.style.setProperty("--tilt-x", "0deg");
    cardRef.current?.style.setProperty("--tilt-y", "0deg");
    cardRef.current?.style.setProperty("--holo-x", "50%");
    cardRef.current?.style.setProperty("--holo-y", "50%");
    cardRef.current?.style.setProperty("--holo-angle", "0deg");
    setIsTilting(false);
  }, []);

  const updateTilt = useCallback(
    (clientX: number, clientY: number, bounds: DOMRect) => {
      pointerRef.current = {
        x: Math.max(0, Math.min(1, (clientX - bounds.left) / bounds.width)),
        y: Math.max(0, Math.min(1, (clientY - bounds.top) / bounds.height)),
      };

      if (frameRef.current) return;
      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = 0;
        const card = cardRef.current;
        if (!card) return;

        const { x, y } = pointerRef.current;
        card.style.setProperty("--tilt-x", `${(0.5 - y) * 16}deg`);
        card.style.setProperty("--tilt-y", `${(x - 0.5) * 16}deg`);
        card.style.setProperty("--holo-x", `${x * 100}%`);
        card.style.setProperty("--holo-y", `${y * 100}%`);
        card.style.setProperty("--holo-angle", `${(x + y) * 180}deg`);
      });
    },
    []
  );

  const handlePointerEnter = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (
        event.pointerType !== "mouse" ||
        !window.matchMedia("(any-hover: hover) and (any-pointer: fine)")
          .matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      const bounds = event.currentTarget.getBoundingClientRect();
      boundsRef.current = bounds;
      setIsTilting(true);
      updateTilt(event.clientX, event.clientY, bounds);
    },
    [updateTilt]
  );

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (event.pointerType !== "mouse") return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        resetTilt();
        return;
      }

      if (
        !window.matchMedia("(any-hover: hover) and (any-pointer: fine)").matches
      ) {
        return;
      }

      let bounds = boundsRef.current;
      if (!bounds) {
        bounds = event.currentTarget.getBoundingClientRect();
        boundsRef.current = bounds;
        setIsTilting(true);
      }
      if (bounds.width === 0 || bounds.height === 0) return;

      updateTilt(event.clientX, event.clientY, bounds);
    },
    [resetTilt, updateTilt]
  );

  useEffect(() => {
    if (!isTilting) return;

    const handleWindowPointerMove = (event: globalThis.PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        resetTilt();
        return;
      }

      const bounds = boundsRef.current;
      if (!bounds) return;

      const isWithinCard =
        event.clientX >= bounds.left &&
        event.clientX <= bounds.right &&
        event.clientY >= bounds.top &&
        event.clientY <= bounds.bottom;

      if (!isWithinCard) {
        resetTilt();
        return;
      }

      updateTilt(event.clientX, event.clientY, bounds);
    };

    window.addEventListener("pointermove", handleWindowPointerMove, {
      passive: true,
    });
    window.addEventListener("blur", resetTilt);

    return () => {
      window.removeEventListener("pointermove", handleWindowPointerMove);
      window.removeEventListener("blur", resetTilt);
    };
  }, [isTilting, resetTilt, updateTilt]);

  return (
    <div
      className="project-tilt h-full"
      data-tilting={isTilting ? "true" : undefined}
      data-tap-active={isTapActive ? "true" : undefined}
      onPointerDown={handlePointerDown}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerCancel={resetTilt}
    >
      <div ref={cardRef} className="project-tilt-inner h-full">
        <div className="project-tilt-content h-full">{children}</div>
      </div>
    </div>
  );
}
