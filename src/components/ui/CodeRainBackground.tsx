"use client";

import { useEffect, useRef } from "react";

interface CodeDrop {
  x: number;
  y: number;
  speed: number;
  opacity: number;
  glyphs: string[];
}

const CODE_GLYPHS = ["0", "1", "{", "}", "[", "]", "<", ">", "/", ";"];
const TRAIL_LENGTH = 4;

function randomGlyph() {
  return CODE_GLYPHS[Math.floor(Math.random() * CODE_GLYPHS.length)] ?? "0";
}

function randomGlyphTrail() {
  return Array.from({ length: TRAIL_LENGTH }, randomGlyph);
}

export function CodeRainBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !host || !context) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const drops: CodeDrop[] = [];
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let fontSize = 14;
    let lineHeight = 19;
    let codeColor = "37 99 235";
    let isInView = false;
    let isPageVisible = !document.hidden;
    let frameId = 0;
    let lastFrameTime = 0;

    const updateTheme = () => {
      codeColor =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--neural-rgb")
          .trim() || codeColor;
    };

    const drawRain = (animate: boolean, delta: number) => {
      context.clearRect(0, 0, width, height);

      drops.forEach((drop) => {
        if (animate) {
          drop.y += drop.speed * delta;
          if (drop.y - TRAIL_LENGTH * lineHeight > height) {
            drop.y = -Math.random() * height * 0.25;
            drop.glyphs = randomGlyphTrail();
          } else if (Math.random() < 0.025) {
            drop.glyphs.unshift(randomGlyph());
            drop.glyphs.length = TRAIL_LENGTH;
          }
        }

        for (let trailIndex = 0; trailIndex < TRAIL_LENGTH; trailIndex += 1) {
          const glyphY = drop.y - trailIndex * lineHeight;
          if (glyphY < -lineHeight || glyphY > height + lineHeight) continue;

          const trailOpacity =
            drop.opacity * (trailIndex === 0 ? 0.9 : 0.52 / trailIndex);
          context.fillStyle = `rgb(${codeColor} / ${trailOpacity})`;
          context.fillText(drop.glyphs[trailIndex] ?? "0", drop.x, glyphY);
        }
      });
    };

    const shouldAnimate = () =>
      isInView && isPageVisible && !motionPreference.matches;

    const animate = (time: number) => {
      frameId = 0;
      if (!shouldAnimate()) return;

      if (time - lastFrameTime >= 1000 / 24) {
        const delta = lastFrameTime
          ? Math.min((time - lastFrameTime) / (1000 / 60), 2)
          : 1;
        drawRain(true, delta);
        lastFrameTime = time;
      }

      frameId = window.requestAnimationFrame(animate);
    };

    const syncAnimation = () => {
      if (!shouldAnimate()) {
        if (frameId) window.cancelAnimationFrame(frameId);
        frameId = 0;
        lastFrameTime = 0;
        if (motionPreference.matches) drawRain(false, 0);
        return;
      }

      if (!frameId) frameId = window.requestAnimationFrame(animate);
    };

    const resizeCanvas = () => {
      const bounds = host.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      fontSize = width < 600 ? 12 : 14;
      lineHeight = fontSize * 1.4;
      const monoFont =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--font-mono")
          .trim() || "monospace";
      context.font = `${fontSize}px ${monoFont}, monospace`;

      const dropCount = Math.min(12, Math.max(4, Math.floor(width / 110)));
      drops.length = 0;
      for (let index = 0; index < dropCount; index += 1) {
        drops.push({
          x: ((index + 0.5) * width) / dropCount,
          y: Math.random() * height,
          speed: 0.45 + Math.random() * 0.45,
          opacity: 0.08 + Math.random() * 0.08,
          glyphs: randomGlyphTrail(),
        });
      }

      if (motionPreference.matches) drawRain(false, 0);
      syncAnimation();
    };

    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            ([entry]) => {
              isInView = Boolean(entry?.isIntersecting);
              syncAnimation();
            },
            { rootMargin: "100px 0px" }
          );
    if (observer) {
      observer.observe(host);
    } else {
      isInView = true;
    }

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(resizeCanvas);
    resizeObserver?.observe(host);
    if (!resizeObserver) window.addEventListener("resize", resizeCanvas);

    const themeObserver = new MutationObserver(() => {
      updateTheme();
      if (motionPreference.matches) drawRain(false, 0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
      syncAnimation();
    };
    const handleMotionPreferenceChange = () => {
      syncAnimation();
    };

    updateTheme();
    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionPreference.addEventListener("change", handleMotionPreferenceChange);
    resizeCanvas();

    return () => {
      observer?.disconnect();
      resizeObserver?.disconnect();
      themeObserver.disconnect();
      if (!resizeObserver) window.removeEventListener("resize", resizeCanvas);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionPreference.removeEventListener(
        "change",
        handleMotionPreferenceChange
      );
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="code-rain-background pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
