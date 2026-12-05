"use client";

import React, { useEffect, useRef, useState } from "react";
import { RotateCcw, ZoomIn, ZoomOut, Pause, Play, Eye } from "lucide-react";

type ModelPreset = "portal" | "braced" | "truss" | "residential";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface MemberSegment {
  a: Point3D;
  b: Point3D;
  layer: "primary" | "bracing" | "purlin";
  width: number;
}

function buildStructureGeometry(preset: ModelPreset): {
  members: MemberSegment[];
  nodes: Point3D[];
  gridLines: { a: Point3D; b: Point3D; label?: string }[];
  standardTag: string;
  specLabel: string;
} {
  const members: MemberSegment[] = [];
  const nodes: Point3D[] = [];
  const gridLines: { a: Point3D; b: Point3D; label?: string }[] = [];

  if (preset === "portal") {
    // 3-bay Industrial Portal Frame with gable ridge & eave haunches
    const zBays = [-180, -60, 60, 180];
    const spanHalf = 135;
    const eaveY = -65;
    const ridgeY = -120;
    const baseY = 95;

    // Ground Grid
    for (let i = 0; i < zBays.length; i++) {
      gridLines.push({
        a: { x: -spanHalf - 30, y: baseY, z: zBays[i] },
        b: { x: spanHalf + 30, y: baseY, z: zBays[i] },
        label: `GRID ${i + 1}`,
      });
    }
    [-spanHalf, spanHalf].forEach((xVal, idx) => {
      gridLines.push({
        a: { x: xVal, y: baseY, z: -205 },
        b: { x: xVal, y: baseY, z: 205 },
        label: idx === 0 ? "GRID A" : "GRID B",
      });
    });

    zBays.forEach((z, idx) => {
      // Columns
      members.push({
        a: { x: -spanHalf, y: baseY, z },
        b: { x: -spanHalf, y: eaveY, z },
        layer: "primary",
        width: 3.4,
      });
      members.push({
        a: { x: spanHalf, y: baseY, z },
        b: { x: spanHalf, y: eaveY, z },
        layer: "primary",
        width: 3.4,
      });
      // Rafters
      members.push({
        a: { x: -spanHalf, y: eaveY, z },
        b: { x: 0, y: ridgeY, z },
        layer: "primary",
        width: 3.0,
      });
      members.push({
        a: { x: spanHalf, y: eaveY, z },
        b: { x: 0, y: ridgeY, z },
        layer: "primary",
        width: 3.0,
      });

      // Haunch knees (inner struts)
      members.push({
        a: { x: -spanHalf, y: eaveY + 26, z },
        b: { x: -spanHalf + 34, y: eaveY - 14, z },
        layer: "primary",
        width: 2.2,
      });
      members.push({
        a: { x: spanHalf, y: eaveY + 26, z },
        b: { x: spanHalf - 34, y: eaveY - 14, z },
        layer: "primary",
        width: 2.2,
      });

      nodes.push(
        { x: -spanHalf, y: baseY, z },
        { x: spanHalf, y: baseY, z },
        { x: -spanHalf, y: eaveY, z },
        { x: spanHalf, y: eaveY, z },
        { x: 0, y: ridgeY, z }
      );

      // Longitudinal eave struts & ridge beam
      if (idx < zBays.length - 1) {
        const nz = zBays[idx + 1];
        members.push({
          a: { x: -spanHalf, y: eaveY, z },
          b: { x: -spanHalf, y: eaveY, z: nz },
          layer: "purlin",
          width: 1.7,
        });
        members.push({
          a: { x: spanHalf, y: eaveY, z },
          b: { x: spanHalf, y: eaveY, z: nz },
          layer: "purlin",
          width: 1.7,
        });
        members.push({
          a: { x: 0, y: ridgeY, z },
          b: { x: 0, y: ridgeY, z: nz },
          layer: "purlin",
          width: 1.8,
        });
        // Purlin lines
        [-0.5, 0.5].forEach((frac) => {
          const px = frac * spanHalf;
          const py = ridgeY + Math.abs(frac) * (eaveY - ridgeY);
          members.push({
            a: { x: px, y: py, z },
            b: { x: px, y: py, z: nz },
            layer: "purlin",
            width: 1.2,
          });
        });

        // X-Bracing in Bay 1 and Bay 3
        if (idx === 0 || idx === 2) {
          [-spanHalf, spanHalf].forEach((xSide) => {
            members.push({
              a: { x: xSide, y: baseY, z },
              b: { x: xSide, y: eaveY, z: nz },
              layer: "bracing",
              width: 1.5,
            });
            members.push({
              a: { x: xSide, y: eaveY, z },
              b: { x: xSide, y: baseY, z: nz },
              layer: "bracing",
              width: 1.5,
            });
          });
          // Roof bracing
          members.push({
            a: { x: -spanHalf, y: eaveY, z },
            b: { x: 0, y: ridgeY, z: nz },
            layer: "bracing",
            width: 1.3,
          });
          members.push({
            a: { x: 0, y: ridgeY, z },
            b: { x: -spanHalf, y: eaveY, z: nz },
            layer: "bracing",
            width: 1.3,
          });
        }
      }
    });

    return {
      members,
      nodes,
      gridLines,
      standardTag: "AS 4100 // AUS PORTAL",
      specLabel: "530UB92.4 COLS / 460UB82.1 RAFTERS",
    };
  }

  if (preset === "braced") {
    // 2-bay x 2-bay, 3-level Multi-story Moment + Concentrically Braced Frame
    const xs = [-115, 0, 115];
    const zs = [-95, 95];
    const ys = [105, 35, -35, -105];

    xs.forEach((x, xi) => {
      gridLines.push({
        a: { x, y: ys[0], z: -130 },
        b: { x, y: ys[0], z: 130 },
        label: `G-${xi + 1}`,
      });
    });
    zs.forEach((z, zi) => {
      gridLines.push({
        a: { x: -145, y: ys[0], z },
        b: { x: 145, y: ys[0], z },
        label: zi === 0 ? "G-A" : "G-B",
      });
    });

    // Columns
    xs.forEach((x) => {
      zs.forEach((z) => {
        members.push({
          a: { x, y: ys[0], z },
          b: { x, y: ys[3], z },
          layer: "primary",
          width: 3.3,
        });
        ys.forEach((y) => nodes.push({ x, y, z }));
      });
    });

    // Floor Beams
    for (let ly = 1; ly < ys.length; ly++) {
      const y = ys[ly];
      zs.forEach((z) => {
        for (let xi = 0; xi < xs.length - 1; xi++) {
          members.push({
            a: { x: xs[xi], y, z },
            b: { x: xs[xi + 1], y, z },
            layer: "primary",
            width: 2.6,
          });
        }
      });
      xs.forEach((x) => {
        members.push({
          a: { x, y, z: zs[0] },
          b: { x, y, z: zs[1] },
          layer: "primary",
          width: 2.4,
        });
      });
      // Infill joists
      for (let xi = 0; xi < xs.length - 1; xi++) {
        const midX = (xs[xi] + xs[xi + 1]) / 2;
        members.push({
          a: { x: midX, y, z: zs[0] },
          b: { x: midX, y, z: zs[1] },
          layer: "purlin",
          width: 1.3,
        });
      }
    }

    // Chevron / X Bracing in right bay front & back
    for (let ly = 0; ly < ys.length - 1; ly++) {
      const yBot = ys[ly];
      const yTop = ys[ly + 1];
      const midX = (xs[1] + xs[2]) / 2;
      zs.forEach((z) => {
        members.push({
          a: { x: xs[1], y: yBot, z },
          b: { x: midX, y: yTop, z },
          layer: "bracing",
          width: 1.8,
        });
        members.push({
          a: { x: xs[2], y: yBot, z },
          b: { x: midX, y: yTop, z },
          layer: "bracing",
          width: 1.8,
        });
      });
    }

    return {
      members,
      nodes,
      gridLines,
      standardTag: "AISC 360 / NZS 3404",
      specLabel: "W14x90 COLS / W24x68 BEAMS / CHEVRON BRACE",
    };
  }

  if (preset === "residential") {
    // Two-story 3D Home & Column Structural Layout
    const colXs = [-125, 0, 125];
    const colZs = [-90, 0, 90];
    const yGround = 95;
    const yFirst = 15;
    const yRoof = -65;
    const yPeak = -112;

    colXs.forEach((x, i) => {
      gridLines.push({
        a: { x, y: yGround, z: -120 },
        b: { x, y: yGround, z: 120 },
        label: `GRID ${["A", "B", "C"][i]}`,
      });
    });
    colZs.forEach((z, i) => {
      gridLines.push({
        a: { x: -155, y: yGround, z },
        b: { x: 155, y: yGround, z },
        label: `G-${i + 1}`,
      });
    });

    // Columns through Ground & First levels
    colXs.forEach((x) => {
      colZs.forEach((z) => {
        members.push({
          a: { x, y: yGround, z },
          b: { x, y: yRoof, z },
          layer: "primary",
          width: 2.9,
        });
        nodes.push({ x, y: yGround, z }, { x, y: yFirst, z }, { x, y: yRoof, z });
      });
    });

    // Plinth, First Slab & Roof Perimeter Beams + Balcony Cantilever
    [yGround, yFirst, yRoof].forEach((y, lvl) => {
      colZs.forEach((z) => {
        members.push({
          a: { x: colXs[0], y, z },
          b: { x: colXs[2], y, z },
          layer: lvl === 0 ? "purlin" : "primary",
          width: lvl === 0 ? 1.5 : 2.3,
        });
      });
      colXs.forEach((x) => {
        members.push({
          a: { x, y, z: colZs[0] },
          b: { x, y, z: colZs[2] },
          layer: lvl === 0 ? "purlin" : "primary",
          width: lvl === 0 ? 1.5 : 2.3,
        });
      });
    });

    // Cantilever Balcony Projection on First Floor Front
    members.push(
      { a: { x: colXs[0], y: yFirst, z: colZs[2] }, b: { x: colXs[0], y: yFirst, z: 125 }, layer: "bracing", width: 2.0 },
      { a: { x: colXs[1], y: yFirst, z: colZs[2] }, b: { x: colXs[1], y: yFirst, z: 125 }, layer: "bracing", width: 2.0 },
      { a: { x: colXs[0], y: yFirst, z: 125 }, b: { x: colXs[1], y: yFirst, z: 125 }, layer: "bracing", width: 2.0 }
    );

    // Pitched Architectural Roof Ridge & Hip Rafters
    members.push({
      a: { x: -75, y: yPeak, z: 0 },
      b: { x: 75, y: yPeak, z: 0 },
      layer: "bracing",
      width: 2.4,
    });
    [
      { x: colXs[0], z: colZs[0], rx: -75 },
      { x: colXs[0], z: colZs[2], rx: -75 },
      { x: colXs[2], z: colZs[0], rx: 75 },
      { x: colXs[2], z: colZs[2], rx: 75 },
    ].forEach((c) => {
      members.push({
        a: { x: c.x, y: yRoof, z: c.z },
        b: { x: c.rx, y: yPeak, z: 0 },
        layer: "bracing",
        width: 2.0,
      });
    });

    return {
      members,
      nodes,
      gridLines,
      standardTag: "3D HOME & COLUMN LAYOUT",
      specLabel: "2-STORY RESIDENCE / COLUMN GRID / ISOMETRIC MASSING",
    };
  }

  // Long-span Warren Truss Bridge / Canopy
  const numPanels = 6;
  const startX = -180;
  const panelW = 60;
  const topY = -60;
  const botY = 25;
  const zSides = [-48, 48];
  const colSupportX = [-180, 180];

  gridLines.push({
    a: { x: -210, y: 105, z: -48 },
    b: { x: 210, y: 105, z: -48 },
    label: "LINE A",
  });
  gridLines.push({
    a: { x: -210, y: 105, z: 48 },
    b: { x: 210, y: 105, z: 48 },
    label: "LINE B",
  });

  // Supporting End Columns
  colSupportX.forEach((x) => {
    zSides.forEach((z) => {
      members.push({
        a: { x, y: 105, z },
        b: { x, y: topY, z },
        layer: "primary",
        width: 3.4,
      });
      nodes.push({ x, y: 105, z });
    });
  });

  for (let i = 0; i <= numPanels; i++) {
    const x = startX + i * panelW;
    zSides.forEach((z) => {
      nodes.push({ x, y: topY, z }, { x, y: botY, z });
      // Vertical struts
      members.push({
        a: { x, y: topY, z },
        b: { x, y: botY, z },
        layer: "bracing",
        width: 1.8,
      });
    });
    // Cross transoms top & bottom
    members.push({
      a: { x, y: topY, z: zSides[0] },
      b: { x, y: topY, z: zSides[1] },
      layer: "purlin",
      width: 1.8,
    });
    members.push({
      a: { x, y: botY, z: zSides[0] },
      b: { x, y: botY, z: zSides[1] },
      layer: "purlin",
      width: 1.8,
    });

    if (i < numPanels) {
      const nx = x + panelW;
      zSides.forEach((z) => {
        // Top & Bottom chords
        members.push({
          a: { x, y: topY, z },
          b: { x: nx, y: topY, z },
          layer: "primary",
          width: 3.1,
        });
        members.push({
          a: { x, y: botY, z },
          b: { x: nx, y: botY, z },
          layer: "primary",
          width: 3.1,
        });
        // Alternating Warren diagonals
        if (i % 2 === 0) {
          members.push({
            a: { x, y: botY, z },
            b: { x: nx, y: topY, z },
            layer: "bracing",
            width: 2.1,
          });
        } else {
          members.push({
            a: { x, y: topY, z },
            b: { x: nx, y: botY, z },
            layer: "bracing",
            width: 2.1,
          });
        }
      });
      // Top plan X-bracing
      members.push({
        a: { x, y: topY, z: zSides[0] },
        b: { x: nx, y: topY, z: zSides[1] },
        layer: "purlin",
        width: 1.2,
      });
    }
  }

  return {
    members,
    nodes,
    gridLines,
    standardTag: "AISC / NZS TRUSS",
    specLabel: "W12x58 CHORDS / 2L4x4 WEBS / GUSSET NODES",
  };
}

