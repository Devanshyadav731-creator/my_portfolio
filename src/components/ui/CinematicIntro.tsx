"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type AnimationEvent,
} from "react";
import { ArrowRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const SESSION_KEY = "portfolio-cinematic-intro-played";
const ambientParticles = Array.from({ length: 12 }, (_, index) => index);
const energyParticles = Array.from({ length: 6 }, (_, index) => index);

export function CinematicIntro() {
  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const skipButtonRef = useRef<HTMLButtonElement>(null);
  const finishIntro = useCallback(() => setIsVisible(false), []);

  useEffect(() => {
    const root = document.documentElement;
    const bootstrapped = root.dataset.cinematicIntroPending === "true";
    let hasPlayed = false;

    if (!bootstrapped) {
      try {
        hasPlayed = window.sessionStorage.getItem(SESSION_KEY) === "played";
      } catch (error) {
        console.warn("Unable to read the cinematic intro session state.", error);
      }
    }

    if (hasPlayed) return;

    if (!bootstrapped) {
      try {
        window.sessionStorage.setItem(SESSION_KEY, "played");
      } catch (error) {
        console.warn("Unable to save the cinematic intro session state.", error);
      }
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.removeAttribute("data-cinematic-intro-pending");
      return;
    }

    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const root = document.documentElement;
    const pageContent = document.getElementById("portfolio-content");
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    const previousInert = pageContent?.inert ?? false;
    const previousAriaHidden = pageContent?.getAttribute("aria-hidden") ?? null;
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    if (pageContent) {
      pageContent.inert = true;
      pageContent.setAttribute("aria-hidden", "true");
    }
    root.removeAttribute("data-cinematic-intro-pending");

    const handleVisibilityChange = () => {
      setIsPaused(document.visibilityState === "hidden");
    };
    const handleMotionPreferenceChange = () => {
      if (motionPreference.matches) finishIntro();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionPreference.addEventListener("change", handleMotionPreferenceChange);
    setIsPaused(document.visibilityState === "hidden");
    skipButtonRef.current?.focus({ preventScroll: true });

    return () => {
      root.style.overflow = previousRootOverflow;
      document.body.style.overflow = previousBodyOverflow;

      if (pageContent) {
        pageContent.inert = previousInert;
        if (previousAriaHidden === null) {
          pageContent.removeAttribute("aria-hidden");
        } else {
          pageContent.setAttribute("aria-hidden", previousAriaHidden);
        }
      }

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
      motionPreference.removeEventListener(
        "change",
        handleMotionPreferenceChange
      );
    };
  }, [finishIntro, isVisible]);

  const handleAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (
      event.target === event.currentTarget &&
      event.animationName === "cinematic-intro-fade"
    ) {
      finishIntro();
    }
  };

  if (!isVisible) return null;

  return (
    <div
      className={`cinematic-intro${isPaused ? " is-paused" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={`Welcome to ${portfolioData.profile.name}'s portfolio`}
      onAnimationEnd={handleAnimationEnd}
    >
      <div className="cinematic-intro__field" aria-hidden="true">
        <span className="cinematic-intro__ambient" />
        {ambientParticles.map((particle) => (
          <span
            key={particle}
            className="cinematic-intro__particle"
            data-particle={particle}
            style={{
              left: `${7 + particle * 7.3}%`,
              top: `${12 + particle * 6.1}%`,
              animationDelay: `${particle * -0.37}s`,
            }}
          />
        ))}
      </div>

      <button
        ref={skipButtonRef}
        type="button"
        className="cinematic-intro__skip"
        onClick={finishIntro}
      >
        <span>Skip intro</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>

      <div className="cinematic-portal" aria-hidden="true">
        <span className="cinematic-portal__aura" />
        <span className="cinematic-portal__ring cinematic-portal__ring--outer">
          <span className="cinematic-portal__orbit-light" />
        </span>
        <span className="cinematic-portal__ring cinematic-portal__ring--middle" />
        <span className="cinematic-portal__ring cinematic-portal__ring--inner" />
        <span className="cinematic-portal__core" />
        {energyParticles.map((particle) => (
          <span
            key={particle}
            className="cinematic-portal__particle"
            data-particle={particle}
            style={{ animationDelay: `${particle * -0.76}s` }}
          />
        ))}
        <span className="cinematic-portal__identity">
          {portfolioData.profile.name}
        </span>
      </div>
    </div>
  );
}
