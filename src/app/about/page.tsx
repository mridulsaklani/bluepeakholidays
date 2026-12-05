import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Building2,
  CheckCircle2,
  Compass,
  Award,
  Layers,
  ArrowRight,
  Cpu,
  Box,
  ExternalLink,
} from "lucide-react";
import {
  SANJEEV_PROFILE,
  EXPERIENCE_TIMELINE,
  TECHNICAL_AREAS,
  ARCHITECTURAL_SKILLS,
} from "@/data/sanjeev";
import { PrintProfileButton } from "@/components/PrintProfileButton";
import { LinkedInIcon } from "@/components/LinkedInIcon";

export const metadata = {
  title: "About Sanjeev Kumar | 8 Years Tekla Modeler & Architectural 3D Designer",
  description:
    "Civil Engineering profile and 8-year career timeline across USD Engineering, Seven Continent Engineering Solution, Structures Online, and Axtella Structures.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header Banner */}
      <div className="flex flex-col justify-between gap-6 border-b pb-10 lg:flex-row lg:items-end" style={{ borderColor: "var(--border-subtle)" }}>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center max-w-3xl">
          <div
            className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 shadow-lg sm:h-28 sm:w-28"
            style={{ borderColor: "var(--accent-cyan)" }}
          >
            <Image
              src={SANJEEV_PROFILE.avatar}
              alt={`${SANJEEV_PROFILE.name} portrait`}
              width={224}
              height={224}
              priority
              className="h-full w-full scale-[1.06] object-cover"
            />
          </div>
          <div>
            <div
              className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest"
              style={{ color: "var(--accent-cyan)" }}
            >
              <Compass className="h-3.5 w-3.5" />
              <span>02 // Civil Engineering, Tekla &amp; Architectural 3D Profile</span>
            </div>
            <h1 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-5xl">
              About {SANJEEV_PROFILE.name}
            </h1>
            <p className="mt-3 text-base sm:text-lg" style={{ color: "var(--text-secondary)" }}>
              {SANJEEV_PROFILE.intro}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 no-print">
          <a
            href={SANJEEV_PROFILE.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border px-4 py-2.5 font-mono-tech text-xs font-semibold transition-colors hover:opacity-90"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--bg-secondary)",
              color: "var(--text-primary)",
            }}
          >
            <LinkedInIcon className="h-3.5 w-3.5 text-sky-400" />
            <span>LinkedIn</span>
            <ExternalLink className="h-3 w-3" style={{ color: "var(--text-muted)" }} />
          </a>
          <PrintProfileButton />
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-xs font-semibold transition-opacity hover:opacity-90"
            style={{
              backgroundColor: "var(--accent-cyan)",
              color: "#06111a",
            }}
          >
            <span>Connect With Sanjeev</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Philosophy & Professional Summary Grid */}
      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        <div className="eng-card rounded-lg p-6 lg:col-span-7">
          <div className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent-cyan)" }}>
            Engineering Focus &amp; Commitment
          </div>
          <h2 className="font-display mt-2 text-2xl font-bold">
            Constructible 3D Models. Shop-Ready Accuracy.
          </h2>
          <div className="mt-4 space-y-4 text-sm sm:text-base" style={{ color: "var(--text-secondary)" }}>
            <p>{SANJEEV_PROFILE.passion}</p>
            <p>{SANJEEV_PROFILE.growth}</p>
            <p>{SANJEEV_PROFILE.collaboration}</p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              "AISC 360 / AISC 303 Detailing",
              "Australian AS 4100 / AS 1100",
              "New Zealand NZS 3404 Seismic",
              "Zero-Clash 3D BIM Coordination",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded border px-3 py-2 font-mono-tech text-xs"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-primary)",
                }}
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: "var(--accent-emerald)" }} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Snapshot Credentials */}
        <div className="space-y-6 lg:col-span-5">
          <div className="eng-card rounded-lg p-6">
            <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent-amber)" }}>
              <Award className="h-4 w-4" />
              <span>Career Dossier Summary</span>
            </div>
            <dl className="mt-4 space-y-3 text-sm">
              {[
                { label: "Discipline", value: "Civil Engineering, Steel Detailing & Arch 3D" },
                { label: "Core Software", value: "Tekla Structures, 2D/3D CAD & Visualization" },
                { label: "Total Experience", value: "8 Years Across 4 Engineering Firms" },
                { label: "Code Standards", value: "AISC, Australian (AUS) & New Zealand (NZS)" },
                { label: "Phone", value: SANJEEV_PROFILE.contact.phone },
                { label: "Email", value: SANJEEV_PROFILE.contact.email },
                { label: "LinkedIn", value: SANJEEV_PROFILE.contact.linkedinLabel },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col justify-between gap-1 border-b pb-2.5 sm:flex-row sm:items-center"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <dt className="font-mono-tech text-xs" style={{ color: "var(--text-muted)" }}>
                    {row.label}
                  </dt>
                  <dd className="font-medium sm:text-right">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* 8-YEAR CAREER TIMELINE */}
      <section className="mt-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent-cyan)" }}>
              8 Years Total Experience
            </div>
            <h2 className="font-display mt-2 text-2xl font-bold sm:text-3xl">
              Professional Experience Breakdown
            </h2>
          </div>
          <div
            className="rounded-md border px-3 py-1.5 font-mono-tech text-xs font-semibold"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--accent-cyan-soft)",
              color: "var(--accent-cyan)",
            }}
          >
            TOTAL TENURE: 2 + 2 + 3 + 1 = 8 YEARS
          </div>
        </div>

        {/* Visual Breakdown Chart */}
        <div className="eng-card mt-6 rounded-lg p-5">
          <div className="flex h-4 w-full overflow-hidden rounded-full bg-slate-800">
            <div className="bg-sky-500" style={{ width: "25%" }} title="USD Engineering (2 Years)" />
            <div className="bg-cyan-400" style={{ width: "25%" }} title="Seven Continent Engineering Solution (2 Years)" />
            <div className="bg-amber-400" style={{ width: "37.5%" }} title="Structures Online (3 Years)" />
            <div className="bg-emerald-400" style={{ width: "12.5%" }} title="Axtella Structures (1 Year)" />
          </div>
          <div className="mt-3 flex flex-wrap gap-4 font-mono-tech text-[11px]" style={{ color: "var(--text-secondary)" }}>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-sky-500" /> USD Engineering (2 yrs — 25%)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-cyan-400" /> Seven Continent Engineering Solution (2 yrs — 25%)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-amber-400" /> Structures Online (3 yrs — 37.5%)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-400" /> Axtella Structures (1 yr — 12.5%)
            </span>
          </div>
        </div>

        {/* Timeline Cards */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {EXPERIENCE_TIMELINE.map((exp) => (
            <article key={exp.id} className="eng-card rounded-lg p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-md border font-mono-tech text-sm font-bold"
                    style={{
                      borderColor: "var(--border-strong)",
                      backgroundColor: "var(--accent-cyan-soft)",
                      color: "var(--accent-cyan)",
                    }}
                  >
                    {exp.order}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold flex items-center gap-2">
                      <Building2 className="h-4 w-4 shrink-0" style={{ color: "var(--accent-cyan)" }} />
                      {exp.company}
                    </h3>
                    <div className="font-mono-tech text-xs" style={{ color: "var(--text-muted)" }}>
                      {exp.role}
                    </div>
                  </div>
                </div>
                <span
                  className="shrink-0 rounded-full px-3 py-1 font-mono-tech text-xs font-semibold"
                  style={{
                    backgroundColor: "var(--accent-amber-soft)",
                    color: "var(--accent-amber)",
                  }}
                >
                  {exp.duration}
                </span>
              </div>

              <p className="mt-4 text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                {exp.focus}
              </p>

              <ul className="mt-3 space-y-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                {exp.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span style={{ color: "var(--accent-cyan)" }}>▸</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t" style={{ borderColor: "var(--border-subtle)" }}>
                {exp.standards.map((std) => (
                  <span
                    key={std}
                    className="rounded border px-2 py-0.5 font-mono-tech text-[10px]"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-primary)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {std} Standard
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* TECHNICAL SKILLS & SOFTWARE WORKFLOW */}
      <section className="mt-14 grid gap-6 lg:grid-cols-12">
        <div className="eng-card rounded-lg p-6 lg:col-span-6">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent-cyan)" }}>
            <Cpu className="h-4 w-4" />
            <span>Technical Tooling &amp; Outputs</span>
          </div>
          <h3 className="font-display mt-2 text-xl font-bold">
            BIM Modeling &amp; Fabrication Stack
          </h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              { name: "Tekla Structures", detail: "3D Steel BIM, Connections & Numbering" },
              { name: "Shop & Assembly Drawings", detail: "Single-Part, Assembly & Marking" },
              { name: "Erection & GA Plans", detail: "Anchor Layouts, Elevations & Sections" },
              { name: "NC1 / DSTV & DXF", detail: "Automated CNC & Plate Nesting Outputs" },
              { name: "BOM & Bolt Schedules", detail: "Accurate MTO, Shop & Site Fasteners" },
              { name: "IFC & Drawing Audit", detail: "Clash Checking & Structural/Arch Interpretation" },
            ].map((tool) => (
              <div
                key={tool.name}
                className="rounded border p-3"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-primary)",
                }}
              >
                <div className="text-sm font-semibold">{tool.name}</div>
                <div className="mt-1 font-mono-tech text-[11px]" style={{ color: "var(--text-muted)" }}>
                  {tool.detail}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="eng-card rounded-lg p-6 lg:col-span-6">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent-amber)" }}>
            <Layers className="h-4 w-4" />
            <span>Key Technical Areas</span>
          </div>
          <h3 className="font-display mt-2 text-xl font-bold">
            Core Engineering Competencies
          </h3>
          <div className="mt-5 space-y-3">
            {TECHNICAL_AREAS.map((area) => (
              <div
                key={area.id}
                className="flex items-start justify-between gap-3 rounded border p-3"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-primary)",
                }}
              >
                <div>
                  <div className="text-sm font-semibold">{area.title}</div>
                  <div className="mt-0.5 text-xs" style={{ color: "var(--text-secondary)" }}>
                    {area.shortDesc}
                  </div>
                </div>
                <span
                  className="shrink-0 rounded px-2 py-0.5 font-mono-tech text-[10px]"
                  style={{
                    backgroundColor: "var(--accent-cyan-soft)",
                    color: "var(--accent-cyan)",
                  }}
                >
                  {area.code}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ARCHITECTURAL & 3D MODELLING SKILLS */}
      <section className="mt-12">
        <div className="eng-card rounded-lg p-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent-amber)" }}>
                <Box className="h-4 w-4" />
                <span>Residential &amp; Building Design</span>
              </div>
              <h3 className="font-display mt-1.5 text-xl font-bold sm:text-2xl">
                Architectural &amp; 3D Modelling Skills
              </h3>
            </div>
            <Link
              href="/projects"
              className="font-mono-tech text-xs font-semibold hover:underline"
              style={{ color: "var(--accent-cyan)" }}
            >
              View Floor Plan &amp; Elevation Samples →
            </Link>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ARCHITECTURAL_SKILLS.map((skill) => (
              <div
                key={skill.id}
                className="rounded border p-4"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-primary)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="rounded px-2 py-0.5 font-mono-tech text-[10px] font-semibold"
                    style={{
                      backgroundColor: "var(--accent-amber-soft)",
                      color: "var(--accent-amber)",
                    }}
                  >
                    {skill.code}
                  </span>
                </div>
                <div className="mt-2.5 text-sm font-semibold">{skill.title}</div>
                <div className="mt-1 text-xs" style={{ color: "var(--text-secondary)" }}>
                  {skill.shortDesc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