export function SteelFrameViewer3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [preset, setPreset] = useState<ModelPreset>("portal");
  const [autoRotate, setAutoRotate] = useState(true);
  const [zoom, setZoom] = useState(1.05);
  const [showBracing, setShowBracing] = useState(true);
  const [showNodes, setShowNodes] = useState(true);
  const [showGrid, setShowGrid] = useState(true);

  const rotationRef = useRef({ yaw: -0.55, pitch: 0.28 });
  const dragRef = useRef<{ active: boolean; x: number; y: number }>({
    active: false,
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const geometry = buildStructureGeometry(preset);
    let animId = 0;

    const project = (pt: Point3D, width: number, height: number) => {
      const { yaw, pitch } = rotationRef.current;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      // Rotate Y (yaw)
      const x1 = pt.x * cosY - pt.z * sinY;
      const z1 = pt.x * sinY + pt.z * cosY;

      // Rotate X (pitch)
      const y2 = pt.y * cosP - z1 * sinP;
      const z2 = pt.y * sinP + z1 * cosP;

      const cameraDist = 640;
      const scale = (cameraDist / (cameraDist + z2)) * zoom * (Math.min(width, height) / 430);

      return {
        x: width / 2 + x1 * scale,
        y: height / 2 + y2 * scale,
        depth: z2,
        scale,
      };
    };

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const targetW = Math.max(1, Math.floor(rect.width * dpr));
      const targetH = Math.max(1, Math.floor(rect.height * dpr));

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const w = rect.width;
      const h = rect.height;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Deep Tekla viewport backdrop
      ctx.fillStyle = "#070c12";
      ctx.fillRect(0, 0, w, h);

      // Subtle viewport radial glow
      const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, 20, w * 0.5, h * 0.5, w * 0.65);
      grad.addColorStop(0, "rgba(56, 189, 248, 0.08)");
      grad.addColorStop(1, "rgba(7, 12, 18, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      if (autoRotate && !dragRef.current.active) {
        rotationRef.current.yaw += 0.0038;
      }

      // Draw ground datum grid lines
      if (showGrid) {
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 1;
        geometry.gridLines.forEach((g) => {
          const pA = project(g.a, w, h);
          const pB = project(g.b, w, h);
          ctx.strokeStyle = "rgba(100, 148, 198, 0.24)";
          ctx.beginPath();
          ctx.moveTo(pA.x, pA.y);
          ctx.lineTo(pB.x, pB.y);
          ctx.stroke();

          if (g.label) {
            ctx.fillStyle = "rgba(125, 174, 232, 0.55)";
            ctx.font = "10px ui-monospace, monospace";
            ctx.fillText(g.label, pB.x + 4, pB.y + 3);
          }
        });
        ctx.restore();
      }

      // Depth-sort structural members back to front
      const projectedMembers = geometry.members
        .filter((m) => showBracing || m.layer === "primary")
        .map((m) => {
          const pA = project(m.a, w, h);
          const pB = project(m.b, w, h);
          return {
            pA,
            pB,
            layer: m.layer,
            width: m.width,
            avgDepth: (pA.depth + pB.depth) / 2,
          };
        })
        .sort((a, b) => b.avgDepth - a.avgDepth);

      projectedMembers.forEach((seg) => {
        ctx.beginPath();
        ctx.moveTo(seg.pA.x, seg.pA.y);
        ctx.lineTo(seg.pB.x, seg.pB.y);
        ctx.lineCap = "round";

        if (seg.layer === "primary") {
          // Outer steel flange glow + crisp core
          ctx.strokeStyle = "rgba(56, 189, 248, 0.9)";
          ctx.lineWidth = seg.width * 1.15;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(seg.pA.x, seg.pA.y);
          ctx.lineTo(seg.pB.x, seg.pB.y);
          ctx.strokeStyle = "rgba(218, 242, 255, 0.72)";
          ctx.lineWidth = Math.max(1, seg.width * 0.35);
          ctx.stroke();
        } else if (seg.layer === "bracing") {
          ctx.strokeStyle = "rgba(245, 158, 11, 0.85)";
          ctx.lineWidth = seg.width;
          ctx.stroke();
        } else {
          ctx.strokeStyle = "rgba(148, 163, 184, 0.55)";
          ctx.lineWidth = seg.width;
          ctx.stroke();
        }
      });

      // Draw connection node plates / bolts
      if (showNodes) {
        geometry.nodes.forEach((n) => {
          const pn = project(n, w, h);
          ctx.fillStyle = "#f59e0b";
          ctx.beginPath();
          ctx.arc(pn.x, pn.y, Math.max(2.2, 3.2 * pn.scale), 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = "rgba(245, 158, 11, 0.35)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(pn.x, pn.y, Math.max(4.5, 6.2 * pn.scale), 0, Math.PI * 2);
          ctx.stroke();
        });
      }

      // Draw XYZ coordinate triad in bottom-left
      const origin = { x: 34, y: h - 30 };
      const axes = [
        { label: "X", vec: { x: 24, y: 0, z: 0 }, color: "#f87171" },
        { label: "Y", vec: { x: 0, y: -24, z: 0 }, color: "#34d399" },
        { label: "Z", vec: { x: 0, y: 0, z: 24 }, color: "#38bdf8" },
      ];
      axes.forEach((ax) => {
        const { yaw, pitch } = rotationRef.current;
        const x1 = ax.vec.x * Math.cos(yaw) - ax.vec.z * Math.sin(yaw);
        const z1 = ax.vec.x * Math.sin(yaw) + ax.vec.z * Math.cos(yaw);
        const y2 = ax.vec.y * Math.cos(pitch) - z1 * Math.sin(pitch);

        ctx.strokeStyle = ax.color;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(origin.x, origin.y);
        ctx.lineTo(origin.x + x1, origin.y + y2);
        ctx.stroke();

        ctx.fillStyle = ax.color;
        ctx.font = "bold 10px ui-monospace, monospace";
        ctx.fillText(ax.label, origin.x + x1 + 3, origin.y + y2 + 3);
      });

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animId);
  }, [preset, autoRotate, zoom, showBracing, showNodes, showGrid]);

  const currentMeta = buildStructureGeometry(preset);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    dragRef.current = { active: true, x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    dragRef.current.x = e.clientX;
    dragRef.current.y = e.clientY;
    rotationRef.current.yaw += dx * 0.008;
    rotationRef.current.pitch = Math.max(
      -0.8,
      Math.min(1.1, rotationRef.current.pitch + dy * 0.006)
    );
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div
      className="overflow-hidden rounded-lg border shadow-2xl"
      style={{
        borderColor: "var(--border-strong)",
        backgroundColor: "#070c12",
      }}
    >
      {/* Tekla Viewport Top Chrome */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2 text-xs"
        style={{
          borderColor: "rgba(56, 189, 248, 0.22)",
          backgroundColor: "#0b131d",
        }}
      >
        <div className="flex items-center gap-2 font-mono-tech text-[11px] text-sky-300">
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
          <span>TEKLA 3D VIEWPORT // {currentMeta.standardTag}</span>
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {(
            [
              { id: "portal", label: "Portal Frame" },
              { id: "braced", label: "Braced Tower" },
              { id: "truss", label: "Warren Truss" },
              { id: "residential", label: "3D Home" },
            ] as { id: ModelPreset; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setPreset(tab.id)}
              className={`rounded px-2.5 py-1 font-mono-tech text-[10px] transition-colors ${
                preset === tab.id
                  ? "bg-sky-400/20 text-sky-300 ring-1 ring-sky-400/50"
                  : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Canvas Container */}
      <div className="relative h-[320px] w-full sm:h-[380px]">
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="h-full w-full cursor-grab active:cursor-grabbing touch-none"
          aria-label="Interactive 3D structural steel frame model"
        />

        {/* Top-left spec HUD */}
        <div className="pointer-events-none absolute left-3 top-3 rounded border border-sky-500/20 bg-slate-950/75 px-2.5 py-1.5 font-mono-tech text-[10px] text-slate-300 backdrop-blur">
          <div className="text-sky-400">{currentMeta.specLabel}</div>
          <div className="text-slate-400">DRAG TO ORBIT • INSPECT NODES</div>
        </div>

        {/* Bottom-right viewport controls */}
        <div className="absolute bottom-3 right-3 flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowBracing((v) => !v)}
            className={`flex items-center gap-1 rounded border px-2 py-1 font-mono-tech text-[10px] backdrop-blur ${
              showBracing
                ? "border-amber-400/50 bg-amber-500/15 text-amber-300"
                : "border-slate-700 bg-slate-900/80 text-slate-400"
            }`}
            title="Toggle lateral bracing & web members"
          >
            <Eye className="h-3 w-3" /> Bracing
          </button>

          <button
            type="button"
            onClick={() => setShowNodes((v) => !v)}
            className={`flex items-center gap-1 rounded border px-2 py-1 font-mono-tech text-[10px] backdrop-blur ${
              showNodes
                ? "border-sky-400/50 bg-sky-500/15 text-sky-300"
                : "border-slate-700 bg-slate-900/80 text-slate-400"
            }`}
            title="Toggle connection nodes"
          >
            Nodes
          </button>

          <button
            type="button"
            onClick={() => setShowGrid((v) => !v)}
            className={`rounded border px-2 py-1 font-mono-tech text-[10px] backdrop-blur ${
              showGrid
                ? "border-sky-400/40 bg-sky-500/10 text-sky-300"
                : "border-slate-700 bg-slate-900/80 text-slate-400"
            }`}
            title="Toggle datum grid"
          >
            Grid
          </button>

          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
            className="rounded border border-slate-700 bg-slate-900/85 p-1.5 text-slate-200 hover:border-sky-400/50"
            aria-label="Zoom in model"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.65, Number((z - 0.15).toFixed(2))))}
            className="rounded border border-slate-700 bg-slate-900/85 p-1.5 text-slate-200 hover:border-sky-400/50"
            aria-label="Zoom out model"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setAutoRotate((r) => !r)}
            className="rounded border border-slate-700 bg-slate-900/85 p-1.5 text-slate-200 hover:border-sky-400/50"
            aria-label={autoRotate ? "Pause rotation" : "Resume rotation"}
          >
            {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => {
              rotationRef.current = { yaw: -0.55, pitch: 0.28 };
              setZoom(1.05);
            }}
            className="rounded border border-slate-700 bg-slate-900/85 p-1.5 text-slate-200 hover:border-sky-400/50"
            aria-label="Reset camera view"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Legend Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-[#0b131d] px-3 py-2 font-mono-tech text-[10px] text-slate-400">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-4 rounded-sm bg-sky-400" /> Primary Members
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-4 rounded-sm bg-amber-400" /> Bracing &amp; Nodes
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-4 rounded-sm bg-slate-400" /> Purlins &amp; Secondary
          </span>
        </div>
        <span>CLASH CHECK: 0 CONFLICTS</span>
      </div>
    </div>
  );
}
