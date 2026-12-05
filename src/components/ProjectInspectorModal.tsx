"use client";

import React, { useEffect, useState } from "react";
import {
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Layers,
  Table,
  CheckCircle2,
  Wrench,
} from "lucide-react";
import { ProjectPackage } from "@/data/projects";
import { CadBlueprintSvg } from "./CadBlueprintSvg";

interface ProjectInspectorModalProps {
  project: ProjectPackage | null;
  onClose: () => void;
}

export function ProjectInspectorModal({
  project,
  onClose,
}: ProjectInspectorModalProps) {
  const [activeTab, setActiveTab] = useState<"drawing" | "bom">("drawing");
  const [zoom, setZoom] = useState(1);
  const [showGrid, setShowGrid] = useState(true);
  const [showDimensions, setShowDimensions] = useState(true);
  const [showMarks, setShowMarks] = useState(true);
  const [showWelds, setShowWelds] = useState(true);

  useEffect(() => {
    setZoom(1);
    setActiveTab("drawing");
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Inspect ${project.title}`}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border shadow-2xl"
        style={{
          backgroundColor: "var(--bg-secondary)",
          borderColor: "var(--border-strong)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono-tech text-xs">
              <span
                className="rounded px-2 py-0.5 font-semibold"
                style={{
                  backgroundColor: "var(--accent-cyan-soft)",
                  color: "var(--accent-cyan)",
                }}
              >
                {project.code}
              </span>
              <span
                className="rounded px-2 py-0.5"
                style={{
                  backgroundColor: "var(--accent-amber-soft)",
                  color: "var(--accent-amber)",
                }}
              >
                {project.standardLabel}
              </span>
              <span style={{ color: "var(--text-muted)" }}>{project.category}</span>
            </div>
            <h3 className="font-display mt-1 text-lg font-bold sm:text-xl">
              {project.title}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <div
              className="flex rounded-md border p-0.5 font-mono-tech text-xs"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-primary)",
              }}
            >
              <button
                type="button"
                onClick={() => setActiveTab("drawing")}
                className="flex items-center gap-1.5 rounded px-3 py-1.5 transition-colors"
                style={{
                  backgroundColor:
                    activeTab === "drawing" ? "var(--accent-cyan-soft)" : "transparent",
                  color:
                    activeTab === "drawing" ? "var(--accent-cyan)" : "var(--text-muted)",
                }}
              >
                <Layers className="h-3.5 w-3.5" /> CAD Sheet
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("bom")}
                className="flex items-center gap-1.5 rounded px-3 py-1.5 transition-colors"
                style={{
                  backgroundColor:
                    activeTab === "bom" ? "var(--accent-cyan-soft)" : "transparent",
                  color: activeTab === "bom" ? "var(--accent-cyan)" : "var(--text-muted)",
                }}
              >
                <Table className="h-3.5 w-3.5" /> BOM &amp; Spec
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-md border p-2 transition-colors hover:opacity-80"
              style={{
                borderColor: "var(--border-subtle)",
                color: "var(--text-secondary)",
              }}
              aria-label="Close drawing inspector"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-5">
          {activeTab === "drawing" ? (
            <div className="space-y-4">
              {/* Layer & Zoom Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5 font-mono-tech text-[11px]">
                  {[
                    {
                      label: "Dimensions",
                      active: showDimensions,
                      toggle: () => setShowDimensions((v) => !v),
                    },
                    {
                      label: "Part Marks",
                      active: showMarks,
                      toggle: () => setShowMarks((v) => !v),
                    },
                    {
                      label: "Weld Symbols",
                      active: showWelds,
                      toggle: () => setShowWelds((v) => !v),
                    },
                    {
                      label: "CAD Grid",
                      active: showGrid,
                      toggle: () => setShowGrid((v) => !v),
                    },
                  ].map((layer) => (
                    <button
                      key={layer.label}
                      type="button"
                      onClick={layer.toggle}
                      className="rounded border px-2.5 py-1 transition-colors"
                      style={{
                        borderColor: layer.active
                          ? "var(--accent-cyan)"
                          : "var(--border-subtle)",
                        backgroundColor: layer.active
                          ? "var(--accent-cyan-soft)"
                          : "var(--bg-primary)",
                        color: layer.active
                          ? "var(--accent-cyan)"
                          : "var(--text-muted)",
                      }}
                    >
                      {layer.active ? "● " : "○ "}
                      {layer.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5 font-mono-tech text-xs">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
                    className="rounded border p-1.5"
                    style={{ borderColor: "var(--border-subtle)" }}
                    aria-label="Zoom out drawing"
                  >
                    <ZoomOut className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-12 text-center" style={{ color: "var(--text-secondary)" }}>
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
                    className="rounded border p-1.5"
                    style={{ borderColor: "var(--border-subtle)" }}
                    aria-label="Zoom in drawing"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    className="rounded border p-1.5"
                    style={{ borderColor: "var(--border-subtle)" }}
                    aria-label="Reset drawing zoom"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Blueprint SVG */}
              <div className="h-[340px] sm:h-[420px]">
                <CadBlueprintSvg
                  variant={project.drawingType}
                  sheetTitle={project.drawingSheetTitle}
                  code={project.code}
                  standardLabel={project.standardLabel}
                  scale={project.drawingScale}
                  showGrid={showGrid}
                  showDimensions={showDimensions}
                  showMarks={showMarks}
                  showWelds={showWelds}
                  zoom={zoom}
                />
              </div>

              {/* Modeling Highlights & Deliverables */}
              <div className="grid gap-4 md:grid-cols-2">
                <div
                  className="rounded-md border p-4"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-primary)",
                  }}
                >
                  <div
                    className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider"
                    style={{ color: "var(--accent-cyan)" }}
                  >
                    <Wrench className="h-3.5 w-3.5" />
                    Detailing Scope &amp; Modeling Notes
                  </div>
                  <ul className="mt-3 space-y-2 text-xs sm:text-sm" style={{ color: "var(--text-secondary)" }}>
                    {project.modelingHighlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span style={{ color: "var(--accent-cyan)" }}>▸</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="rounded-md border p-4"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-primary)",
                  }}
                >
                  <div
                    className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider"
                    style={{ color: "var(--accent-amber)" }}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Deliverables &amp; Connections
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.deliverables.map((del) => (
                      <span
                        key={del}
                        className="rounded border px-2 py-1 font-mono-tech text-[11px]"
                        style={{
                          borderColor: "var(--border-subtle)",
                          color: "var(--text-primary)",
                        }}
                      >
                        {del}
                      </span>
                    ))}
                  </div>
                  <div
                    className="mt-3 border-t pt-3 font-mono-tech text-[11px]"
                    style={{ borderColor: "var(--border-subtle)", color: "var(--text-muted)" }}
                  >
                    <div>BOLTS: {project.boltSpec}</div>
                    <div className="mt-1">WELDS: {project.weldSpec}</div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                {project.scopeSummary}
              </p>

              {/* BOM Table */}
              <div
                className="overflow-x-auto rounded-md border"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <table className="w-full text-left font-mono-tech text-xs">
                  <thead
                    className="border-b uppercase"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-primary)",
                      color: "var(--text-muted)",
                    }}
                  >
                    <tr>
                      <th className="px-4 py-3">Part Mark</th>
                      <th className="px-4 py-3">Section Profile</th>
                      <th className="px-4 py-3">Material Grade</th>
                      <th className="px-4 py-3">Qty</th>
                      <th className="px-4 py-3">Cut Length</th>
                      <th className="px-4 py-3">Surface Finish</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y" style={{ borderColor: "var(--border-subtle)" }}>
                    {project.bom.map((row) => (
                      <tr key={row.mark} style={{ color: "var(--text-primary)" }}>
                        <td className="px-4 py-3 font-semibold" style={{ color: "var(--accent-cyan)" }}>
                          {row.mark}
                        </td>
                        <td className="px-4 py-3">{row.profile}</td>
                        <td className="px-4 py-3">{row.grade}</td>
                        <td className="px-4 py-3">{row.qty}</td>
                        <td className="px-4 py-3">{row.length}</td>
                        <td className="px-4 py-3" style={{ color: "var(--text-secondary)" }}>
                          {row.finish}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div
                  className="rounded border p-3 font-mono-tech text-xs"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-primary)",
                  }}
                >
                  <div style={{ color: "var(--text-muted)" }}>BOLTING SPECIFICATION</div>
                  <div className="mt-1 font-medium" style={{ color: "var(--text-primary)" }}>
                    {project.boltSpec}
                  </div>
                </div>
                <div
                  className="rounded border p-3 font-mono-tech text-xs"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-primary)",
                  }}
                >
                  <div style={{ color: "var(--text-muted)" }}>WELDING SPECIFICATION</div>
                  <div className="mt-1 font-medium" style={{ color: "var(--text-primary)" }}>
                    {project.weldSpec}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
