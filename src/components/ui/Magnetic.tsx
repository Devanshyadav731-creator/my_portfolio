"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";

interface MagneticProps {
  children: ReactNode;
  className?: string;
}

export function Magnetic({ children, className = "" }: MagneticProps) {
  const wrapperRef = useRef<HTMLSpanElement | null>(null);
  const boundsRef = useRef<DOMRect | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const frameRef = useRef(0);
  const tapFeedbackTimeoutRef = useRef<number | null>(null);
  const [isActive, setIsActive] = useState(false);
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

  const handlePointerDown = (event: PointerEvent<HTMLSpanElement>) => {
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
  };

  const handlePointerEnter = (event: PointerEvent<HTMLSpanElement>) => {
    if (
      event.pointerType !== "mouse" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    boundsRef.current = event.currentTarget.getBoundingClientRect();
    setIsActive(true);
  };

  const handlePointerMove = (event: PointerEvent<HTMLSpanElement>) => {
    const bounds = boundsRef.current;
    const wrapper = wrapperRef.current;
    if (!bounds || !wrapper || event.pointerType !== "mouse") return;

    pointerRef.current = {
      x: event.clientX - bounds.left - bounds.width / 2,
      y: event.clientY - bounds.top - bounds.height / 2,
    };

    if (frameRef.current) return;
    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = 0;
      const { x, y } = pointerRef.current;
      const offsetX = Math.max(-6, Math.min(6, x * 0.16));
      const offsetY = Math.max(-6, Math.min(6, y * 0.16));
      wrapper.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
    });
  };

  const resetPosition = () => {
    boundsRef.current = null;
    if (frameRef.current) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
    }

    if (wrapperRef.current) {
      wrapperRef.current.style.transform = "translate3d(0, 0, 0)";
    }
    setIsActive(false);
  };

  return (
    <span
      ref={wrapperRef}
      className={`magnetic-cta inline-flex ${className}`}
      data-magnetic-active={isActive ? "true" : undefined}
      data-touch-active={isTapActive ? "true" : undefined}
      onPointerDown={handlePointerDown}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPosition}
      onPointerCancel={resetPosition}
    >
      {children}
    </span>
  );
}
