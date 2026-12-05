"use client";

import { useEffect, useState } from "react";
import { Menu, X, Terminal, ArrowUpRight, Moon, Sun } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Magnetic } from "@/components/ui/Magnetic";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleTheme = () => {
    const root = document.documentElement;
    const isDark = root.classList.toggle("dark");
    try {
      window.localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    } catch (error) {
      console.warn("Unable to save the portfolio theme preference.", error);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      const scrollMarker = window.scrollY + 140;
      let current = portfolioData.navItems[0].id;

      for (const item of portfolioData.navItems) {
        const section = document.getElementById(item.id);
        if (section && section.offsetTop <= scrollMarker) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "border-b border-line bg-canvas/90 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          className="group flex shrink-0 items-center gap-2.5 text-ink focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-card text-ink transition-transform duration-300 group-hover:scale-105 group-hover:border-ink/40">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold tracking-tight sm:text-base">
            {portfolioData.profile.name}
            <span className="text-accentBlue">.</span>
          </span>
        </a>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-0.5 lg:flex">
          {portfolioData.navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors xl:px-3 xl:text-sm ${
                    isActive
                      ? "bg-ink/10 text-ink"
                      : "text-muted hover:bg-surface hover:text-ink"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-2 lg:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            title="Toggle color theme"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink transition-colors hover:border-ink/40"
          >
            <Sun className="theme-icon-light h-4 w-4" aria-hidden="true" />
            <Moon className="theme-icon-dark h-4 w-4" aria-hidden="true" />
          </button>

          <div className="hidden lg:flex">
            <Magnetic>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-4 py-2 text-xs font-semibold text-on-ink transition-all duration-200 hover:bg-ink/90"
              >
                Get in Touch
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </Magnetic>
          </div>

          {/* Mobile & tablet menu toggle */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink transition-colors hover:border-ink/50 lg:hidden"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile & tablet navigation panel */}
      {isMenuOpen ? (
        <div
          id="mobile-nav"
          className="border-b border-line bg-surface/95 px-4 pb-5 pt-2 backdrop-blur-xl lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {portfolioData.navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-ink/10 text-ink"
                        : "text-muted hover:bg-card hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <Magnetic className="mt-3 flex w-full">
            <a
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-on-ink transition-colors hover:bg-ink/90"
            >
              Get in Touch
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Magnetic>
        </div>
      ) : null}
    </header>
  );
}
