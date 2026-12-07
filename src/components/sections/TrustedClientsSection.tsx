import Image from "next/image";
import Link from "next/link";
import { trustedClients } from "@/content/data";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

export function TrustedClientsSection() {
  return (
    <section
      id="trusted-clients"
      aria-labelledby="trusted-clients-heading"
      className="section-padding border-y border-[var(--color-border)]"
      style={{
        background:
          "linear-gradient(180deg, var(--color-surface) 0%, var(--color-background) 100%)",
      }}
    >
      <div className="container-main">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-eyebrow mb-3">Trusted Clients</p>
              <h2 className="text-h2" id="trusted-clients-heading">
                Businesses building with us
              </h2>
              <p
                className="text-body-lg mt-3 max-w-2xl"
                style={{ color: "var(--color-text-secondary)" }}
              >
                From industrial manufacturing and heavy engineering to luxury
                retail and interactive brands — real companies shipping real
                digital products with Navaroha.
              </p>
            </div>
            <Link
              href="/work"
              className="btn btn-secondary btn-sm self-start md:self-auto"
            >
              View Case Studies
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustedClients.map((client, index) => (
            <RevealOnScroll key={client.slug} delay={index * 80}>
              <article
                className="card h-full flex flex-col justify-between group"
                style={{ padding: "1.5rem" }}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3.5">
                      {client.logo ? (
                        <div className="relative w-14 h-14 shrink-0 rounded-full overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-sm)]">
                          <Image
                            src={client.logo}
                            alt={`${client.name} logo`}
                            width={56}
                            height={56}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div
                          aria-hidden="true"
                          className="w-14 h-14 shrink-0 rounded-full flex items-center justify-center font-heading font-bold text-base tracking-tight border border-[var(--color-border)]"
                          style={{
                            background: "var(--gradient-brand-subtle)",
                            color: "var(--color-primary)",
                          }}
                        >
                          {client.monogram}
                        </div>
                      )}
                      <div>
                        <h3
                          className="font-heading font-semibold text-base leading-snug"
                          style={{ color: "var(--color-text)" }}
                        >
                          {client.name}
                        </h3>
                        <p
                          className="text-xs font-medium mt-0.5"
                          style={{ color: "var(--color-primary)" }}
                        >
                          {client.sector}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p
                    className="text-sm leading-relaxed mb-5"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    {client.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--color-border)] flex items-center justify-between gap-2">
                  <a
                    href={client.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors hover:underline"
                    style={{ color: "var(--color-primary)" }}
                    aria-label={`Visit ${client.name} website (opens in a new tab)`}
                  >
                    <span>Visit Website</span>
                    <svg
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </a>
                  {client.featured && (
                    <span
                      className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border"
                      style={{
                        color: "var(--color-primary)",
                        background: "var(--gradient-brand-subtle)",
                        borderColor: "var(--color-border)",
                      }}
                    >
                      New Client
                    </span>
                  )}
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
