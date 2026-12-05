import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";
import { InteractiveEffects } from "@/components/ui/InteractiveEffects";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: portfolioData.seo.title,
  description: portfolioData.seo.description,
  keywords: [
    "Devansh Yadav",
    "AI ML Engineer",
    "Machine Learning Portfolio",
    "Python Developer",
    "B.Tech CSE AI ML",
    "Bansal Institute of Science and Technology Bhopal",
    "ResolveIQ",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <Script id="theme-preference" strategy="beforeInteractive">
          {`try {
            if (window.localStorage.getItem("portfolio-theme") === "light") {
              document.documentElement.classList.remove("dark");
            }
          } catch (error) {
            console.warn("Unable to read the saved portfolio theme.", error);
          }`}
        </Script>
      </head>
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        <InteractiveEffects />
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-on-ink focus:outline-none"
        >
          Skip to content
        </a>
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
