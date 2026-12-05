"use client";

import React, { useMemo, useState } from "react";
import { Search, Maximize2, Layers, CheckCircle2, Info } from "lucide-react";
import {
  PROJECT_PACKAGES,
  ProjectCategory,
  ProjectPackage,
  ProjectStandard,
} from "@/data/projects";
import { CadBlueprintSvg } from "@/components/CadBlueprintSvg";
import { ProjectInspectorModal } from "@/components/ProjectInspectorModal";

const STANDARDS: ("ALL" | ProjectStandard)[] = ["ALL", "AISC", "AUS", "NZS", "ARCH"];
const CATEGORIES: ("ALL" | ProjectCategory)[] = [
  "ALL",
  "Industrial",
  "Commercial",
  "Seismic / Braced",
  "Pipe Rack / Truss",
  "Architectural & 3D",
];

export default function ProjectsPage() {
  const [standardFilter, setStandardFilter] = useState<"ALL" | ProjectStandard>("ALL");
  const [categoryFilter, setCategoryFilter] = useState<"ALL" | ProjectCategory>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<ProjectPackage | null>(null);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECT_PACKAGES.filter((p) => {
      if (standardFilter !== "ALL" && p.standard !== standardFilter) return false;
      if (categoryFilter !== "ALL" && p.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.scopeSummary.toLowerCase().includes(q) ||
        p.primaryProfiles.some((prof) => prof.toLowerCase().includes(q)) ||
        p.connectionTypes.some((conn) => conn.toLowerCase().includes(q))
      );
    });
  }, [standardFilter, categoryFilter, searchQuery]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Page Header */}
      <div className="border-b pb-8" style={{ borderColor: "var(--border-subtle)" }}>
        <div
          className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest"
          style={{ color: "var(--accent-cyan)" }}
        >
          <Layers className="h-3.5 w-3.5" />
          <span>03 // Structural Steel Detailing Portfolio</span>
        </div>
        <h1 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
          Projects, Tekla Drawings &amp; 3D Models
        </h1>
        <p className="mt-4 max-w-3xl text-base" style={{ color: "var(--text-secondary)" }}>
          Explore representative structural steel modeling and detailing packages across
          AISC, Australian (AS), and New Zealand (NZS) standards alongside residential
          2D floor plans, column layouts, building elevations, and 3D architectural views.
        </p>

        <div
          className="mt-5 flex items-start gap-2.5 rounded-md border p-3 text-xs"
          style={{
            borderColor: "var(--border-subtle)",
            backgroundColor: "var(--bg-secondary)",
            color: "var(--text-secondary)",
          }}
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--accent-cyan)" }} />
          <span>
            Click <strong>Inspect CAD &amp; BOM</strong> on any package to open an interactive
            shop/connection blueprint with toggleable dimension, weld, and part-mark layers alongside a
            full Bill of Materials schedule.
          </span>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="eng-card mt-8 rounded-lg p-4 sm:p-5">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
          {/* Standard Filter */}
          <div className="lg:col-span-4">
            <div className="font-mono-tech text-[11px] uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
              Filter by Code Standard
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {STANDARDS.map((std) => {
                const active = standardFilter === std;
                return (
                  <button
                    key={std}
                    type="button"
                    onClick={() => setStandardFilter(std)}
                    className="rounded border px-3 py-1.5 font-mono-tech text-xs font-semibold transition-colors"
                    style={{
                      borderColor: active ? "var(--accent-cyan)" : "var(--border-subtle)",
                      backgroundColor: active ? "var(--accent-cyan-soft)" : "var(--bg-primary)",
                      color: active ? "var(--accent-cyan)" : "var(--text-secondary)",
                    }}
                  >
                    {std === "ALL" ? "All" : std === "ARCH" ? "ARCH / 3D" : std}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category Filter */}
          <div className="lg:col-span-5">
            <div className="font-mono-tech text-[11px] uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
              Structure Category
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => {
                const active = categoryFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className="rounded border px-2.5 py-1.5 font-mono-tech text-xs transition-colors"
                    style={{
                      borderColor: active ? "var(--accent-amber)" : "var(--border-subtle)",
                      backgroundColor: active ? "var(--accent-amber-soft)" : "var(--bg-primary)",
                      color: active ? "var(--accent-amber)" : "var(--text-secondary)",
                    }}
                  >
                    {cat === "ALL" ? "All Types" : cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search */}
          <div className="lg:col-span-3">
            <div className="font-mono-tech text-[11px] uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
              Search Profiles / Connections
            </div>
            <div
              className="mt-2 flex items-center gap-2 rounded border px-3 py-1.5"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-primary)",
              }}
            >
              <Search className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--text-muted)" }} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="e.g. W24x68, 530UB, Floor Plan..."
                className="w-full bg-transparent text-xs outline-none"
                style={{ color: "var(--text-primary)" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between font-mono-tech text-xs" style={{ color: "var(--text-muted)" }}>
        <span>
          SHOWING {filteredProjects.length} OF {PROJECT_PACKAGES.length} PACKAGES
        </span>
        {(standardFilter !== "ALL" || categoryFilter !== "ALL" || searchQuery) && (
          <button
            type="button"
            onClick={() => {
              setStandardFilter("ALL");
              setCategoryFilter("ALL");
              setSearchQuery("");
            }}
            className="hover:underline"
            style={{ color: "var(--accent-cyan)" }}
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Project Grid */}
      {filteredProjects.length === 0 ? (
        <div className="eng-card mt-6 rounded-lg p-12 text-center">
          <div className="font-display text-lg font-bold">No matching steel packages found</div>
          <p className="mt-2 text-sm" style={{ color: "var(--text-secondary)" }}>
            Try clearing your standard or profile search filter.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="eng-card flex flex-col overflow-hidden rounded-lg"
            >
              {/* CAD Blueprint Preview */}
              <div className="relative h-56 border-b" style={{ borderColor: "var(--border-subtle)" }}>
                <CadBlueprintSvg
                  variant={project.drawingType}
                  sheetTitle={project.drawingSheetTitle}
                  code={project.code}
                  standardLabel={project.standardLabel}
                  scale={project.drawingScale}
                  showGrid={true}
                  showDimensions={true}
                  showMarks={false}
                  showWelds={false}
                />
                <div className="absolute left-3 top-3 flex items-center gap-2">
                  <span className="rounded bg-slate-950/90 px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-sky-300 ring-1 ring-sky-400/50">
                    {project.standard}
                  </span>
                  <span className="rounded bg-slate-950/90 px-2.5 py-1 font-mono-tech text-[11px] text-amber-300 ring-1 ring-amber-400/40">
                    {project.code}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="absolute right-3 top-3 flex items-center gap-1.5 rounded bg-sky-400 px-3 py-1.5 font-mono-tech text-[11px] font-semibold text-slate-950 transition-opacity hover:opacity-90"
                >
                  <Maximize2 className="h-3.5 w-3.5" /> Inspect CAD &amp; BOM
                </button>
              </div>

              {/* Project Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2 font-mono-tech text-xs">
                  <span style={{ color: "var(--accent-cyan)" }}>{project.standardLabel}</span>
                  <span style={{ color: "var(--text-muted)" }}>{project.category}</span>
                </div>

                <h2 className="font-display mt-2 text-xl font-bold">{project.title}</h2>
                <div className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>
                  {project.subtitle}
                </div>

                <p className="mt-3 text-sm" style={{ color: "var(--text-secondary)" }}>
                  {project.scopeSummary}
                </p>

                {/* Modeling Highlights */}
                <ul className="mt-4 space-y-1.5 text-xs sm:text-sm" style={{ color: "var(--text-secondary)" }}>
                  {project.modelingHighlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0"
                        style={{ color: "var(--accent-emerald)" }}
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                {/* Primary Profiles & Connections */}
                <div className="mt-5 grid gap-3 border-t pt-4 sm:grid-cols-2" style={{ borderColor: "var(--border-subtle)" }}>
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase" style={{ color: "var(--text-muted)" }}>
                      Steel Profiles
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {project.primaryProfiles.map((prof) => (
                        <span
                          key={prof}
                          className="rounded border px-1.5 py-0.5 font-mono-tech text-[10px]"
                          style={{
                            borderColor: "var(--border-subtle)",
                            backgroundColor: "var(--bg-primary)",
                          }}
                        >
                          {prof}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase" style={{ color: "var(--text-muted)" }}>
                      Connection Types
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {project.connectionTypes.slice(0, 3).map((conn) => (
                        <span
                          key={conn}
                          className="rounded px-1.5 py-0.5 font-mono-tech text-[10px]"
                          style={{
                            backgroundColor: "var(--accent-amber-soft)",
                            color: "var(--accent-amber)",
                          }}
                        >
                          {conn}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between pt-2">
                  <span className="font-mono-tech text-[11px]" style={{ color: "var(--text-muted)" }}>
                    {project.deliverables.length} Deliverables • {project.bom.length} BOM Lines
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="font-mono-tech text-xs font-semibold hover:underline"
                    style={{ color: "var(--accent-cyan)" }}
                  >
                    Open Full Drawing Sheet →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <ProjectInspectorModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
