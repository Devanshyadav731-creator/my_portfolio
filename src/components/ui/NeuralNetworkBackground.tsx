"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export function NeuralNetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !host || !context) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const supportsFinePointer = window.matchMedia(
      "(any-hover: hover) and (any-pointer: fine)"
    );
    const particles: Particle[] = [];
    const pointer = { x: -1000, y: -1000 };
    let width = 0;
    let height = 0;
    let pageLeft = 0;
    let pageTop = 0;
    let pixelRatio = 1;
    let networkColor = "37 99 235";
    let isInView = false;
    let isPageVisible = !document.hidden;
    let frameId = 0;
    let lastFrameTime = 0;

    const resizeCanvas = () => {
      const bounds = host.getBoundingClientRect();
      const previousWidth = width;
      const previousHeight = height;
      width = bounds.width;
      height = bounds.height;
      pageLeft = bounds.left + window.scrollX;
      pageTop = bounds.top + window.scrollY;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      networkColor =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--neural-rgb")
          .trim() || networkColor;

      if (previousWidth > 0 && previousHeight > 0) {
        const scaleX = width / previousWidth;
        const scaleY = height / previousHeight;
        particles.forEach((particle) => {
          particle.x *= scaleX;
          particle.y *= scaleY;
        });
      } else {
        const count = width < 600 ? 18 : 34;
        for (let index = 0; index < count; index += 1) {
          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.28,
            vy: (Math.random() - 0.5) * 0.28,
          });
        }
      }

      const desiredCount = width < 600 ? 18 : 34;
      while (particles.length < desiredCount) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
        });
      }
      particles.length = desiredCount;

      if (motionPreference.matches) drawNetwork(false, 0);
      syncAnimation();
    };

    const drawNetwork = (animate: boolean, delta: number) => {
      context.clearRect(0, 0, width, height);

      if (animate) {
        particles.forEach((particle) => {
          const dx = particle.x - pointer.x;
          const dy = particle.y - pointer.y;
          const distance = Math.hypot(dx, dy);
          if (distance > 0 && distance < 140) {
            const force = (1 - distance / 140) * 0.012 * delta;
            particle.vx += (dx / distance) * force;
            particle.vy += (dy / distance) * force;
          }

          particle.vx *= 0.999;
          particle.vy *= 0.999;
          particle.x += particle.vx * delta;
          particle.y += particle.vy * delta;

          if (particle.x < 0 || particle.x > width) {
            particle.vx *= -1;
            particle.x = Math.max(0, Math.min(width, particle.x));
          }
          if (particle.y < 0 || particle.y > height) {
            particle.vy *= -1;
            particle.y = Math.max(0, Math.min(height, particle.y));
          }
        });
      }

      const maxDistance = 170;
      context.lineWidth = 0.75;
      for (let index = 0; index < particles.length; index += 1) {
        const particle = particles[index];
        if (!particle) continue;

        for (
          let otherIndex = index + 1;
          otherIndex < particles.length;
          otherIndex += 1
        ) {
          const other = particles[otherIndex];
          if (!other) continue;

          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.hypot(dx, dy);
          if (distance >= maxDistance) continue;

          context.strokeStyle = `rgb(${networkColor} / ${
            (1 - distance / maxDistance) * 0.22
          })`;
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(other.x, other.y);
          context.stroke();
        }
      }

      particles.forEach((particle) => {
        context.beginPath();
        context.fillStyle = `rgb(${networkColor} / 0.14)`;
        context.arc(particle.x, particle.y, 5, 0, Math.PI * 2);
        context.fill();

        context.beginPath();
        context.fillStyle = `rgb(${networkColor} / 0.78)`;
        context.arc(particle.x, particle.y, 1.8, 0, Math.PI * 2);
        context.fill();
      });
    };

    const shouldAnimate = () =>
      isInView && isPageVisible && !motionPreference.matches;

    const animate = (time: number) => {
      frameId = 0;
      if (!shouldAnimate()) return;

      if (time - lastFrameTime >= 1000 / 30) {
        const delta = lastFrameTime
          ? Math.min((time - lastFrameTime) / (1000 / 60), 2)
          : 1;
        drawNetwork(true, delta);
        lastFrameTime = time;
      }

      frameId = window.requestAnimationFrame(animate);
    };

    const syncAnimation = () => {
      if (!shouldAnimate()) {
        if (frameId) window.cancelAnimationFrame(frameId);
        frameId = 0;
        lastFrameTime = 0;
        if (motionPreference.matches) drawNetwork(false, 0);
        return;
      }

      if (!frameId) frameId = window.requestAnimationFrame(animate);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!supportsFinePointer.matches || event.pointerType !== "mouse") return;
      pointer.x = event.clientX + window.scrollX - pageLeft;
      pointer.y = event.clientY + window.scrollY - pageTop;
    };

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
      syncAnimation();
    };

    const handleMotionPreferenceChange = () => {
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
      networkColor =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--neural-rgb")
          .trim() || networkColor;
      if (motionPreference.matches) drawNetwork(false, 0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    if (supportsFinePointer.matches) {
      window.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });
    }
    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionPreference.addEventListener("change", handleMotionPreferenceChange);
    resizeCanvas();

    return () => {
      observer?.disconnect();
      resizeObserver?.disconnect();
      themeObserver.disconnect();
      if (!resizeObserver) window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", handlePointerMove);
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
      className="hero-neural-network pointer-events-none absolute inset-0 z-[1] h-full w-full"
    />
  );
}
