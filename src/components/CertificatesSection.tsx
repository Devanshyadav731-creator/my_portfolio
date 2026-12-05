import Image from "next/image";
import { Award, CalendarDays, ExternalLink, ShieldCheck } from "lucide-react";
import { portfolioData, type CertificateItem } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { Magnetic } from "@/components/ui/Magnetic";

function CertificatePreview({ certificate }: { certificate: CertificateItem }) {
  if (certificate.previewType === "image") {
    return (
      <Image
        src={certificate.previewUrl}
        alt={`${certificate.title} certificate`}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-contain p-2"
      />
    );
  }

  if (certificate.previewType === "pdf") {
    return (
      <iframe
        src={`${certificate.previewUrl}#toolbar=0&navpanes=0`}
        title={`${certificate.title} preview`}
        className="h-full w-full border-0 bg-white"
      />
    );
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 bg-surface px-6 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-card text-ink shadow-glow">
        <ShieldCheck className="h-7 w-7" aria-hidden="true" />
      </span>
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-muted">
          HackerRank verification
        </p>
        <p className="mt-1 text-lg font-semibold text-ink">
          Python (Basic)
        </p>
        <p className="mt-1 text-xs text-muted">
          Open the official verification page to view this certificate.
        </p>
      </div>
    </div>
  );
}

export function CertificatesSection() {
  return (
    <section id="certificates" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certificates & Achievements"
          title="Learning milestones and verified credentials."
          subtitle="Certificates and achievements earned through programming, professional development, and participation."
        />

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {portfolioData.certificates.map((certificate, index) => (
            <Reveal
              key={certificate.id}
              delayMs={index * 70}
              className="h-full"
            >
              <Card
                accent={index % 2 === 0 ? "primary" : "secondary"}
                className="group flex h-full flex-col overflow-hidden p-4 transition-all hover:-translate-y-1 hover:shadow-glow-strong sm:p-5"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-surface">
                  <CertificatePreview certificate={certificate} />
                </div>

                <div className="flex flex-1 flex-col pt-5">
                  <h3 className="text-base font-bold leading-snug text-ink sm:text-lg">
                    {certificate.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-muted">
                    {certificate.organization}
                  </p>
                  {certificate.date ? (
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted">
                      <CalendarDays
                        className="h-3.5 w-3.5 text-ink"
                        aria-hidden="true"
                      />
                      {certificate.date}
                    </p>
                  ) : null}

                  <Magnetic className="mt-auto">
                    <a
                      href={certificate.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-on-ink transition-colors hover:bg-ink/90"
                    >
                      <Award className="h-4 w-4" aria-hidden="true" />
                      View Certificate
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </Magnetic>
                  {certificate.verificationUrl ? (
                    <a
                      href={certificate.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center justify-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-ink"
                    >
                      Verify Certificate
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
