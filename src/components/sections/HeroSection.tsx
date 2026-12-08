"use client";

import {
  useState,
  useRef,
  useSyncExternalStore,
  type MouseEvent,
} from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { HeroBackground } from "@/components/sections/HeroBackground";

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

type StudioTabId = "web" | "mobile" | "ai";

interface StudioTab {
  id: StudioTabId;
  label: string;
  badge: string;
  headline: string;
  description: string;
  stack: string[];
}

const STUDIO_TABS: StudioTab[] = [
  {
    id: "web",
    label: "Web & SaaS",
    badge: "Next.js · Edge",
    headline: "High-Speed Digital Flagships",
    description:
      "Server-rendered architectures, headless CMS, and scalable multi-tenant SaaS built for conversion and search.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Technical SEO"],
  },
  {
    id: "mobile",
    label: "Mobile Apps",
    badge: "iOS · Android",
    headline: "Fluid 60fps Native Experiences",
    description:
      "Cross-platform and native mobile applications with offline persistence, biometrics, and seamless store delivery.",
    stack: ["React Native", "Flutter", "SwiftUI", "Kotlin"],
  },
  {
    id: "ai",
    label: "AI & Automation",
    badge: "Agents · Workflows",
    headline: "Intelligent Operational Pipelines",
    description:
      "Context-aware AI concierges, document intelligence, and automated business workflows integrated into your stack.",
    stack: ["LangGraph", "Gemini / Claude", "REST APIs", "Python"],
  },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState<StudioTabId>("web");
  const [pointer, setPointer] = useState({ x: 0, y: 0, active: false });
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [pulseTrigger, setPulseTrigger] = useState<{
    x: number;
    y: number;
    id: number;
  } | null>(null);

  const prefersReduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setPointer({ x, y, active: true });

    if (!prefersReduced) {
      const nx = (x / rect.width - 0.5) * 2;
      const ny = (y / rect.height - 0.5) * 2;
      setTilt({
        rotateX: Number((-ny * 5).toFixed(2)),
        rotateY: Number((nx * 6).toFixed(2)),
      });
    }
  };

  const handleMouseLeave = () => {
    setPointer((prev) => ({ ...prev, active: false }));
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const handleBackgroundClick = (e: MouseEvent<HTMLElement>) => {
    if (!sectionRef.current || prefersReduced) return;
    const target = e.target as HTMLElement;
    if (target.closest("a, button")) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setPulseTrigger({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      id: Date.now(),
    });
  };

  const currentTab =
    STUDIO_TABS.find((t) => t.id === activeTab) ?? STUDIO_TABS[0];

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleBackgroundClick}
      className="section-dark relative flex items-center overflow-hidden pt-28 pb-20 lg:pt-32 lg:pb-24"
      style={{
        minHeight: "100vh",
        backgroundColor: "var(--color-midnight)",
      }}
    >
      {/* Ambient brand gradient on dark Midnight */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(59, 130, 246, 0.22), transparent 60%), radial-gradient(ellipse 60% 40% at 85% 25%, rgba(139, 92, 246, 0.16), transparent 55%), radial-gradient(ellipse 50% 35% at 15% 35%, rgba(6, 182, 212, 0.16), transparent 55%)",
        }}
      />

      {/* Subtle architectural cyber grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.08) 1px, transparent 1px)`,
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 45%, black, transparent)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 50% 45%, black, transparent)",
        }}
      />

      {/* Interactive pointer spotlight */}
      {pointer.active && !prefersReduced && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(400px circle at ${pointer.x}px ${pointer.y}px, rgba(6, 182, 212, 0.14), rgba(59, 130, 246, 0.08) 45%, transparent 75%)`,
          }}
        />
      )}

      {/* Interactive connected-systems canvas */}
      <HeroBackground pointer={pointer} pulseTrigger={pulseTrigger} />

      <div className="container-main relative w-full" style={{ zIndex: 1 }}>
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
          {/* Left: Brand Messaging & CTAs */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <RevealOnScroll delay={0}>
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/90 shadow-[var(--shadow-sm)] mb-6">
                <Image
                  src="/brand/navaroha-icon-dark.png"
                  alt="Navaroha"
                  width={22}
                  height={22}
                  className="w-5 h-5 rounded-md object-contain"
                />
                <span className="text-xs font-semibold tracking-wider uppercase text-[var(--color-highlight)]">
                  {siteConfig.positioning}
                </span>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={100}>
              <h1 className="text-hero mb-6">
                Ideas into <span className="text-gradient">impact</span>
              </h1>
            </RevealOnScroll>

            <RevealOnScroll delay={200}>
              <p
                className="text-body-lg max-w-xl mx-auto lg:mx-0 mb-8"
                style={{ color: "var(--color-text-secondary)" }}
              >
                We build digital experiences that help businesses grow.
                Websites, web &amp; mobile applications, and AI automation —
                crafted with care, built for results.
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={300}>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link href="/contact" className="btn btn-gradient btn-lg">
                  Start a Project
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/work"
                  className="btn btn-secondary btn-lg bg-[#141929]/80 border-[#334155] text-[#F1F5F9] hover:border-[var(--color-highlight)] hover:text-white"
                >
                  See Our Work
                </Link>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={420}>
              <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2">
                <p
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "0.8125rem",
                    fontWeight: 500,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "var(--color-muted)",
                  }}
                >
                  {siteConfig.tagline}
                </p>
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-block w-1 h-1 rounded-full bg-[var(--color-border-hover)]"
                />
                <span className="text-xs text-[var(--color-text-secondary)]">
                  Move cursor or click canvas to interact
                </span>
              </div>
            </RevealOnScroll>
          </div>

          {/* Right: Interactive Digital Studio Graphic */}
          <div className="lg:col-span-6">
            <RevealOnScroll delay={180} direction="left">
              <div
                className="relative mx-auto max-w-xl"
                style={{
                  transform: prefersReduced
                    ? "none"
                    : `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                  transition: "transform 180ms cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              >
                {/* Decorative SVG Orbital Rings */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 400"
                  className="absolute -inset-8 w-[calc(100%+4rem)] h-[calc(100%+4rem)] pointer-events-none opacity-45"
                >
                  <defs>
                    <linearGradient
                      id="hero-orbit-grad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.4" />
                      <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.4" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="200"
                    cy="200"
                    r="175"
                    fill="none"
                    stroke="url(#hero-orbit-grad)"
                    strokeWidth="1"
                    strokeDasharray="6 8"
                  />
                  <circle
                    cx="200"
                    cy="200"
                    r="138"
                    fill="none"
                    stroke="url(#hero-orbit-grad)"
                    strokeWidth="1"
                  />
                </svg>

                {/* Main Interactive Studio Card */}
                <div className="card card-dark p-0 relative rounded-[var(--radius-2xl)] shadow-[var(--shadow-xl)] overflow-hidden">
                  {/* Top Window Chrome + Interactive Pillar Tabs */}
                  <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[var(--color-border)] bg-[var(--color-background)]/80">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-error)]/70" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-warning)]/70" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-success)]/70" />
                    </div>

                    <div
                      role="tablist"
                      aria-label="Navaroha capability preview"
                      className="flex items-center gap-1 rounded-[var(--radius-lg)] bg-[var(--color-surface)] p-1 border border-[var(--color-border)]"
                    >
                      {STUDIO_TABS.map((tab) => {
                        const isSelected = tab.id === activeTab;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-3 py-1.5 rounded-[var(--radius-md)] text-xs font-semibold transition-all cursor-pointer ${
                              isSelected
                                ? "text-white shadow-[var(--shadow-sm)]"
                                : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
                            }`}
                            style={
                              isSelected
                                ? { background: "var(--gradient-brand)" }
                                : undefined
                            }
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Interactive Visual Canvas Area */}
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border border-[var(--color-border)]"
                        style={{
                          background: "var(--gradient-brand-subtle)",
                          color: "var(--color-primary)",
                        }}
                      >
                        {currentTab.badge}
                      </span>
                      <span className="text-xs font-mono text-[var(--color-muted)]">
                        navaroha.studio
                      </span>
                    </div>

                    <h2
                      className="font-heading text-lg sm:text-xl font-bold mb-1.5"
                      style={{ color: "var(--color-text)" }}
                    >
                      {currentTab.headline}
                    </h2>
                    <p
                      className="text-sm leading-relaxed mb-5"
                      style={{ color: "var(--color-text-secondary)" }}
                    >
                      {currentTab.description}
                    </p>

                    {/* Dynamic Graphical Blueprint per Tab */}
                    <div
                      className="rounded-[var(--radius-xl)] border border-[var(--color-border)] p-4 mb-5"
                      style={{ background: "var(--color-midnight)" }}
                    >
                      {activeTab === "web" && (
                        <div className="space-y-3" aria-hidden="true">
                          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                            <span>SSR / Edge Architecture</span>
                            <span className="text-emerald-400">● Live</span>
                          </div>
                          <div className="grid grid-cols-3 gap-2.5">
                            <div className="rounded-lg bg-white/5 border border-white/10 p-2.5">
                              <div className="h-2 w-10 rounded bg-cyan-400/70 mb-2" />
                              <div className="h-5 w-14 rounded bg-white/15" />
                            </div>
                            <div className="rounded-lg bg-white/5 border border-white/10 p-2.5">
                              <div className="h-2 w-12 rounded bg-blue-400/70 mb-2" />
                              <div className="h-5 w-12 rounded bg-white/15" />
                            </div>
                            <div className="rounded-lg bg-white/5 border border-white/10 p-2.5">
                              <div className="h-2 w-9 rounded bg-violet-400/70 mb-2" />
                              <div className="h-5 w-14 rounded bg-white/15" />
                            </div>
                          </div>
                          <div className="rounded-lg bg-white/5 border border-white/10 p-3 flex items-center justify-between gap-3">
                            <div className="space-y-1.5 flex-1">
                              <div className="h-2 w-3/4 rounded bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500" />
                              <div className="h-2 w-1/2 rounded bg-white/15" />
                            </div>
                            <div className="px-2.5 py-1 rounded-md bg-blue-500/20 border border-blue-400/30 text-[11px] font-mono text-blue-300">
                              API + UI
                            </div>
                          </div>
                        </div>
                      )}

                      {activeTab === "mobile" && (
                        <div
                          className="flex items-center justify-center gap-4 py-1"
                          aria-hidden="true"
                        >
                          <div className="w-28 rounded-2xl border border-white/15 bg-white/5 p-2.5 space-y-2">
                            <div className="mx-auto w-8 h-1 rounded-full bg-white/20" />
                            <div className="h-10 rounded-lg bg-gradient-to-br from-cyan-500/30 to-blue-500/30 border border-cyan-400/30" />
                            <div className="space-y-1.5">
                              <div className="h-2 w-full rounded bg-white/15" />
                              <div className="h-2 w-2/3 rounded bg-white/10" />
                            </div>
                          </div>
                          <div className="flex-1 space-y-2.5">
                            <div className="rounded-lg bg-white/5 border border-white/10 p-2.5 flex items-center justify-between">
                              <span className="text-[11px] font-mono text-cyan-300">
                                Offline Sync
                              </span>
                              <span className="w-2 h-2 rounded-full bg-emerald-400" />
                            </div>
                            <div className="rounded-lg bg-white/5 border border-white/10 p-2.5 flex items-center justify-between">
                              <span className="text-[11px] font-mono text-violet-300">
                                iOS + Android
                              </span>
                              <span className="text-[11px] font-mono text-slate-400">
                                60fps
                              </span>
                            </div>
                          </div>
                        </div>
                      )}

                      {activeTab === "ai" && (
                        <div className="py-1" aria-hidden="true">
                          <svg
                            viewBox="0 0 360 110"
                            className="w-full h-auto"
                            role="presentation"
                          >
                            <defs>
                              <linearGradient
                                id="ai-flow-line"
                                x1="0%"
                                y1="0%"
                                x2="100%"
                                y2="0%"
                              >
                                <stop offset="0%" stopColor="#06B6D4" />
                                <stop offset="50%" stopColor="#3B82F6" />
                                <stop offset="100%" stopColor="#8B5CF6" />
                              </linearGradient>
                            </defs>
                            <path
                              d="M 75 55 L 145 55 M 215 55 L 285 55"
                              stroke="url(#ai-flow-line)"
                              strokeWidth="2.5"
                              strokeDasharray="5 4"
                            />
                            <rect
                              x="10"
                              y="30"
                              width="72"
                              height="50"
                              rx="10"
                              fill="rgba(6, 182, 212, 0.14)"
                              stroke="rgba(6, 182, 212, 0.5)"
                            />
                            <text
                              x="46"
                              y="59"
                              textAnchor="middle"
                              fill="#E2E8F0"
                              fontSize="11"
                              fontFamily="monospace"
                            >
                              Trigger
                            </text>

                            <rect
                              x="138"
                              y="24"
                              width="84"
                              height="62"
                              rx="12"
                              fill="rgba(59, 130, 246, 0.18)"
                              stroke="rgba(59, 130, 246, 0.65)"
                            />
                            <text
                              x="180"
                              y="52"
                              textAnchor="middle"
                              fill="#FFFFFF"
                              fontSize="11"
                              fontWeight="bold"
                              fontFamily="monospace"
                            >
                              AI Engine
                            </text>
                            <text
                              x="180"
                              y="68"
                              textAnchor="middle"
                              fill="#93C5FD"
                              fontSize="9"
                              fontFamily="monospace"
                            >
                              RAG · Agents
                            </text>

                            <rect
                              x="278"
                              y="30"
                              width="72"
                              height="50"
                              rx="10"
                              fill="rgba(139, 92, 246, 0.14)"
                              stroke="rgba(139, 92, 246, 0.5)"
                            />
                            <text
                              x="314"
                              y="59"
                              textAnchor="middle"
                              fill="#E2E8F0"
                              fontSize="11"
                              fontFamily="monospace"
                            >
                              Action
                            </text>
                          </svg>
                        </div>
                      )}
                    </div>

                    {/* Stack Chips */}
                    <div className="flex flex-wrap gap-2">
                      {currentTab.stack.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-medium px-3 py-1 rounded-full border border-[var(--color-border)] bg-[var(--color-background)]"
                          style={{ color: "var(--color-text-secondary)" }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
        style={{
          background: "linear-gradient(transparent, rgba(11, 15, 26, 0.9))",
        }}
      />
    </section>
  );
}
