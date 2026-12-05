"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Maximize2 } from "lucide-react";
import { PROJECT_PACKAGES, ProjectPackage } from "@/data/projects";
import { CadBlueprintSvg } from "./CadBlueprintSvg";
import { ProjectInspectorModal } from "./ProjectInspectorModal";

export function FeaturedProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectPackage | null>(
    null
  );

  const featured = [
    PROJECT_PACKAGES[0],
    PROJECT_PACKAGES[1],
    PROJECT_PACKAGES[6],
  ].filter(Boolean);

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-3">
        {featured.map((project) => (
          <article
            key={project.id}
            className="eng-card group flex flex-col overflow-hidden rounded-lg"
          >
            {/* Mini CAD Blueprint Header */}
            <div className="relative h-48 overflow-hidden border-b" style={{ borderColor: "var(--border-subtle)" }}>
              <CadBlueprintSvg
                variant={project.drawingType}
                sheetTitle={project.drawingSheetTitle}
                code={project.code}
                standardLabel={project.standardLabel}
                scale={project.drawingScale}
                showGrid={true}
                showDimensions={false}
                showMarks={false}
                showWelds={false}
              />
              <div className="absolute left-3 top-3 flex items-center gap-2">
                <span className="rounded bg-slate-950/85 px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-sky-300 ring-1 ring-sky-400/40">
                  {project.standard}
                </span>
                <span className="rounded bg-slate-950/85 px-2 py-0.5 font-mono-tech text-[10px] text-amber-300 ring-1 ring-amber-400/30">
                  {project.code}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="absolute right-3 top-3 flex items-center gap-1 rounded bg-slate-950/85 px-2.5 py-1 font-mono-tech text-[10px] text-slate-200 ring-1 ring-slate-600 transition-colors hover:text-sky-300 hover:ring-sky-400"
              >
                <Maximize2 className="h-3 w-3" /> Inspect
              </button>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div
                className="font-mono-tech text-[11px] uppercase tracking-wider"
                style={{ color: "var(--accent-cyan)" }}
              >
                {project.category} • {project.standardLabel}
              </div>
              <h3 className="font-display mt-1.5 text-lg font-bold leading-snug">
                {project.title}
              </h3>
              <p className="mt-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                {project.scopeSummary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.primaryProfiles.slice(0, 3).map((prof) => (
                  <span
                    key={prof}
                    className="rounded border px-2 py-0.5 font-mono-tech text-[10px]"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-primary)",
                      color: "var(--text-muted)",
                    }}
                  >
                    {prof}
                  </span>
                ))}
              </div>

              <div
                className="mt-5 flex items-center justify-between border-t pt-4"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold transition-opacity hover:opacity-80"
                  style={{ color: "var(--accent-cyan)" }}
                >
                  <span>Inspect CAD &amp; BOM</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <Link
                  href="/projects"
                  className="font-mono-tech text-[11px] hover:underline"
                  style={{ color: "var(--text-muted)" }}
                >
                  All {PROJECT_PACKAGES.length} Packages
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      <ProjectInspectorModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
