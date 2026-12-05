import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Building2,
  Layers,
  ShieldCheck,
  Phone,
  Mail,
  Box,
  ExternalLink,
} from "lucide-react";
import {
  SANJEEV_PROFILE,
  TECHNICAL_AREAS,
  ARCHITECTURAL_SKILLS,
  EXPERIENCE_TIMELINE,
  STANDARDS_MATRIX,
} from "@/data/sanjeev";
import { SteelFrameViewer3D } from "@/components/SteelFrameViewer3D";
import { FeaturedProjectsSection } from "@/components/FeaturedProjectsSection";
import { LinkedInIcon } from "@/components/LinkedInIcon";

export default function HomePage() {
  return (
    <div className="pb-20">
      {/* HERO SECTION */}
      <section className="relative border-b" style={{ borderColor: "var(--border-subtle)" }}>
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Identity & Value Proposition */}
            <div className="lg:col-span-6">
              <div
                className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono-tech text-xs"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--accent-cyan-soft)",
                  color: "var(--accent-cyan)",
                }}
              >
                <Compass className="h-3.5 w-3.5" />
                <span>CIVIL ENGINEERING // TEKLA STRUCTURES SPECIALIST</span>
              </div>

              <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center">
                <div
                  className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 shadow-lg sm:h-24 sm:w-24"
                  style={{ borderColor: "var(--accent-cyan)" }}
                >
                  <Image
                    src={SANJEEV_PROFILE.avatar}
                    alt={`${SANJEEV_PROFILE.name} portrait`}
                    width={192}
                    height={192}
                    priority
                    className="h-full w-full scale-[1.06] object-cover"
                  />
                </div>
                <div>
                  <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
                    {SANJEEV_PROFILE.name}
                    <span
                      className="mt-1.5 block text-xl font-semibold sm:text-2xl"
                      style={{ color: "var(--accent-cyan)" }}
                    >
                      Tekla Modeler &amp; Architectural 3D Designer
                    </span>
                  </h1>
                  <a
                    href={SANJEEV_PROFILE.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 font-mono-tech text-xs hover:underline"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <LinkedInIcon className="h-3.5 w-3.5 text-sky-400" />
                    <span>{SANJEEV_PROFILE.contact.linkedinLabel}</span>
                    <ExternalLink className="h-3 w-3" style={{ color: "var(--text-muted)" }} />
                  </a>
                </div>
              </div>

              <p
                className="mt-5 max-w-2xl text-base sm:text-lg"
                style={{ color: "var(--text-secondary)" }}
              >
                {SANJEEV_PROFILE.intro} {SANJEEV_PROFILE.passion}
              </p>

              {/* Domain Tags */}
              <div className="mt-6 flex flex-wrap gap-2">
                {SANJEEV_PROFILE.headlineTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border px-2.5 py-1 font-mono-tech text-[11px]"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-secondary)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Primary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: "var(--accent-cyan)",
                    color: "#06111a",
                  }}
                >
                  <span>Explore Steel Projects</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/standards"
                  className="inline-flex items-center gap-2 rounded-md border px-5 py-3 text-sm font-semibold transition-colors hover:opacity-90"
                  style={{
                    borderColor: "var(--border-strong)",
                    backgroundColor: "var(--bg-secondary)",
                    color: "var(--text-primary)",
                  }}
                >
                  <span>Standards &amp; Connections</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 px-3 py-3 font-mono-tech text-xs font-semibold hover:underline"
                  style={{ color: "var(--accent-amber)" }}
                >
                  <span>Request Detailing Inquiry →</span>
                </Link>
              </div>
            </div>

            {/* Right Interactive 3D Tekla Viewport */}
            <div className="lg:col-span-6">
              <SteelFrameViewer3D />
            </div>
          </div>

          {/* Engineering Telemetry Metrics Bar */}
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              {
                value: `${SANJEEV_PROFILE.totalExperienceYears} Years`,
                label: "Total Detailing Experience",
                sub: "Constructible 3D BIM & CAD",
              },
              {
                value: "AISC / AUS / NZS",
                label: "International Standards",
                sub: "AISC 360 • AS 4100 • NZS 3404",
              },
              {
                value: "4 Firms",
                label: "Proven Industry Tenure",
                sub: "USD • Seven Continent • Structures Online • Axtella",
              },
              {
                value: "Steel & Arch 3D",
                label: "Dual Modeling Scope",
                sub: "Tekla Shop Drawings & 2D/3D Homes",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="eng-card rounded-lg p-4"
              >
                <div
                  className="font-display text-xl font-bold sm:text-2xl"
                  style={{ color: "var(--accent-cyan)" }}
                >
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-semibold sm:text-sm">
                  {stat.label}
                </div>
                <div
                  className="mt-1 font-mono-tech text-[10px]"
                  style={{ color: "var(--text-muted)" }}
                >
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE TECHNICAL CAPABILITIES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div
              className="font-mono-tech text-xs uppercase tracking-widest"
              style={{ color: "var(--accent-cyan)" }}
            >
              01 // Technical Areas of Interest
            </div>
            <h2 className="font-display mt-2 text-2xl font-bold sm:text-3xl">
              End-to-End Structural Steel Detailing Disciplines
            </h2>
          </div>
          <Link
            href="/standards"
            className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold hover:underline"
            style={{ color: "var(--accent-cyan)" }}
          >
            <span>Open Standards &amp; Connection Lab</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TECHNICAL_AREAS.map((area) => (
            <div key={area.id} className="eng-card flex flex-col rounded-lg p-5">
              <div className="flex items-center justify-between">
                <span
                  className="rounded px-2 py-0.5 font-mono-tech text-[11px] font-semibold"
                  style={{
                    backgroundColor: "var(--accent-cyan-soft)",
                    color: "var(--accent-cyan)",
                  }}
                >
                  {area.code}
                </span>
                <Layers className="h-4 w-4" style={{ color: "var(--text-muted)" }} />
              </div>

              <h3 className="font-display mt-4 text-lg font-bold leading-snug">
                {area.title}
              </h3>
              <p className="mt-2 flex-1 text-sm" style={{ color: "var(--text-secondary)" }}>
                {area.shortDesc}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t" style={{ borderColor: "var(--border-subtle)" }}>
                {area.deliverables.map((d) => (
                  <span
                    key={d}
                    className="rounded px-2 py-0.5 font-mono-tech text-[10px]"
                    style={{
                      backgroundColor: "var(--bg-primary)",
                      color: "var(--text-muted)",
                    }}
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ARCHITECTURAL & 3D MODELLING CAPABILITIES */}
      <section
        className="border-t py-16"
        style={{
          borderColor: "var(--border-subtle)",
          backgroundColor: "var(--bg-secondary)",
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div
                className="font-mono-tech text-xs uppercase tracking-widest"
                style={{ color: "var(--accent-amber)" }}
              >
                02 // Architectural &amp; 3D Modelling Skills
              </div>
              <h2 className="font-display mt-2 text-2xl font-bold sm:text-3xl">
                Residential Planning, Elevations &amp; 3D Architectural Design
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold hover:underline"
              style={{ color: "var(--accent-amber)" }}
            >
              <span>Inspect Floor Plan &amp; Elevation Packages</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ARCHITECTURAL_SKILLS.map((skill) => (
              <div
                key={skill.id}
                className="flex flex-col rounded-lg border p-5 transition-colors"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-primary)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="rounded px-2 py-0.5 font-mono-tech text-[11px] font-semibold"
                    style={{
                      backgroundColor: "var(--accent-amber-soft)",
                      color: "var(--accent-amber)",
                    }}
                  >
                    {skill.code}
                  </span>
                  <Box className="h-4 w-4" style={{ color: "var(--text-muted)" }} />
                </div>

                <h3 className="font-display mt-3 text-base font-bold leading-snug">
                  {skill.title}
                </h3>
                <p className="mt-2 flex-1 text-xs sm:text-sm" style={{ color: "var(--text-secondary)" }}>
                  {skill.shortDesc}
                </p>

                <div
                  className="mt-4 flex flex-wrap gap-1 border-t pt-3"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  {skill.deliverables.map((d) => (
                    <span
                      key={d}
                      className="rounded border px-2 py-0.5 font-mono-tech text-[10px]"
                      style={{
                        borderColor: "var(--border-subtle)",
                        color: "var(--text-muted)",
                      }}
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STANDARDS COMPLIANCE MATRIX PREVIEW */}
      <section
        className="border-y py-14"
        style={{
          borderColor: "var(--border-subtle)",
          backgroundColor: "var(--bg-primary)",
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div
                className="font-mono-tech text-xs uppercase tracking-widest"
                style={{ color: "var(--accent-amber)" }}
              >
                03 // Multi-Region Code Compliance
              </div>
              <h2 className="font-display mt-2 text-2xl font-bold sm:text-3xl">
                AISC, Australian &amp; New Zealand Detailing Standards
              </h2>
            </div>
            <Link
              href="/standards"
              className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold hover:underline"
              style={{ color: "var(--accent-amber)" }}
            >
              <span>Compare Full Code Matrix</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {STANDARDS_MATRIX.map((std) => (
              <div
                key={std.code}
                className="eng-card rounded-lg p-5"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="font-display text-xl font-bold"
                    style={{ color: "var(--accent-cyan)" }}
                  >
                    {std.code}
                  </span>
                  <span
                    className="font-mono-tech text-[11px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {std.units}
                  </span>
                </div>
                <div className="mt-1 text-sm font-semibold">{std.name}</div>
                <div className="mt-3 space-y-1.5">
                  {std.primaryCodes.map((c) => (
                    <div
                      key={c}
                      className="flex items-center gap-2 font-mono-tech text-xs"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <ShieldCheck
                        className="h-3.5 w-3.5 shrink-0"
                        style={{ color: "var(--accent-emerald)" }}
                      />
                      <span>{c}</span>
                    </div>
                  ))}
                </div>
                <div
                  className="mt-4 border-t pt-3 font-mono-tech text-[11px]"
                  style={{ borderColor: "var(--border-subtle)", color: "var(--text-muted)" }}
                >
                  PROFILES: {std.typicalSections.slice(0, 2).join(" • ")}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED STEEL & ARCHITECTURAL PROJECTS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div
              className="font-mono-tech text-xs uppercase tracking-widest"
              style={{ color: "var(--accent-cyan)" }}
            >
              04 // Representative Detailing &amp; 3D Packages
            </div>
            <h2 className="font-display mt-2 text-2xl font-bold sm:text-3xl">
              Featured Steel Shop Drawings &amp; Architectural Models
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold hover:underline"
            style={{ color: "var(--accent-cyan)" }}
          >
            <span>Browse All 8 Packages</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8">
          <FeaturedProjectsSection />
        </div>
      </section>

      {/* 8-YEAR EXPERIENCE TIMELINE PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="eng-card rounded-lg p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div
                className="font-mono-tech text-xs uppercase tracking-widest"
                style={{ color: "var(--accent-cyan)" }}
              >
                05 // 8 Years Industry Experience
              </div>
              <h2 className="font-display mt-1 text-2xl font-bold">
                Engineering Career Progression
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 rounded-md border px-4 py-2 font-mono-tech text-xs font-semibold transition-colors hover:opacity-90"
              style={{
                borderColor: "var(--border-strong)",
                color: "var(--accent-cyan)",
              }}
            >
              <span>View Full Profile &amp; CV</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Proportional 8-Year Bar */}
          <div className="mt-6 flex h-3 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="bg-sky-500"
              style={{ width: "25%" }}
              title="USD Engineering — 2 Years"
            />
            <div
              className="bg-cyan-400"
              style={{ width: "25%" }}
              title="Seven Continent Engineering Solution — 2 Years"
            />
            <div
              className="bg-amber-400"
              style={{ width: "37.5%" }}
              title="Structures Online — 3 Years"
            />
            <div
              className="bg-emerald-400"
              style={{ width: "12.5%" }}
              title="Axtella Structures — 1 Year"
            />
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EXPERIENCE_TIMELINE.map((exp) => (
              <div
                key={exp.id}
                className="rounded-md border p-4"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-primary)",
                }}
              >
                <div className="flex items-center justify-between font-mono-tech text-xs">
                  <span style={{ color: "var(--accent-cyan)" }}>{exp.order}</span>
                  <span
                    className="rounded px-2 py-0.5 font-semibold"
                    style={{
                      backgroundColor: "var(--accent-amber-soft)",
                      color: "var(--accent-amber)",
                    }}
                  >
                    {exp.duration}
                  </span>
                </div>
                <div className="mt-2 flex items-start gap-2">
                  <Building2
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: "var(--text-muted)" }}
                  />
                  <h3 className="font-display text-sm font-bold leading-snug">
                    {exp.company}
                  </h3>
                </div>
                <p className="mt-2 text-xs" style={{ color: "var(--text-secondary)" }}>
                  {exp.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COLLABORATION CTA BANNER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="rounded-lg border p-6 sm:p-10"
          style={{
            borderColor: "var(--border-strong)",
            background:
              "linear-gradient(135deg, var(--accent-cyan-soft) 0%, var(--bg-secondary) 60%, var(--accent-amber-soft) 100%)",
          }}
        >
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent-cyan)" }}>
                <CheckCircle2 className="h-4 w-4" />
                <span>Open for Structural Steel Collaboration</span>
              </div>
              <h2 className="font-display mt-2 text-2xl font-bold sm:text-3xl">
                Need accurate 3D Tekla steel models, shop drawings, or residential 3D designs?
              </h2>
              <p className="mt-2 max-w-2xl text-sm sm:text-base" style={{ color: "var(--text-secondary)" }}>
                {SANJEEV_PROFILE.collaboration}
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-90 lg:w-auto"
                style={{
                  backgroundColor: "var(--accent-cyan)",
                  color: "#06111a",
                }}
              >
                <span>Start an Inquiry</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="flex flex-wrap items-center gap-4 font-mono-tech text-xs" style={{ color: "var(--text-secondary)" }}>
                <a href={`tel:${SANJEEV_PROFILE.contact.phone}`} className="flex items-center gap-1.5 hover:underline">
                  <Phone className="h-3.5 w-3.5" style={{ color: "var(--accent-cyan)" }} />
                  {SANJEEV_PROFILE.contact.phone}
                </a>
                <a href={`mailto:${SANJEEV_PROFILE.contact.email}`} className="flex items-center gap-1.5 hover:underline">
                  <Mail className="h-3.5 w-3.5" style={{ color: "var(--accent-amber)" }} />
                  {SANJEEV_PROFILE.contact.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
