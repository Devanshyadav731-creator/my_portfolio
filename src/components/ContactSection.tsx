"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
  ArrowUpRight,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";

export function ContactSection() {
  const { contact, socials } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setSubmittedNotice(true);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={contact.eyebrow}
          title={contact.title}
          subtitle={contact.description}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left column: Social links & quick email copy */}
          <Reveal className="space-y-4 lg:col-span-5">
            <Card accent="primary" className="p-6">
              <h3 className="text-base font-semibold text-ink">
                Direct Channels
              </h3>
              <p className="mt-1 text-sm text-muted">
                Connect via GitHub, LinkedIn, or email.
              </p>

              <div className="mt-5 space-y-3">
                {socials.map((social) => {
                  const Icon =
                    social.platform === "github"
                      ? Github
                      : social.platform === "linkedin"
                        ? Linkedin
                        : Mail;

                  return (
                    <a
                      key={social.platform}
                      href={social.href}
                      target={social.platform === "email" ? undefined : "_blank"}
                      rel={
                        social.platform === "email"
                          ? undefined
                          : "noopener noreferrer"
                      }
                      className="group flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3 transition-all hover:border-white/45 hover:bg-white/[0.04]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-canvas text-ink group-hover:border-white/40">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-sm font-medium text-ink">
                            {social.label}
                          </p>
                          <p className="font-mono text-xs text-muted">
                            {social.handle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>

              <div className="mt-5 border-t border-line pt-5">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-surface px-3.5 py-2.5">
                  <span className="truncate font-mono text-xs text-ink">
                    {contact.email}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-ink bg-transparent px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:bg-white/10"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                {contact.isEmailPlaceholder ? (
                  <p className="mt-2 font-mono text-[11px] text-muted">
                    Placeholder links &amp; email &middot; Update in src/data/portfolio.ts
                  </p>
                ) : null}
              </div>
            </Card>
          </Reveal>

          {/* Right column: Mailto message composer */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <Card accent="secondary" className="p-6 sm:p-7">
              <h3 className="text-base font-semibold text-ink">
                Send a Message
              </h3>
              <p className="mt-1 text-sm text-muted">
                Draft your note below to open it directly in your default email
                client.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-ink"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-neutral-500 focus:border-ink focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium text-ink"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="jane@example.com"
                      className="w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-neutral-500 focus:border-ink focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-ink"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about an opportunity, project, or collaboration..."
                    className="w-full resize-y rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-neutral-500 focus:border-ink focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-ink px-6 py-2.5 text-sm font-semibold text-black shadow-glow transition-all hover:bg-neutral-200"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Open in Email App
                  </button>

                  {submittedNotice ? (
                    <span className="text-xs text-ink">
                      Email draft prepared in your mail client.
                    </span>
                  ) : null}
                </div>
              </form>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
