"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Wrench,
  GitBranch,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import {
  STANDARDS_MATRIX,
  CONNECTION_BLUEPRINTS,
  WORKFLOW_PIPELINE,
  StandardCode,
} from "@/data/sanjeev";
import { CadBlueprintSvg, DrawingVariant } from "@/components/CadBlueprintSvg";

export default function StandardsPage() {
  const [activeStandard, setActiveStandard] = useState<StandardCode>("AISC");
  const [activeConnectionId, setActiveConnectionId] = useState<string>(
    CONNECTION_BLUEPRINTS[0].id
  );
  const [showDimensions, setShowDimensions] = useState(true);
  const [showMarks, setShowMarks] = useState(true);
  const [showWelds, setShowWelds] = useState(true);

  const selectedStd =
    STANDARDS_MATRIX.find((s) => s.code === activeStandard) || STANDARDS_MATRIX[0];
  const selectedConn =
    CONNECTION_BLUEPRINTS.find((c) => c.id === activeConnectionId) ||
    CONNECTION_BLUEPRINTS[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header */}
      <div className="border-b pb-8" style={{ borderColor: "var(--border-subtle)" }}>
        <div
          className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest"
          style={{ color: "var(--accent-cyan)" }}
        >
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>04 // Standards Workbench &amp; Detailing Workflow</span>
        </div>
        <h1 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
          Codes, Connections &amp; Tekla Pipeline
        </h1>
        <p className="mt-4 max-w-3xl text-base" style={{ color: "var(--text-secondary)" }}>
          Deep technical alignment across American (AISC), Australian (AS 4100), and
          New Zealand (NZS 3404) structural steel standards—paired with constructible
          connection detailing and QA-verified fabrication workflows.
        </p>
      </div>

      {/* SECTION 1: INTERACTIVE CODE STANDARDS WORKBENCH */}
      <section className="mt-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent-amber)" }}>
              International Code Alignment
            </div>
            <h2 className="font-display mt-1 text-2xl font-bold sm:text-3xl">
              AISC vs. Australian vs. New Zealand Standards
            </h2>
          </div>

          <div
            className="flex rounded-md border p-1 font-mono-tech text-xs"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-secondary)",
            }}
          >
            {STANDARDS_MATRIX.map((std) => {
              const active = std.code === activeStandard;
              return (
                <button
                  key={std.code}
                  type="button"
                  onClick={() => setActiveStandard(std.code)}
                  className="rounded px-4 py-1.5 font-semibold transition-colors"
                  style={{
                    backgroundColor: active ? "var(--accent-cyan)" : "transparent",
                    color: active ? "#06111a" : "var(--text-secondary)",
                  }}
                >
                  {std.code}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Standard Spec Card */}
        <div className="eng-card mt-6 rounded-lg p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-5" style={{ borderColor: "var(--border-subtle)" }}>
            <div>
              <div className="flex items-center gap-3">
                <span
                  className="rounded px-2.5 py-1 font-mono-tech text-sm font-bold"
                  style={{
                    backgroundColor: "var(--accent-cyan-soft)",
                    color: "var(--accent-cyan)",
                  }}
                >
                  {selectedStd.code}
                </span>
                <h3 className="font-display text-2xl font-bold">{selectedStd.name}</h3>
              </div>
              <div className="mt-1 font-mono-tech text-xs" style={{ color: "var(--text-muted)" }}>
                REGION: {selectedStd.region} • UNITS: {selectedStd.units}
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <div className="font-mono-tech text-xs uppercase tracking-wider" style={{ color: "var(--accent-cyan)" }}>
                Primary Governing Codes
              </div>
              <ul className="mt-3 space-y-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                {selectedStd.primaryCodes.map((c) => (
                  <li key={c} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: "var(--accent-emerald)" }} />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 font-mono-tech text-xs uppercase tracking-wider" style={{ color: "var(--accent-amber)" }}>
                Welding Standard
              </div>
              <p className="mt-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                {selectedStd.weldingCode}
              </p>
            </div>

            <div>
              <div className="font-mono-tech text-xs uppercase tracking-wider" style={{ color: "var(--accent-cyan)" }}>
                Steel &amp; Bolt Specifications
              </div>
              <div className="mt-3 space-y-3">
                <div
                  className="rounded border p-3"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-primary)" }}
                >
                  <div className="font-mono-tech text-[10px] uppercase" style={{ color: "var(--text-muted)" }}>
                    Material Grades
                  </div>
                  <ul className="mt-1.5 space-y-1 font-mono-tech text-xs">
                    {selectedStd.steelGrades.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                </div>

                <div
                  className="rounded border p-3"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-primary)" }}
                >
                  <div className="font-mono-tech text-[10px] uppercase" style={{ color: "var(--text-muted)" }}>
                    Structural Bolt Grades
                  </div>
                  <ul className="mt-1.5 space-y-1 font-mono-tech text-xs">
                    {selectedStd.boltGrades.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <div className="font-mono-tech text-xs uppercase tracking-wider" style={{ color: "var(--accent-cyan)" }}>
                Tekla Detailing Conventions
              </div>
              <ul className="mt-3 space-y-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                {selectedStd.drawingNotes.map((n) => (
                  <li key={n} className="flex items-start gap-2">
                    <span style={{ color: "var(--accent-cyan)" }}>▸</span>
                    <span>{n}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {selectedStd.typicalSections.map((sec) => (
                  <span
                    key={sec}
                    className="rounded border px-2 py-0.5 font-mono-tech text-[10px]"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-primary)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {sec}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INTERACTIVE CONNECTION BLUEPRINT LAB */}
      <section className="mt-16">
        <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent-cyan)" }}>
          <Wrench className="h-3.5 w-3.5" />
          <span>Interactive Connection Detailing Lab</span>
        </div>
        <h2 className="font-display mt-2 text-2xl font-bold sm:text-3xl">
          Steel Connection &amp; Constructability Explorer
        </h2>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Connection Selector List */}
          <div className="space-y-3 lg:col-span-4">
            {CONNECTION_BLUEPRINTS.map((conn) => {
              const active = conn.id === activeConnectionId;
              return (
                <button
                  key={conn.id}
                  type="button"
                  onClick={() => setActiveConnectionId(conn.id)}
                  className="eng-card w-full rounded-lg p-4 text-left transition-all"
                  style={{
                    borderColor: active ? "var(--accent-cyan)" : "var(--border-subtle)",
                    backgroundColor: active ? "var(--accent-cyan-soft)" : "var(--bg-secondary)",
                  }}
                >
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider" style={{ color: "var(--accent-amber)" }}>
                    {conn.category}
                  </div>
                  <div className="font-display mt-1 text-base font-bold">
                    {conn.name}
                  </div>
                  <div className="mt-1 font-mono-tech text-[11px]" style={{ color: "var(--text-muted)" }}>
                    {conn.standards}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Schematic & Detailing Checklist */}
          <div className="eng-card rounded-lg p-5 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
              <div>
                <h3 className="font-display text-xl font-bold">{selectedConn.name}</h3>
                <div className="font-mono-tech text-xs" style={{ color: "var(--accent-cyan)" }}>
                  {selectedConn.standards}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 font-mono-tech text-[11px]">
                {[
                  { label: "Dimensions", val: showDimensions, fn: () => setShowDimensions((v) => !v) },
                  { label: "Marks", val: showMarks, fn: () => setShowMarks((v) => !v) },
                  { label: "Welds", val: showWelds, fn: () => setShowWelds((v) => !v) },
                ].map((t) => (
                  <button
                    key={t.label}
                    type="button"
                    onClick={t.fn}
                    className="rounded border px-2.5 py-1"
                    style={{
                      borderColor: t.val ? "var(--accent-cyan)" : "var(--border-subtle)",
                      backgroundColor: t.val ? "var(--accent-cyan-soft)" : "var(--bg-primary)",
                      color: t.val ? "var(--accent-cyan)" : "var(--text-muted)",
                    }}
                  >
                    {t.val ? "● " : "○ "}
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-[310px] sm:h-[360px]">
              <CadBlueprintSvg
                variant={selectedConn.id as DrawingVariant}
                sheetTitle={selectedConn.name.toUpperCase()}
                code={selectedConn.id.toUpperCase()}
                standardLabel={selectedConn.standards}
                scale="1:10"
                showGrid={true}
                showDimensions={showDimensions}
                showMarks={showMarks}
                showWelds={showWelds}
              />
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div
                className="rounded border p-4"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-primary)" }}
              >
                <div className="font-mono-tech text-xs uppercase" style={{ color: "var(--accent-cyan)" }}>
                  Load Path &amp; Structural Behavior
                </div>
                <p className="mt-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                  {selectedConn.loadPath}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {selectedConn.components.map((comp) => (
                    <span
                      key={comp}
                      className="rounded border px-2 py-0.5 font-mono-tech text-[10px]"
                      style={{ borderColor: "var(--border-subtle)", color: "var(--text-primary)" }}
                    >
                      {comp}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className="rounded border p-4"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-primary)" }}
              >
                <div className="font-mono-tech text-xs uppercase" style={{ color: "var(--accent-amber)" }}>
                  Tekla Verification &amp; Shop Checks
                </div>
                <ul className="mt-2 space-y-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                  {selectedConn.teklaChecks.map((chk) => (
                    <li key={chk} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0"
                        style={{ color: "var(--accent-emerald)" }}
                      />
                      <span>{chk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: 6-STAGE TEKLA WORKFLOW PIPELINE */}
      <section className="mt-16">
        <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent-cyan)" }}>
          <GitBranch className="h-3.5 w-3.5" />
          <span>Quality-Driven Delivery Process</span>
        </div>
        <h2 className="font-display mt-2 text-2xl font-bold sm:text-3xl">
          6-Stage Tekla Detailing &amp; QA Pipeline
        </h2>

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {WORKFLOW_PIPELINE.map((stage) => (
            <div key={stage.step} className="eng-card flex flex-col rounded-lg p-5">
              <div className="flex items-center justify-between">
                <span
                  className="font-mono-tech text-lg font-bold"
                  style={{ color: "var(--accent-cyan)" }}
                >
                  STAGE {stage.step}
                </span>
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: "var(--accent-amber)" }}
                />
              </div>
              <h3 className="font-display mt-2 text-lg font-bold">{stage.phase}</h3>
              <p className="mt-2 flex-1 text-sm" style={{ color: "var(--text-secondary)" }}>
                {stage.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5 border-t pt-3" style={{ borderColor: "var(--border-subtle)" }}>
                {stage.outputs.map((out) => (
                  <span
                    key={out}
                    className="rounded px-2 py-0.5 font-mono-tech text-[10px]"
                    style={{
                      backgroundColor: "var(--bg-primary)",
                      color: "var(--text-muted)",
                    }}
                  >
                    {out}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
            style={{
              backgroundColor: "var(--accent-cyan)",
              color: "#06111a",
            }}
          >
            <span>Discuss a Detailing Package with Sanjeev</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
