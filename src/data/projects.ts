import { StandardCode } from "./sanjeev";

export type ProjectStandard = StandardCode | "ARCH";

export type ProjectCategory =
  | "Industrial"
  | "Commercial"
  | "Seismic / Braced"
  | "Pipe Rack / Truss"
  | "Architectural & 3D";

export interface BomRow {
  mark: string;
  profile: string;
  grade: string;
  qty: number;
  length: string;
  finish: string;
}

export interface ProjectPackage {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  standard: ProjectStandard;
  standardLabel: string;
  category: ProjectCategory;
  scopeSummary: string;
  modelingHighlights: string[];
  deliverables: string[];
  connectionTypes: string[];
  primaryProfiles: string[];
  boltSpec: string;
  weldSpec: string;
  drawingType:
    | "portal"
    | "moment"
    | "truss"
    | "braced"
    | "mezzanine"
    | "crane"
    | "floorplan"
    | "elevation";
  drawingSheetTitle: string;
  drawingScale: string;
  bom: BomRow[];
}

export const PROJECT_PACKAGES: ProjectPackage[] = [
  {
    id: "industrial-portal-crane",
    code: "PRJ-AUS-101",
    title: "Industrial Portal Frame & Crane Runway",
    subtitle: "Heavy Logistics & Fabrication Shed — Australian Standard Package",
    standard: "AUS",
    standardLabel: "AS 4100 / AS 1100",
    category: "Industrial",
    scopeSummary:
      "Complete 3D Tekla Structures model, haunched portal knee connections, crane runway corbels, and full shop/erection drawing package for an industrial facility.",
    modelingHighlights: [
      "Tapered welded haunches at eaves and apex moment connections with bolted splice plates.",
      "Crane runway girders with surge-beam brackets, rail clips, and end-stop assemblies.",
      "Roof & wall girts, fly-braces, bridging, and tension-rod cross bracing coordinated for cladding.",
    ],
    deliverables: [
      "GA Erection Plans & Elevations",
      "Anchor Bolt Setting Layout",
      "Assembly & Single-Part Shop Drawings",
      "NC1 / DSTV & Bolt Schedule",
    ],
    connectionTypes: [
      "Haunched Moment Knee (8.8/TB)",
      "Crane Corbel Bracket",
      "Apex Bolted End-Plate",
      "Roof/Wall Rod Bracing",
    ],
    primaryProfiles: ["460UB82.1", "530UB92.4", "250UC72.9", "200PFC"],
    boltSpec: "AS/NZS 1252 M24 8.8/TB & M20 8.8/S",
    weldSpec: "AS/NZS 1554.1 SP / GP Fillet & Butt Welds",
    drawingType: "portal",
    drawingSheetTitle: "PORTAL EAVE HAUNCH & CRANE CORBEL DETAIL",
    drawingScale: "1:10 / 1:50",
    bom: [
      { mark: "C101", profile: "530UB92.4", grade: "Gr. 300PLUS", qty: 16, length: "9,850 mm", finish: "Zinc Phosphate" },
      { mark: "R201", profile: "460UB82.1", grade: "Gr. 300PLUS", qty: 16, length: "14,200 mm", finish: "Zinc Phosphate" },
      { mark: "CB12", profile: "310UC118", grade: "Gr. 300PLUS", qty: 14, length: "6,000 mm", finish: "HDG" },
      { mark: "PL-25", profile: "PL 25x320", grade: "Gr. 250", qty: 32, length: "1,120 mm", finish: "Zinc Phosphate" },
    ],
  },
  {
    id: "commercial-moment-frame",
    code: "PRJ-AISC-204",
    title: "Multi-Story Commercial Moment Frame",
    subtitle: "Composite Steel Office Core & Architectural Canopy — AISC Package",
    standard: "AISC",
    standardLabel: "AISC 360 / 303 / AWS D1.1",
    category: "Commercial",
    scopeSummary:
      "Multi-tier 3D steel BIM modeling incorporating composite floor beams, moment connections, column splices, slab-edge bent plates, and architectural stair framing.",
    modelingHighlights: [
      "Extended 8-bolt moment end-plates with column continuity stiffeners and web doubler plates.",
      "Shear-tab infill beams modeled with camber callouts and shear stud distribution notes.",
      "Coordinated slab pour stops, elevator divider beams, and roof mechanical dunnage frames.",
    ],
    deliverables: [
      "Erection Plans & Column Splices",
      "Shop Assembly & Single-Part Sheets",
      "KISS & DSTV Fabrication Files",
      "Field Bolt & Embed Lists",
    ],
    connectionTypes: [
      "8-Bolt Moment End-Plate",
      "Bolted Column Splice",
      "Single-Plate Shear Tab",
      "Pour Stop Bent Plates",
    ],
    primaryProfiles: ["W14x90", "W24x68", "W18x35", "HSS8x8x3/8"],
    boltSpec: "ASTM F3125 Gr. A490-SC & A325-N (3/4\" & 1\")",
    weldSpec: "AWS D1.1 Demand-Critical CJP & Fillet Welds",
    drawingType: "moment",
    drawingSheetTitle: "GRID B2 — EXTENDED 8-BOLT MOMENT CONNECTION",
    drawingScale: "1\" = 1'-0\"",
    bom: [
      { mark: "C1A", profile: "W14x90", grade: "ASTM A992", qty: 12, length: "28'-6 1/2\"", finish: "SSPC-SP6" },
      { mark: "B204", profile: "W24x68", grade: "ASTM A992", qty: 24, length: "29'-10 3/4\"", finish: "Primer" },
      { mark: "B112", profile: "W18x35", grade: "ASTM A992", qty: 48, length: "24'-4 1/8\"", finish: "Uncoated" },
      { mark: "EP-1", profile: "PL 1 1/4\"x12\"", grade: "ASTM A572-50", qty: 48, length: "3'-2\"", finish: "Primer" },
    ],
  },
  {
    id: "seismic-ebf-braced",
    code: "PRJ-NZS-302",
    title: "Seismic Eccentrically Braced Frame (EBF)",
    subtitle: "High-Seismic Multi-Bay Structure — New Zealand Standard Package",
    standard: "NZS",
    standardLabel: "NZS 3404 / AS/NZS 5131",
    category: "Seismic / Braced",
    scopeSummary:
      "Detailed Tekla steelwork package engineered for seismic ductility with replaceable active shear links, collector beams, and heavy gusseted bracing joints.",
    modelingHighlights: [
      "Bolted removable EBF active links detailed with intermediate web stiffeners and tight flange tolerances.",
      "Work-point concentric brace gusset connections respecting 2t yield-line clearance.",
      "Strict weld traceability callouts aligned with Construction Category CC3 & AS/NZS 1554.1 SP.",
    ],
    deliverables: [
      "Seismic Erection & Elevation Drawings",
      "CC3 Traceability Assembly Sheets",
      "Replaceable Link Shop Details",
      "Full Bolt & NDT Weld Summary",
    ],
    connectionTypes: [
      "Bolted EBF Active Link",
      "Concentric Gusset Joint",
      "Heavy Column Base Plate",
      "Collector Splice Plate",
    ],
    primaryProfiles: ["310UC118", "360UB56.7", "200x200x12.5SHS", "WB Welded Link"],
    boltSpec: "AS/NZS 1252 M24 / M30 Class 8.8/TB & 10.9",
    weldSpec: "AS/NZS 1554.1 Category SP Full Penetration",
    drawingType: "braced",
    drawingSheetTitle: "SEISMIC EBF LINK & BRACE GUSSET NODE",
    drawingScale: "1:10",
    bom: [
      { mark: "EL-01", profile: "360UB56.7 (Mod)", grade: "Gr. 300L0", qty: 8, length: "1,150 mm", finish: "Inorganic Zinc" },
      { mark: "BR-04", profile: "200x200x12.5SHS", grade: "C350L0", qty: 16, length: "5,420 mm", finish: "Inorganic Zinc" },
      { mark: "C301", profile: "310UC118", grade: "Gr. 300L0", qty: 10, length: "11,600 mm", finish: "Inorganic Zinc" },
      { mark: "GS-16", profile: "PL 20x540", grade: "Gr. 350L0", qty: 32, length: "780 mm", finish: "Inorganic Zinc" },
    ],
  },
  {
    id: "process-pipe-rack",
    code: "PRJ-AISC-409",
    title: "Modular Pipe Rack & Conveyor Truss",
    subtitle: "Industrial Process Corridor — AISC Multi-Module Detailing",
    standard: "AISC",
    standardLabel: "AISC 360 / AWS D1.1",
    category: "Pipe Rack / Truss",
    scopeSummary:
      "3D modeling and fabrication detailing of modular multi-tier steel pipe rack bents, longitudinal strut beams, vertical bracing, and overhead utility truss bridges.",
    modelingHighlights: [
      "38m clear-span Warren truss bridge modeled with exact camber offsets and gusseted chord splices.",
      "Modular transportable pipe rack bents segmented with field-bolted splice connections.",
      "Integrated pipe shoe guide plates, cable-tray outriggers, and maintenance walkways.",
    ],
    deliverables: [
      "Module Assembly & Splice Drawings",
      "Truss Camber & Match-Mark Diagrams",
      "DXF Gusset Profiles & NC1",
      "Hot-Dip Galvanized Vent-Hole Details",
    ],
    connectionTypes: [
      "Truss Chord Bolted Splice",
      "Double-Angle Clip Joint",
      "Modular Bent Field Splice",
      "Galvanizing Drain/Vent Detail",
    ],
    primaryProfiles: ["W12x58", "W10x33", "WT6x20", "L4x4x3/8"],
    boltSpec: "ASTM F3125 Gr. A325-X (3/4\" Galvanized)",
    weldSpec: "AWS D1.1 Seal Welded for Galvanizing",
    drawingType: "truss",
    drawingSheetTitle: "LONG-SPAN WARREN TRUSS NODE & CHORD SPLICE",
    drawingScale: "1 1/2\" = 1'-0\"",
    bom: [
      { mark: "TC-1", profile: "W12x58", grade: "ASTM A992", qty: 16, length: "36'-0\"", finish: "HDG ASTM A123" },
      { mark: "TD-4", profile: "2L4x4x3/8", grade: "ASTM A36", qty: 64, length: "11'-4 1/2\"", finish: "HDG ASTM A123" },
      { mark: "PR-B1", profile: "W10x33", grade: "ASTM A992", qty: 36, length: "19'-8\"", finish: "HDG ASTM A123" },
      { mark: "SP-8", profile: "PL 5/8\"x10\"", grade: "ASTM A36", qty: 32, length: "2'-4\"", finish: "HDG ASTM A123" },
    ],
  },
  {
    id: "mezzanine-stair-core",
    code: "PRJ-AUS-515",
    title: "Industrial Mezzanine, Platforms & Stair Tower",
    subtitle: "Multi-Level Access Steelwork — Australian Standard Package",
    standard: "AUS",
    standardLabel: "AS 4100 / AS 1657",
    category: "Industrial",
    scopeSummary:
      "Secondary structural steelwork package covering heavy-duty storage mezzanine framing, AS 1657 industrial stair stringers, perforated treads, and modular handrails.",
    modelingHighlights: [
      "Detailed PFC channel stair stringers, folded tread cleats, and compliant landing transitions.",
      "Fin-plate secondary joists framed flush-top for steel grating and checkerplate flooring.",
      "Coordinated stanchion kickplates, knee rails, and removable forklift safety pallet gates.",
    ],
    deliverables: [
      "Mezzanine & Stair GA Plans",
      "Stringer & Handrail Fabrication Sheets",
      "Grating Cutout Layouts",
      "Fastener & Anchor Schedule",
    ],
    connectionTypes: [
      "Flush-Top Coped Fin Plate",
      "PFC Stair Stringer Lug",
      "Base-Plated Handrail Stanchion",
      "Angle Knee Bracing",
    ],
    primaryProfiles: ["310UB40.4", "200UC46.2", "250PFC", "EA75x75x6"],
    boltSpec: "AS/NZS 1252 M16 & M20 8.8/S Galvanized",
    weldSpec: "AS/NZS 1554.1 GP Continuous Fillet Welds",
    drawingType: "mezzanine",
    drawingSheetTitle: "MEZZANINE FLUSH BEAM & STAIR STRINGER",
    drawingScale: "1:10 / 1:25",
    bom: [
      { mark: "MB-10", profile: "310UB40.4", grade: "Gr. 300PLUS", qty: 22, length: "7,400 mm", finish: "HDG" },
      { mark: "ST-01", profile: "250PFC", grade: "Gr. 300PLUS", qty: 8, length: "5,180 mm", finish: "HDG" },
      { mark: "MC-04", profile: "200UC46.2", grade: "Gr. 300PLUS", qty: 18, length: "4,200 mm", finish: "HDG" },
      { mark: "HR-12", profile: "48.3x3.2CHS", grade: "C350", qty: 44, length: "3,000 mm", finish: "HDG" },
    ],
  },
  {
    id: "canopy-space-truss",
    code: "PRJ-NZS-608",
    title: "Long-Span Cantilever Canopy & Transfer Truss",
    subtitle: "Civic Transit Terminal Roof Structure — New Zealand Standard",
    standard: "NZS",
    standardLabel: "NZS 3404 / AS/NZS 1163",
    category: "Pipe Rack / Truss",
    scopeSummary:
      "Architectural exposed structural steel (AESS) truss and cantilever rafter modeling with concealed knife-plate splices and tight weld profile specifications.",
    modelingHighlights: [
      "Tapered box-girder cantilevers with internal diaphragm stiffeners and concealed bolted splices.",
      "CHS/SHS diagonal truss web members detailed with mitered ends and end-cap seal plates.",
      "Architectural grid coordination maintaining clean sightlines and drainage fall across purlins.",
    ],
    deliverables: [
      "AESS Fabrication & Grind-Flush Notes",
      "Erection Sequence & Temporary Prop Plan",
      "CNC Plate Nesting & Profiles",
      "Complete MTO & Assembly Book",
    ],
    connectionTypes: [
      "Concealed Knife-Plate Splice",
      "Box Girder Diaphragm Node",
      "Pin-Connected Tension Rod",
      "CHS Mitered Saddle Joint",
    ],
    primaryProfiles: ["350x250x10RHS", "219.1x8.2CHS", "610UB125", "Built-Up Box"],
    boltSpec: "AS/NZS 1252 M24 8.8/TB & Stainless Pin Sets",
    weldSpec: "AS/NZS 1554.1 SP Grind-Flush AESS Category",
    drawingType: "crane",
    drawingSheetTitle: "CANTILEVER BOX GIRDER & KNIFE-PLATE SPLICE",
    drawingScale: "1:10",
    bom: [
      { mark: "CG-01", profile: "Box 600x300x16", grade: "Gr. 350L0", qty: 10, length: "12,400 mm", finish: "2-Pack Epoxy" },
      { mark: "TR-14", profile: "219.1x8.2CHS", grade: "C350L0", qty: 28, length: "4,850 mm", finish: "2-Pack Epoxy" },
      { mark: "KP-08", profile: "PL 32x420", grade: "Gr. 350L0", qty: 20, length: "860 mm", finish: "2-Pack Epoxy" },
      { mark: "PR-22", profile: "250x150x6RHS", grade: "C350L0", qty: 30, length: "8,000 mm", finish: "2-Pack Epoxy" },
    ],
  },
  {
    id: "residential-plan-column-layout",
    code: "PRJ-ARCH-701",
    title: "Residential Home Plan & Column Structural Layout",
    subtitle: "2D Floor Plan, Interior Zoning & Structural Grid — Architectural Package",
    standard: "ARCH",
    standardLabel: "Architectural & Civil",
    category: "Architectural & 3D",
    scopeSummary:
      "Integrated 2D residential home planning, interior furniture layout optimization, and coordinated column-and-beam structural layout ready for site execution.",
    modelingHighlights: [
      "Dimensioned ground & first floor 2D architectural plans with door/window schedules and room clearances.",
      "Coordinated RCC/composite column centerline grid (C1–C12) aligned cleanly within partition walls.",
      "Interior layout planning balancing living, kitchen, dining, stair circulation, and daylighting.",
    ],
    deliverables: [
      "2D Residential Floor Plans",
      "Column & Centerline Layout",
      "Interior Furniture Layout",
      "Plinth & Slab Framing Notes",
    ],
    connectionTypes: [
      "Column Grid Alignment",
      "Staircase Waist Slab & Landing",
      "Cantilever Balcony Slab",
      "Partition Wall Integration",
    ],
    primaryProfiles: ["COL 230x450", "PB 230x380", "230mm Ext. Wall", "115mm Partition"],
    boltSpec: "Site Anchor Dowels & Rebar Lap Schedule",
    weldSpec: "Architectural CAD Layering & Grid Standards",
    drawingType: "floorplan",
    drawingSheetTitle: "RESIDENTIAL 2D FLOOR PLAN & COLUMN GRID",
    drawingScale: "1:100",
    bom: [
      { mark: "COL-A", profile: "230x450 Column", grade: "M25 / Fe500", qty: 12, length: "3,200 mm", finish: "Fair-Face Plastered" },
      { mark: "PB-01", profile: "230x380 Plinth Beam", grade: "M25 / Fe500", qty: 14, length: "4,500 mm", finish: "DPC Treated" },
      { mark: "DR-01", profile: "D1 Main Entry 1200x2100", grade: "Teak / Timber", qty: 2, length: "2,100 mm", finish: "Matte Polish" },
      { mark: "WN-02", profile: "W2 Sliding Glazing 1800x1500", grade: "Aluminum / Toughened", qty: 6, length: "1,800 mm", finish: "Powder Coated" },
    ],
  },
  {
    id: "residential-3d-elevation-iso",
    code: "PRJ-ARCH-702",
    title: "3D Home Modelling, Elevations & Isometric Cutaway",
    subtitle: "Architectural Visualization, Facade Elevations & 3D Massing Package",
    standard: "ARCH",
    standardLabel: "3D Arch & Visualization",
    category: "Architectural & 3D",
    scopeSummary:
      "Full 3D residential building model featuring orthographic building elevations, architectural isometric cutaway views, and visual facade presentation renders.",
    modelingHighlights: [
      "Detailed 3D residential model incorporating floor levels, cantilevered canopies, pergolas, and roof slopes.",
      "Annotated front and side building elevations with FFL datum heights, sill/lintel lines, and facade materials.",
      "Architectural isometric cutaway view illustrating vertical staircase connectivity and interior room volumes.",
    ],
    deliverables: [
      "3D Home BIM / CAD Model",
      "Front & Side Elevations",
      "Architectural Isometric Views",
      "3D Visualization Presentation",
    ],
    connectionTypes: [
      "FFL Datum & Parapet Alignment",
      "Cantilever Shade Projection",
      "Curtain Glazing Mullion Grid",
      "Roof Eave & Gutter Profile",
    ],
    primaryProfiles: ["FFL +0.45m", "FFL +3.65m", "ROOF +6.85m", "PARAPET +7.60m"],
    boltSpec: "Facade Louver & Pergola Bracket Anchors",
    weldSpec: "Architectural 3D Material & Lighting Massing",
    drawingType: "elevation",
    drawingSheetTitle: "BUILDING ELEVATION & 3D ISOMETRIC MASSING",
    drawingScale: "1:50 / ISO",
    bom: [
      { mark: "ELV-F", profile: "Front Facade Assembly", grade: "AESS / Cladding", qty: 1, length: "12,200 mm", finish: "Textured Stucco + Timber" },
      { mark: "PRG-1", profile: "Steel Shade Louvers", grade: "SHS 100x50x3.2", qty: 16, length: "3,400 mm", finish: "Charcoal Powder Coat" },
      { mark: "GLZ-1", profile: "Corner Window Frame", grade: "Double Glazed", qty: 4, length: "2,400 mm", finish: "Anodized Bronze" },
      { mark: "STR-1", profile: "Feature Staircase", grade: "Steel Stringer + Wood", qty: 1, length: "3,200 mm Rise", finish: "Matte Black + Oak" },
    ],
  },
];
