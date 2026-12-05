"use client";

import React from "react";

export type DrawingVariant =
  | "portal"
  | "moment"
  | "truss"
  | "braced"
  | "mezzanine"
  | "crane"
  | "floorplan"
  | "elevation"
  | "moment-end-plate"
  | "fin-plate"
  | "gusset-bracing"
  | "base-plate";

interface CadBlueprintSvgProps {
  variant: DrawingVariant;
  sheetTitle: string;
  code: string;
  standardLabel: string;
  scale?: string;
  showGrid?: boolean;
  showDimensions?: boolean;
  showMarks?: boolean;
  showWelds?: boolean;
  zoom?: number;
}

export function CadBlueprintSvg({
  variant,
  sheetTitle,
  code,
  standardLabel,
  scale = "1:10",
  showGrid = true,
  showDimensions = true,
  showMarks = true,
  showWelds = true,
  zoom = 1,
}: CadBlueprintSvgProps) {
  const normalizedVariant =
    variant === "moment-end-plate"
      ? "moment"
      : variant === "gusset-bracing"
      ? "braced"
      : variant;

  return (
    <div className="relative h-full w-full overflow-hidden rounded border border-sky-500/30 bg-[#06101b]">
      <svg
        viewBox="0 0 720 420"
        className="h-full w-full select-none transition-transform duration-200"
        style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }}
        role="img"
        aria-label={`CAD shop drawing for ${sheetTitle}`}
      >
        <defs>
          <pattern id="cadMinorGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="rgba(56, 189, 248, 0.08)"
              strokeWidth="0.6"
            />
          </pattern>
          <pattern id="cadMajorGrid" width="100" height="100" patternUnits="userSpaceOnUse">
            <rect width="100" height="100" fill="url(#cadMinorGrid)" />
            <path
              d="M 100 0 L 0 0 0 100"
              fill="none"
              stroke="rgba(56, 189, 248, 0.17)"
              strokeWidth="0.9"
            />
          </pattern>
          <marker
            id="dimArrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38bdf8" />
          </marker>
        </defs>

        {/* Sheet Background & Grid */}
        <rect x="0" y="0" width="720" height="420" fill="#06101b" />
        {showGrid && <rect x="14" y="14" width="692" height="392" fill="url(#cadMajorGrid)" />}

        {/* Outer Drawing Frame */}
        <rect
          x="14"
          y="14"
          width="692"
          height="392"
          fill="none"
          stroke="#38bdf8"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />

        {/* Reference Centerlines */}
        {showGrid && (
          <g stroke="#64748b" strokeWidth="0.8" strokeDasharray="10 4 2 4" opacity="0.7">
            <line x1="190" y1="35" x2="190" y2="355" />
            <line x1="65" y1="185" x2="620" y2="185" />
          </g>
        )}

        {/* VARIANT 1: PORTAL EAVE HAUNCH & CRANE CORBEL */}
        {normalizedVariant === "portal" && (
          <g>
            {/* Column 530UB92.4 */}
            <rect x="155" y="45" width="70" height="305" fill="#0d233a" stroke="#7dd3fc" strokeWidth="1.6" />
            <line x1="166" y1="45" x2="166" y2="350" stroke="#38bdf8" strokeWidth="1.2" />
            <line x1="214" y1="45" x2="214" y2="350" stroke="#38bdf8" strokeWidth="1.2" />

            {/* Tapered Rafter + Haunch */}
            <polygon
              points="237,88 590,42 590,104 237,150"
              fill="#0d233a"
              stroke="#7dd3fc"
              strokeWidth="1.6"
            />
            {/* Haunch Bottom Triangle */}
            <polygon
              points="237,150 400,128 237,220"
              fill="#112b46"
              stroke="#7dd3fc"
              strokeWidth="1.4"
            />
            {/* Extended End-Plate */}
            <rect x="225" y="76" width="12" height="156" fill="#f59e0b" fillOpacity="0.22" stroke="#f59e0b" strokeWidth="1.5" />
            {/* Column Continuity Stiffeners */}
            <rect x="166" y="88" width="48" height="8" fill="#38bdf8" fillOpacity="0.35" stroke="#7dd3fc" strokeWidth="1" />
            <rect x="166" y="212" width="48" height="8" fill="#38bdf8" fillOpacity="0.35" stroke="#7dd3fc" strokeWidth="1" />

            {/* Crane Runway Corbel */}
            <polygon
              points="225,252 340,252 340,275 225,315"
              fill="#112b46"
              stroke="#7dd3fc"
              strokeWidth="1.5"
            />
            <rect x="295" y="218" width="60" height="34" fill="#0f2942" stroke="#38bdf8" strokeWidth="1.4" />
            <rect x="315" y="208" width="20" height="10" fill="#f59e0b" fillOpacity="0.4" stroke="#f59e0b" strokeWidth="1" />

            {/* End-Plate Bolts */}
            {[98, 122, 168, 198].map((by) => (
              <g key={by}>
                <rect x="219" y={by - 3} width="24" height="6" rx="1" fill="#fbbf24" />
              </g>
            ))}

            {showWelds && (
              <g stroke="#34d399" strokeWidth="1" fill="none">
                <polyline points="237,152 260,175 288,175" />
                <polygon points="274,175 281,168 281,175" fill="#34d399" />
                <text x="292" y="178" fill="#34d399" fontSize="9" fontFamily="monospace" stroke="none">
                  6 CFW TYP
                </text>
              </g>
            )}

            {showMarks && (
              <g fontFamily="monospace" fontSize="9.5" fill="#e2e8f0">
                <text x="80" y="135" fill="#38bdf8">C101 (530UB92.4)</text>
                <text x="415" y="40" fill="#38bdf8">R201 (460UB82.1)</text>
                <text x="366" y="238" fill="#fbbf24">CB12 CRANE BEAM</text>
                <text x="248" y="75" fill="#fbbf24">PL 25 END-PLATE (8x M24 8.8/TB)</text>
              </g>
            )}

            {showDimensions && (
              <g stroke="#38bdf8" strokeWidth="0.9" fontFamily="monospace" fontSize="9" fill="#7dd3fc">
                <line x1="120" y1="88" x2="120" y2="220" markerStart="url(#dimArrow)" markerEnd="url(#dimArrow)" />
                <text x="72" y="160" stroke="none">1120</text>
                <line x1="225" y1="335" x2="340" y2="335" markerStart="url(#dimArrow)" markerEnd="url(#dimArrow)" />
                <text x="266" y="348" stroke="none">650 CORBEL</text>
              </g>
            )}
          </g>
        )}

        {/* VARIANT 2: EXTENDED 8-BOLT MOMENT END-PLATE */}
        {normalizedVariant === "moment" && (
          <g>
            {/* Column W14x90 */}
            <rect x="160" y="45" width="76" height="305" fill="#0d233a" stroke="#7dd3fc" strokeWidth="1.6" />
            <line x1="173" y1="45" x2="173" y2="350" stroke="#38bdf8" strokeWidth="1.2" />
            <line x1="223" y1="45" x2="223" y2="350" stroke="#38bdf8" strokeWidth="1.2" />
            {/* Column Web Doubler Plate */}
            <rect x="175" y="110" width="46" height="150" fill="#38bdf8" fillOpacity="0.12" stroke="#38bdf8" strokeDasharray="4 2" strokeWidth="1" />
            {/* Continuity Stiffeners */}
            <rect x="173" y="120" width="50" height="10" fill="#38bdf8" fillOpacity="0.4" stroke="#7dd3fc" strokeWidth="1" />
            <rect x="173" y="240" width="50" height="10" fill="#38bdf8" fillOpacity="0.4" stroke="#7dd3fc" strokeWidth="1" />

            {/* Extended End-Plate EP-1 */}
            <rect x="236" y="82" width="14" height="206" fill="#f59e0b" fillOpacity="0.25" stroke="#f59e0b" strokeWidth="1.6" />

            {/* Beam W24x68 */}
            <rect x="250" y="118" width="330" height="134" fill="#0d233a" stroke="#7dd3fc" strokeWidth="1.6" />
            <line x1="250" y1="130" x2="580" y2="130" stroke="#38bdf8" strokeWidth="1.2" />
            <line x1="250" y1="240" x2="580" y2="240" stroke="#38bdf8" strokeWidth="1.2" />

            {/* 8-Bolt Extended Stiffeners */}
            <polygon points="250,118 250,86 300,118" fill="#133354" stroke="#7dd3fc" strokeWidth="1.2" />
            <polygon points="250,252 250,284 300,252" fill="#133354" stroke="#7dd3fc" strokeWidth="1.2" />

            {/* 8 Bolt Rows (Side view pairs) */}
            {[96, 146, 224, 274].map((by) => (
              <g key={by}>
                <rect x="228" y={by - 4} width="30" height="8" rx="1.5" fill="#fbbf24" />
                <line x1="215" y1={by} x2="275" y2={by} stroke="#fbbf24" strokeOpacity="0.5" strokeDasharray="3 2" />
              </g>
            ))}

            {showWelds && (
              <g stroke="#34d399" strokeWidth="1" fill="none">
                <polyline points="250,124 282,92 325,92" />
                <text x="328" y="95" fill="#34d399" fontSize="9" fontFamily="monospace" stroke="none">
                  CJP FLANGE WELD (AWS D1.1)
                </text>
                <polyline points="250,185 292,185" />
                <polygon points="274,185 280,178 280,185" fill="#34d399" />
                <text x="296" y="188" fill="#34d399" fontSize="9" fontFamily="monospace" stroke="none">
                  5/16&quot; FILLET BOTH SIDES
                </text>
              </g>
            )}

            {showMarks && (
              <g fontFamily="monospace" fontSize="9.5">
                <text x="68" y="180" fill="#38bdf8">C1A (W14x90)</text>
                <text x="430" y="220" fill="#38bdf8">B204 (W24x68)</text>
                <text x="260" y="74" fill="#fbbf24">EP-1 (1 1/4&quot; PL) • 8x 1&quot; A490-SC</text>
                <text x="64" y="255" fill="#7dd3fc">CONT. PLATES 3/4&quot;</text>
              </g>
            )}

            {showDimensions && (
              <g stroke="#38bdf8" strokeWidth="0.9" fontFamily="monospace" fontSize="9" fill="#7dd3fc">
                <line x1="130" y1="82" x2="130" y2="288" markerStart="url(#dimArrow)" markerEnd="url(#dimArrow)" />
                <text x="78" y="110" stroke="none">3&apos;-2&quot; EP</text>
                <line x1="600" y1="118" x2="600" y2="252" markerStart="url(#dimArrow)" markerEnd="url(#dimArrow)" />
                <text x="606" y="188" stroke="none">23 3/4&quot;</text>
              </g>
            )}
          </g>
        )}

        {/* VARIANT 3: FIN PLATE / SHEAR TAB */}
        {normalizedVariant === "fin-plate" && (
          <g>
            {/* Supporting Column Web View */}
            <rect x="145" y="45" width="90" height="305" fill="#0d233a" stroke="#7dd3fc" strokeWidth="1.6" />
            <line x1="158" y1="45" x2="158" y2="350" stroke="#38bdf8" strokeWidth="1.4" />
            <line x1="222" y1="45" x2="222" y2="350" stroke="#38bdf8" strokeWidth="1.4" />

            {/* Fin Plate */}
            <rect x="235" y="128" width="84" height="128" fill="#f59e0b" fillOpacity="0.2" stroke="#f59e0b" strokeWidth="1.5" />

            {/* Supported Coped Beam */}
            <path
              d="M 255 110 L 585 110 L 585 270 L 255 270 L 255 256 L 275 256 L 275 124 L 255 124 Z"
              fill="#0d233a"
              stroke="#7dd3fc"
              strokeWidth="1.5"
            />
            <line x1="275" y1="124" x2="585" y2="124" stroke="#38bdf8" strokeWidth="1.1" />
            <line x1="275" y1="256" x2="585" y2="256" stroke="#38bdf8" strokeWidth="1.1" />

            {/* 4 Vertical Bolt Holes on Fin Plate */}
            {[146, 176, 206, 236].map((by) => (
              <g key={by}>
                <circle cx="292" cy={by} r="6.5" fill="#06101b" stroke="#fbbf24" strokeWidth="1.8" />
                <line x1="282" y1={by} x2="302" y2={by} stroke="#fbbf24" strokeWidth="0.8" />
              </g>
            ))}

            {showWelds && (
              <g stroke="#34d399" strokeWidth="1" fill="none">
                <polyline points="235,165 205,140 165,140" />
                <text x="64" y="138" fill="#34d399" fontSize="9" fontFamily="monospace" stroke="none">
                  8 CFW DUAL SIDE
                </text>
              </g>
            )}

            {showMarks && (
              <g fontFamily="monospace" fontSize="9.5">
                <text x="438" y="195" fill="#38bdf8">SECONDARY BEAM (310UB40.4)</text>
                <text x="275" y="96" fill="#fbbf24">12mm FIN PLATE • 4x M20 8.8/S</text>
                <text x="335" y="146" fill="#94a3b8">15mm ERECTION GAP</text>
              </g>
            )}

            {showDimensions && (
              <g stroke="#38bdf8" strokeWidth="0.9" fontFamily="monospace" fontSize="9" fill="#7dd3fc">
                <line x1="235" y1="300" x2="292" y2="300" markerStart="url(#dimArrow)" markerEnd="url(#dimArrow)" />
                <text x="242" y="314" stroke="none">57 EDGE/GAUGE</text>
                <line x1="336" y1="146" x2="336" y2="236" markerStart="url(#dimArrow)" markerEnd="url(#dimArrow)" />
                <text x="344" y="195" stroke="none">3 @ 75 = 225</text>
              </g>
            )}
          </g>
        )}

        {/* VARIANT 4: SEISMIC EBF / GUSSET BRACING */}
        {normalizedVariant === "braced" && (
          <g>
            {/* Column */}
            <rect x="145" y="45" width="66" height="305" fill="#0d233a" stroke="#7dd3fc" strokeWidth="1.6" />
            <line x1="156" y1="45" x2="156" y2="350" stroke="#38bdf8" strokeWidth="1.1" />
            <line x1="200" y1="45" x2="200" y2="350" stroke="#38bdf8" strokeWidth="1.1" />

            {/* Collector Beam + EBF Link */}
            <rect x="211" y="95" width="375" height="72" fill="#0d233a" stroke="#7dd3fc" strokeWidth="1.6" />
            {/* Bolted Link Splice Plates */}
            <rect x="335" y="90" width="12" height="82" fill="#f59e0b" fillOpacity="0.25" stroke="#f59e0b" strokeWidth="1.4" />
            <rect x="465" y="90" width="12" height="82" fill="#f59e0b" fillOpacity="0.25" stroke="#f59e0b" strokeWidth="1.4" />
            {/* Link Web Stiffeners */}
            {[372, 405, 438].map((sx) => (
              <rect key={sx} x={sx} y="102" width="6" height="58" fill="#38bdf8" fillOpacity="0.35" stroke="#7dd3fc" strokeWidth="1" />
            ))}

            {/* Gusset Plate at Node */}
            <polygon
              points="211,167 345,167 345,235 268,295 211,295"
              fill="#f59e0b"
              fillOpacity="0.18"
              stroke="#f59e0b"
              strokeWidth="1.6"
            />

            {/* Diagonal SHS Brace */}
            <polygon
              points="268,215 470,340 520,340 315,195"
              fill="#112b46"
              stroke="#7dd3fc"
              strokeWidth="1.6"
            />
            {/* Work Point Crosshair */}
            <circle cx="178" cy="131" r="8" fill="none" stroke="#34d399" strokeWidth="1.2" />

            {showWelds && (
              <g stroke="#34d399" strokeWidth="1" fill="none">
                <polyline points="295,212 375,260 430,260" />
                <text x="434" y="263" fill="#34d399" fontSize="9" fontFamily="monospace" stroke="none">
                  SLOTTED SHS WELD (CAT SP)
                </text>
              </g>
            )}

            {showMarks && (
              <g fontFamily="monospace" fontSize="9.5">
                <text x="352" y="76" fill="#fbbf24">EL-01 REMOVABLE EBF ACTIVE LINK</text>
                <text x="218" y="318" fill="#fbbf24">GS-16 (PL 20mm GUSSET • 2t YIELD LINE)</text>
                <text x="495" y="315" fill="#38bdf8">BR-04 (200x200x12.5SHS)</text>
              </g>
            )}

            {showDimensions && (
              <g stroke="#38bdf8" strokeWidth="0.9" fontFamily="monospace" fontSize="9" fill="#7dd3fc">
                <line x1="341" y1="60" x2="471" y2="60" markerStart="url(#dimArrow)" markerEnd="url(#dimArrow)" />
                <text x="378" y="54" stroke="none">1150 LINK</text>
              </g>
            )}
          </g>
        )}

        {/* VARIANT 5: TRUSS / MEZZANINE / CRANE / BASE PLATE / ARCHITECTURAL */}
        {(normalizedVariant === "truss" ||
          normalizedVariant === "mezzanine" ||
          normalizedVariant === "crane" ||
          normalizedVariant === "base-plate" ||
          normalizedVariant === "floorplan" ||
          normalizedVariant === "elevation") && (
          <g>
            {normalizedVariant === "base-plate" ? (
              <g>
                {/* Concrete Pedestal */}
                <rect x="170" y="275" width="380" height="75" fill="#0b1d2e" stroke="#64748b" strokeDasharray="6 3" strokeWidth="1.4" />
                {/* Grout Pad */}
                <rect x="225" y="260" width="270" height="15" fill="#34d399" fillOpacity="0.16" stroke="#34d399" strokeWidth="1" />
                {/* Heavy Base Plate */}
                <rect x="230" y="236" width="260" height="24" fill="#f59e0b" fillOpacity="0.25" stroke="#f59e0b" strokeWidth="1.7" />
                {/* Column */}
                <rect x="295" y="65" width="130" height="171" fill="#0d233a" stroke="#7dd3fc" strokeWidth="1.6" />
                <line x1="312" y1="65" x2="312" y2="236" stroke="#38bdf8" strokeWidth="1.2" />
                <line x1="408" y1="65" x2="408" y2="236" stroke="#38bdf8" strokeWidth="1.2" />
                {/* Anchor Bolts */}
                {[255, 465].map((ax) => (
                  <g key={ax}>
                    <rect x={ax - 5} y="218" width="10" height="115" fill="#fbbf24" fillOpacity="0.7" stroke="#fbbf24" strokeWidth="1" />
                    <rect x={ax - 11} y="226" width="22" height="7" fill="#fbbf24" />
                  </g>
                ))}
                {/* Shear Key */}
                <rect x="348" y="260" width="24" height="44" fill="#38bdf8" fillOpacity="0.3" stroke="#7dd3fc" strokeWidth="1.2" />
                {showMarks && (
                  <g fontFamily="monospace" fontSize="9.5">
                    <text x="455" y="145" fill="#38bdf8">COLUMN 310UC118</text>
                    <text x="505" y="246" fill="#fbbf24">BP 40x600x600</text>
                    <text x="505" y="272" fill="#34d399">30mm NON-SHRINK GROUT</text>
                    <text x="495" y="305" fill="#fbbf24">4x M30 ANCHOR RODS</text>
                  </g>
                )}
              </g>
            ) : normalizedVariant === "truss" ? (
              <g>
                {/* Top & Bottom Chords */}
                <rect x="75" y="90" width="560" height="32" fill="#0d233a" stroke="#7dd3fc" strokeWidth="1.6" />
                <rect x="75" y="260" width="560" height="32" fill="#0d233a" stroke="#7dd3fc" strokeWidth="1.6" />
                {/* Chord Splice Plate */}
                <rect x="330" y="84" width="76" height="44" fill="#f59e0b" fillOpacity="0.24" stroke="#f59e0b" strokeWidth="1.5" />
                {/* Diagonals */}
                <polygon points="145,260 175,260 285,122 255,122" fill="#112b46" stroke="#7dd3fc" strokeWidth="1.4" />
                <polygon points="365,122 395,122 505,260 475,260" fill="#112b46" stroke="#7dd3fc" strokeWidth="1.4" />
                {/* Gusset at Top Node */}
                <polygon points="245,122 415,122 390,170 270,170" fill="#f59e0b" fillOpacity="0.18" stroke="#f59e0b" strokeWidth="1.4" />
                {/* Bolts on Splice */}
                {[345, 368, 391].map((bx) => (
                  <g key={bx}>
                    <circle cx={bx} cy="100" r="3.5" fill="#fbbf24" />
                    <circle cx={bx} cy="112" r="3.5" fill="#fbbf24" />
                  </g>
                ))}
                {showMarks && (
                  <g fontFamily="monospace" fontSize="9.5">
                    <text x="90" y="76" fill="#38bdf8">TC-1 TOP CHORD (W12x58)</text>
                    <text x="415" y="76" fill="#fbbf24">SP-8 BOLTED CHORD SPLICE</text>
                    <text x="465" y="200" fill="#38bdf8">TD-4 (2L4x4x3/8)</text>
                  </g>
                )}
              </g>
            ) : normalizedVariant === "floorplan" ? (
              <g>
                {/* Structural Grid Lines A-D / 1-3 */}
                {showGrid && (
                  <g stroke="#38bdf8" strokeOpacity="0.3" strokeDasharray="6 4" strokeWidth="0.9">
                    {[120, 260, 410, 560].map((gx, i) => (
                      <g key={gx}>
                        <line x1={gx} y1="35" x2={gx} y2="335" />
                        <circle cx={gx} cy="30" r="9" fill="#071320" stroke="#38bdf8" strokeWidth="1" />
                        <text x={gx - 3} y="33" fill="#38bdf8" fontFamily="monospace" fontSize="8.5" stroke="none">
                          {["A", "B", "C", "D"][i]}
                        </text>
                      </g>
                    ))}
                    {[75, 195, 305].map((gy, i) => (
                      <g key={gy}>
                        <line x1="85" y1={gy} x2="600" y2={gy} />
                        <circle cx="72" cy={gy} r="9" fill="#071320" stroke="#38bdf8" strokeWidth="1" />
                        <text x="69" y={gy + 3} fill="#38bdf8" fontFamily="monospace" fontSize="8.5" stroke="none">
                          {i + 1}
                        </text>
                      </g>
                    ))}
                  </g>
                )}

                {/* Exterior Residential Walls */}
                <rect x="120" y="75" width="440" height="230" fill="#0b1d2e" fillOpacity="0.65" stroke="#7dd3fc" strokeWidth="2.8" />

                {/* Interior Partition Walls */}
                <line x1="260" y1="75" x2="260" y2="195" stroke="#7dd3fc" strokeWidth="1.6" />
                <line x1="410" y1="75" x2="410" y2="305" stroke="#7dd3fc" strokeWidth="1.6" />
                <line x1="120" y1="195" x2="410" y2="195" stroke="#7dd3fc" strokeWidth="1.6" />

                {/* Staircase Core */}
                <rect x="275" y="85" width="120" height="54" fill="#0e263d" stroke="#38bdf8" strokeWidth="1" />
                {[290, 305, 320, 335, 350, 365, 380].map((sx) => (
                  <line key={sx} x1={sx} y1="85" x2={sx} y2="139" stroke="#38bdf8" strokeOpacity="0.7" strokeWidth="0.9" />
                ))}

                {/* Door Swing Arcs */}
                <path d="M 260 165 A 22 22 0 0 1 282 143" fill="none" stroke="#34d399" strokeWidth="1" strokeDasharray="3 2" />
                <path d="M 410 235 A 24 24 0 0 0 434 259" fill="none" stroke="#34d399" strokeWidth="1" strokeDasharray="3 2" />

                {/* Structural Columns (C1-C12) */}
                {[120, 260, 410, 560].map((cx) =>
                  [75, 195, 305].map((cy) => (
                    <rect
                      key={`${cx}-${cy}`}
                      x={cx - 6}
                      y={cy - 6}
                      width="12"
                      height="12"
                      fill="#fbbf24"
                      stroke="#071320"
                      strokeWidth="1"
                    />
                  ))
                )}

                {showMarks && (
                  <g fontFamily="monospace" fontSize="9">
                    <text x="145" y="138" fill="#e2e8f0">MASTER BED</text>
                    <text x="145" y="152" fill="#38bdf8">4.2m x 3.6m</text>
                    <text x="295" y="168" fill="#e2e8f0">STAIR &amp; FOYER</text>
                    <text x="180" y="252" fill="#e2e8f0">LIVING &amp; DINING HALL</text>
                    <text x="180" y="266" fill="#38bdf8">8.4m x 3.8m</text>
                    <text x="445" y="138" fill="#e2e8f0">BEDROOM 02</text>
                    <text x="445" y="245" fill="#e2e8f0">KITCHEN &amp; UTILITY</text>
                    <text x="128" y="64" fill="#fbbf24">COL GRID 230x450 TYP</text>
                  </g>
                )}

                {showDimensions && (
                  <g stroke="#38bdf8" strokeWidth="0.9" fontFamily="monospace" fontSize="8.5" fill="#7dd3fc">
                    <line x1="120" y1="325" x2="560" y2="325" markerStart="url(#dimArrow)" markerEnd="url(#dimArrow)" />
                    <text x="255" y="337" stroke="none">OVERALL SPAN 12,800 mm</text>
                  </g>
                )}
              </g>
            ) : normalizedVariant === "elevation" ? (
              <g>
                {/* Left Side: Orthographic Front Elevation */}
                <line x1="45" y1="295" x2="395" y2="295" stroke="#64748b" strokeWidth="1.4" />
                {/* Ground & First Floor Massing */}
                <rect x="85" y="195" width="270" height="100" fill="#0d233a" stroke="#7dd3fc" strokeWidth="1.6" />
                <rect x="105" y="102" width="230" height="93" fill="#102c48" stroke="#7dd3fc" strokeWidth="1.6" />
                {/* Cantilever Roof Canopy & Louvers */}
                <polygon points="88,102 355,102 342,84 100,84" fill="#153759" stroke="#f59e0b" strokeWidth="1.5" />
                {/* Glazing Openings */}
                <rect x="115" y="215" width="90" height="80" fill="#071726" stroke="#38bdf8" strokeWidth="1.2" />
                <rect x="235" y="218" width="90" height="52" fill="#071726" stroke="#38bdf8" strokeWidth="1.2" />
                <rect x="130" y="122" width="110" height="52" fill="#071726" stroke="#38bdf8" strokeWidth="1.2" />
                {/* Balcony Railing */}
                <rect x="248" y="162" width="88" height="33" fill="none" stroke="#fbbf24" strokeWidth="1.2" />

                {/* Elevation Datum Markers */}
                {showDimensions && (
                  <g stroke="#34d399" strokeWidth="0.8" fontFamily="monospace" fontSize="8" fill="#34d399">
                    <line x1="50" y1="295" x2="85" y2="295" strokeDasharray="3 2" />
                    <text x="36" y="290" stroke="none">FFL +0.45</text>
                    <line x1="50" y1="195" x2="105" y2="195" strokeDasharray="3 2" />
                    <text x="36" y="190" stroke="none">FFL +3.65</text>
                    <line x1="50" y1="84" x2="100" y2="84" strokeDasharray="3 2" />
                    <text x="36" y="79" stroke="none">TOP +7.20</text>
                  </g>
                )}

                {/* Right Side: Architectural 3D Isometric Wireframe */}
                <g transform="translate(450, 92)">
                  <polygon points="90,0 190,42 190,152 90,110" fill="#0d233a" stroke="#7dd3fc" strokeWidth="1.5" />
                  <polygon points="90,0 0,42 0,152 90,110" fill="#091a2c" stroke="#38bdf8" strokeWidth="1.5" />
                  <polygon points="90,0 190,42 100,84 0,42" fill="#133354" stroke="#f59e0b" strokeWidth="1.4" />
                  <line x1="0" y1="98" x2="90" y2="56" stroke="#38bdf8" strokeDasharray="4 2" strokeWidth="1" />
                  <line x1="90" y1="56" x2="190" y2="98" stroke="#38bdf8" strokeDasharray="4 2" strokeWidth="1" />
                  {/* Isometric Window Highlights */}
                  <polygon points="24,65 68,45 68,80 24,100" fill="#38bdf8" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="1" />
                  <polygon points="116,45 162,65 162,102 116,82" fill="#38bdf8" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="1" />
                </g>

                {showMarks && (
                  <g fontFamily="monospace" fontSize="9">
                    <text x="128" y="64" fill="#38bdf8">FRONT BUILDING ELEVATION</text>
                    <text x="468" y="64" fill="#fbbf24">3D ARCHITECTURAL ISOMETRIC VIEW</text>
                  </g>
                )}
              </g>
            ) : (
              <g>
                {/* Mezzanine / Cantilever Box Girder */}
                <rect x="140" y="55" width="76" height="285" fill="#0d233a" stroke="#7dd3fc" strokeWidth="1.6" />
                <polygon
                  points="216,110 595,145 595,195 216,225"
                  fill="#0d233a"
                  stroke="#7dd3fc"
                  strokeWidth="1.6"
                />
                {/* Knife Plate Splice */}
                <rect x="385" y="120" width="80" height="84" fill="#f59e0b" fillOpacity="0.22" stroke="#f59e0b" strokeWidth="1.5" />
                {[405, 425, 445].map((bx) => (
                  <g key={bx}>
                    <circle cx={bx} cy="145" r="4" fill="#fbbf24" />
                    <circle cx={bx} cy="178" r="4" fill="#fbbf24" />
                  </g>
                ))}
                {showMarks && (
                  <g fontFamily="monospace" fontSize="9.5">
                    <text x="235" y="96" fill="#38bdf8">{sheetTitle}</text>
                    <text x="382" y="228" fill="#fbbf24">BOLTED KNIFE / SPLICE PLATE</text>
                  </g>
                )}
              </g>
            )}
          </g>
        )}

        {/* Authentic CAD Title Block in Bottom-Right */}
        <g transform="translate(416, 342)">
          <rect
            x="0"
            y="0"
            width="290"
            height="64"
            fill="#071320"
            stroke="#38bdf8"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
          <line x1="0" y1="22" x2="290" y2="22" stroke="#38bdf8" strokeOpacity="0.35" />
          <line x1="0" y1="43" x2="290" y2="43" stroke="#38bdf8" strokeOpacity="0.35" />
          <line x1="186" y1="22" x2="186" y2="64" stroke="#38bdf8" strokeOpacity="0.35" />
          <text x="8" y="14" fill="#e2e8f0" fontFamily="monospace" fontSize="8" fontWeight="bold">
            {sheetTitle.slice(0, 48)}
          </text>
          <text x="8" y="36" fill="#38bdf8" fontFamily="monospace" fontSize="8">
            STD: {standardLabel}
          </text>
          <text x="192" y="36" fill="#fbbf24" fontFamily="monospace" fontSize="8">
            SCALE: {scale}
          </text>
          <text x="8" y="56" fill="#94a3b8" fontFamily="monospace" fontSize="8">
            DETAILER: SANJEEV (TEKLA)
          </text>
          <text x="192" y="56" fill="#34d399" fontFamily="monospace" fontSize="8">
            {code}
          </text>
        </g>
      </svg>
    </div>
  );
}
