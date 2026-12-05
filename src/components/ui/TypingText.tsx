"use client";

import { useEffect, useRef, useState } from "react";

const phrases = ["AI/ML Student", "Python Developer", "Problem Solver"];

export function TypingText() {
  const [text, setText] = useState("");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const textRef = useRef("");

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const updatePreference = () =>
      setPrefersReducedMotion(motionPreference.matches);

    updatePreference();
    motionPreference.addEventListener("change", updatePreference);

    return () =>
      motionPreference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      textRef.current = phrases[0];
      setText(phrases[0]);
      return;
    }

    let phraseIndex = 0;
    let isDeleting = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    const typeNextCharacter = () => {
      const phrase = phrases[phraseIndex];
      const currentText = textRef.current;

      if (!isDeleting) {
        const nextText = phrase.slice(0, currentText.length + 1);
        textRef.current = nextText;
        setText(nextText);

        if (nextText === phrase) {
          isDeleting = true;
          timeoutId = setTimeout(typeNextCharacter, 1400);
        } else {
          timeoutId = setTimeout(typeNextCharacter, 75);
        }
        return;
      }

      const nextText = currentText.slice(0, -1);
      textRef.current = nextText;
      setText(nextText);

      if (!nextText) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        timeoutId = setTimeout(typeNextCharacter, 350);
      } else {
        timeoutId = setTimeout(typeNextCharacter, 42);
      }
    };

    timeoutId = setTimeout(typeNextCharacter, 450);
    return () => clearTimeout(timeoutId);
  }, [prefersReducedMotion]);

  return (
    <p
      aria-label={phrases.join(", ")}
      className="mt-2 min-h-8 text-lg font-semibold text-muted sm:min-h-9 sm:text-xl"
    >
      <span aria-hidden="true" className="inline-block min-w-[18ch]">
        <span>{text}</span>
        <span className="typing-cursor ml-0.5 inline-block h-5 w-px translate-y-0.5 bg-ink sm:h-6" />
      </span>
    </p>
  );
}
