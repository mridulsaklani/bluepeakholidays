export type StandardCode = "AISC" | "AUS" | "NZS";

export interface ExperienceItem {
  id: string;
  order: string;
  company: string;
  duration: string;
  years: number;
  role: string;
  focus: string;
  highlights: string[];
  standards: StandardCode[];
}

export interface TechnicalArea {
  id: string;
  code: string;
  title: string;
  shortDesc: string;
  details: string[];
  deliverables: string[];
}

export interface StandardSpec {
  code: StandardCode;
  name: string;
  region: string;
  primaryCodes: string[];
  units: string;
  steelGrades: string[];
  boltGrades: string[];
  weldingCode: string;
  drawingNotes: string[];
  typicalSections: string[];
}

export interface ConnectionBlueprint {
  id: string;
  name: string;
  category: string;
  standards: string;
  summary: string;
  loadPath: string;
  teklaChecks: string[];
  components: string[];
}

export interface ArchitecturalSkill {
  id: string;
  code: string;
  title: string;
  shortDesc: string;
  deliverables: string[];
}

export const SANJEEV_PROFILE = {
  name: "Sanjeev Kumar",
  shortName: "Sanjeev",
  title: "Tekla Modeler, Structural Steel Detailer & Architectural 3D Modeler",
  avatar: "/images/sanjeev-profile.jpg",
  headlineTags: [
    "Tekla Modeler",
    "Structural Steel Detailing",
    "Tekla Structures",
    "3D Steel Modeling",
    "AISC, Australian & New Zealand Standards",
    "Shop & Erection Drawings",
    "Architectural & 3D Modelling",
    "Civil Engineering",
  ],
  totalExperienceYears: 8,
  contact: {
    phone: "7590067908",
    email: "sanjeev000202@gmail.com",
    linkedin: "https://www.linkedin.com/in/sanjeev-kumar-09177b242",
    linkedinLabel: "linkedin.com/in/sanjeev-kumar-09177b242",
  },
  intro:
    "I am a Civil Engineering professional focused on Structural Steel Detailing, 3D Steel Modeling, and structural engineering using Tekla Structures, alongside Architectural & 3D Residential Modeling.",
  passion:
    "I am passionate about developing precise, constructible 3D steel models and producing accurate detailing drawings—from fabrication shop packages to residential 2D floor plans, elevations, column layouts, and 3D architectural visualizations—in accordance with project requirements and industry standards.",
  growth:
    "Committed to continuous learning and professional growth, I aim to strengthen my technical capabilities, explore emerging engineering technologies, and contribute to quality-driven projects in the structural steel, architectural modeling, fabrication, and construction industries.",
  collaboration:
    "I look forward to connecting with industry professionals, sharing technical insights, and exploring opportunities to grow within the structural steel detailing and architectural engineering domain.",
};

export const ARCHITECTURAL_SKILLS: ArchitecturalSkill[] = [
  {
    id: "residential-2d-plans",
    code: "AR-01",
    title: "Residential Home Planning (2D Floor Plans)",
    shortDesc:
      "Dimensioned 2D residential floor plans optimizing room zoning, natural ventilation, circulation flow, and setback compliance.",
    deliverables: ["2D Dimensioned Plans", "Room Area Schedules", "Door & Window Tags"],
  },
  {
    id: "3d-home-modelling",
    code: "AR-02",
    title: "3D Home Modelling",
    shortDesc:
      "Complete 3D residential models capturing exterior massing, roof geometry, floor slabs, staircases, balconies, and facade articulation.",
    deliverables: ["3D Residential Model", "Roof & Slab Geometry", "Facade Massing"],
  },
  {
    id: "arch-isometric-views",
    code: "AR-03",
    title: "Architectural Isometric Views",
    shortDesc:
      "Cutaway and exploded isometric architectural views clearly presenting multi-level spatial relationships and structural integration.",
    deliverables: ["Cutaway Isometrics", "Level-by-Level Views", "Client Walkthrough Sheets"],
  },
  {
    id: "building-elevations",
    code: "AR-04",
    title: "Building Elevations",
    shortDesc:
      "Front, rear, and side building elevations annotated with FFL datum levels, parapet heights, cladding lines, and fenestration.",
    deliverables: ["4-Side Elevations", "Datum & Level Callouts", "Facade Proportions"],
  },
  {
    id: "interior-layout-planning",
    code: "AR-05",
    title: "Interior Layout Planning",
    shortDesc:
      "Functional interior layout planning covering furniture ergonomics, kitchen/bath zoning, partition walls, and circulation clearances.",
    deliverables: ["Furniture Zoning", "Partition Layouts", "Space Optimization"],
  },
  {
    id: "column-structural-layout",
    code: "AR-06",
    title: "Column and Structural Layout",
    shortDesc:
      "Coordinated column grid placement, footing/plinth beam framing layouts, and structural alignment bridging architecture and construction.",
    deliverables: ["Column Centerline Grid", "Beam Framing Plan", "Structural Coordination"],
  },
  {
    id: "architectural-visualization",
    code: "AR-07",
    title: "Architectural Visualization",
    shortDesc:
      "Clear 3D visual presentations, material contrast previews, and lighting massing views supporting client approvals before construction.",
    deliverables: ["3D Presentation Renders", "Material & Facade Views", "Design Review Visuals"],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: "usd-engineering",
    order: "01",
    company: "USD Engineering",
    duration: "2 Years",
    years: 2,
    role: "Structural Steel Detailer / Tekla Modeler",
    focus: "Foundational 3D steel modeling, member detailing, and shop drawing preparation",
    highlights: [
      "Built accurate 3D structural steel models in Tekla Structures from structural and architectural drawings.",
      "Prepared single-part, assembly, and general arrangement erection drawings for fabrication workflows.",
      "Performed model clash checks, bolt edge-distance verification, and material list generation.",
    ],
    standards: ["AISC", "AUS"],
  },
  {
    id: "seven-continent",
    order: "02",
    company: "Seven Continent Engineering Solution",
    duration: "2 Years",
    years: 2,
    role: "Tekla Structures Modeler",
    focus: "Steel connections, fabrication detailing, and multi-standard drawing packages",
    highlights: [
      "Detailed complex bolted and welded steel connections ensuring shop constructability and erection clearance.",
      "Coordinated cross-disciplinary structural and architectural drawing interpretation to resolve RFIs early.",
      "Delivered complete fabrication and construction drawing sets compliant with international detailing standards.",
    ],
    standards: ["AISC", "AUS", "NZS"],
  },
  {
    id: "structures-online",
    order: "03",
    company: "Structures Online",
    duration: "3 Years",
    years: 3,
    role: "Senior Tekla Modeler & Steel Detailer",
    focus: "End-to-end 3D steel BIM delivery across AISC, Australian, and New Zealand standards",
    highlights: [
      "Led 3D steel modeling and connection detailing packages for commercial, industrial, and structural frames.",
      "Produced precision shop drawings, erection plans, anchor bolt layouts, and fabrication bills of materials.",
      "Maintained strict QA reviews for weld symbols, part numbering, tolerances, and constructability.",
    ],
    standards: ["AISC", "AUS", "NZS"],
  },
  {
    id: "axtella-structures",
    order: "04",
    company: "Axtella Structures",
    duration: "1 Year",
    years: 1,
    role: "Lead Structural Steel Detailer (Tekla)",
    focus: "High-precision constructible 3D modeling, complex connections, and quality-driven detailing",
    highlights: [
      "Executed detailed Tekla Structures models aligned with AISC, Australian (AS), and New Zealand (NZS) project specifications.",
      "Streamlined shop and erection drawing extraction with clean part marks, NC/DSTV readiness, and zero-clash assemblies.",
      "Collaborated closely with engineers and fabricators to uphold fabrication accuracy and schedule milestones.",
    ],
    standards: ["AISC", "AUS", "NZS"],
  },
];

export const TECHNICAL_AREAS: TechnicalArea[] = [
  {
    id: "steel-modeling",
    code: "TD-01",
    title: "Structural Steel Modeling and Detailing",
    shortDesc:
      "Constructible 3D BIM steel models built in Tekla Structures with exact profile geometry, elevations, and member numbering.",
    details: [
      "Full 3D modeling of columns, rafters, beams, bracing, trusses, crane girders, and secondary steelwork.",
      "Accurate grid layouts, working points, cambered members, and tolerance-verified assembly hierarchies.",
      "Automated clash detection across primary framing, secondary members, and architectural interfaces.",
    ],
    deliverables: ["3D Tekla Model", "IFC Coordination Model", "Assembly Numbering"],
  },
  {
    id: "shop-erection",
    code: "TD-02",
    title: "Preparation of Shop and Erection Drawings",
    shortDesc:
      "Clear, fabrication-ready single-part, assembly, and erection drawings engineered for zero ambiguity on the shop floor and site.",
    details: [
      "General Arrangement (GA) framing plans, elevations, sections, and anchor bolt setting plans.",
      "Detailed single-part and shop assembly sheets with cut lengths, coping dimensions, and hole gauges.",
      "Erection sequencing callouts, field-bolt summaries, and clear orientation marks.",
    ],
    deliverables: ["Shop Assembly Drawings", "Single-Part Sheets", "GA Erection Plans"],
  },
  {
    id: "connections",
    code: "TD-03",
    title: "Steel Connections and Fabrication Detailing",
    shortDesc:
      "Precision modeling of moment, shear, bracing, and splice joints tailored for welding access and bolt wrench clearance.",
    details: [
      "Extended moment end-plates, haunched portal knees, shear tabs/fin plates, and double-angle cleats.",
      "Gusseted vertical/horizontal bracing joints, column base plates, stiffeners, and bolted field splices.",
      "Verification of bolt pitch, edge distance, weld leg sizes, and erection wrench access.",
    ],
    deliverables: ["Connection Models", "Weld & Bolt Callouts", "RFI Clarifications"],
  },
  {
    id: "fab-construction",
    code: "TD-04",
    title: "Fabrication and Construction Drawings",
    shortDesc:
      "Production packages combining drawings, Material Take-Offs (MTO), bolt lists, and CNC/DSTV fabrication data.",
    details: [
      "Accurate Material Take-Offs (MTO), Bills of Materials (BOM), and shop/site bolt schedules.",
      "DSTV / NC1 profile files and DXF plate profiles ready for automated CNC drilling and plasma cutting.",
      "Revision cloud management and controlled issue logs (IFA / IFC).",
    ],
    deliverables: ["BOM & Bolt Lists", "NC / DSTV Files", "DXF Plate Profiles"],
  },
  {
    id: "interpretation",
    code: "TD-05",
    title: "Interpretation of Structural and Architectural Drawings",
    shortDesc:
      "Thorough cross-reading of structural design calculations, engineering plans, and architectural grids before modeling begins.",
    details: [
      "Translating engineering design intent, member schedules, and connection forces into buildable geometry.",
      "Checking architectural slab edges, facade brackets, MEP openings, and clear height envelopes.",
      "Raising proactive RFIs for missing levels, connection eccentricities, or specification conflicts.",
    ],
    deliverables: ["Drawing Audit", "RFI Register", "Coordination Markups"],
  },
  {
    id: "standards",
    code: "TD-06",
    title: "AISC, Australian and New Zealand (AUS & NZ) Standards",
    shortDesc:
      "Multi-region detailing fluency across North American, Australian, and New Zealand steel codes and fabrication conventions.",
    details: [
      "Seamless switching between imperial AISC detailing and metric AS/NZS fabrication conventions.",
      "Code-compliant weld symbology (AWS vs. AS 1101), bolt grades, and hole clearances.",
      "Standardized steel profile libraries (W/HSS/L vs. UB/UC/PFC/SHS/RHS).",
    ],
    deliverables: ["AISC 360 / 303", "AS 4100 / AS 1100", "NZS 3404"],
  },
];

export const STANDARDS_MATRIX: StandardSpec[] = [
  {
    code: "AISC",
    name: "American Institute of Steel Construction",
    region: "United States & North America",
    primaryCodes: ["AISC 360 (Specification)", "AISC 303 (Code of Standard Practice)", "AWS D1.1 (Welding)"],
    units: "Imperial (ft-in, fractions) / Dual Metric",
    steelGrades: ["ASTM A992 (Wide Flange)", "ASTM A36 (Plates/Angles)", "ASTM A500 Gr.B/C (HSS)"],
    boltGrades: ["ASTM F3125 Gr. A325 (N / X / SC)", "ASTM F3125 Gr. A490", "ASTM F1554 Anchor Rods"],
    weldingCode: "AWS D1.1 Structural Welding Code — Steel (Arrow/Other Side symbols)",
    drawingNotes: [
      "Fractional inches (1/16\" increments) with running and chain dimensioning on shop sheets.",
      "Standard AISC coping, setback, and beam gauge conventions.",
      "KISS / DSTV CNC outputs and AISC-compliant assembly marking.",
    ],
    typicalSections: ["W-Shapes (W14x90, W24x68)", "HSS Rectangular & Round", "WT Tees & C-Channels", "L-Angles"],
  },
  {
    code: "AUS",
    name: "Australian Standards",
    region: "Australia",
    primaryCodes: ["AS 4100 (Steel Structures)", "AS/NZS 1554.1 (Welding)", "AS 1100 (Technical Drawing)"],
    units: "Metric (mm)",
    steelGrades: ["AS/NZS 3679.1 Gr. 300PLUS", "AS/NZS 3678 Gr. 250 / 350 Plates", "AS/NZS 1163 C350/C450 Hollow Sections"],
    boltGrades: ["AS/NZS 1252 Gr. 8.8/S (Snug)", "Gr. 8.8/TB & 8.8/TF (Tensioned)", "AS 1111 Gr. 4.6/S"],
    weldingCode: "AS/NZS 1554.1 SP / GP Category welds with AS 1101.3 symbology",
    drawingNotes: [
      "Third-angle projection per AS 1100 with millimeter tolerances and datum elevations.",
      "Clear differentiation between shop welds, site welds, and snug vs. tensioned bolts.",
      "AS/NZS 5131 Construction Category (CC1–CC3) traceability requirements.",
    ],
    typicalSections: ["UB / UC (310UB40.4, 250UC72.9)", "PFC Channels", "SHS / RHS / CHS", "WB / WC Welded Beams"],
  },
  {
    code: "NZS",
    name: "New Zealand Standards",
    region: "New Zealand",
    primaryCodes: ["NZS 3404 (Steel Structures)", "AS/NZS 5131 (Fabrication & Erection)", "AS/NZS 1554.1 (Welding)"],
    units: "Metric (mm)",
    steelGrades: ["AS/NZS 3679.1 Gr. 300 / 350", "AS/NZS 3678 Gr. 350LO (Low Temp/Seismic)", "C350LO Hollow Sections"],
    boltGrades: ["AS/NZS 1252 Class 8.8 (8.8/TB & 8.8/TF)", "Class 10.9 High-Strength", "Grade 4.6/S Purlin Bolts"],
    weldingCode: "AS/NZS 1554.1 & Seismic Demand Category (SP/FP) full-penetration details",
    drawingNotes: [
      "High seismic detailing focus: Reduced Beam Sections (RBS), EBF active links, and continuity plates.",
      "Strict weld prep, NDT callouts, and Charpy impact grade tracking per NZS 3404.",
      "SCNZ (Steel Construction New Zealand) connection detailing practices.",
    ],
    typicalSections: ["310UB / 360UB / 460UB", "250UC / 310UC Columns", "WB Welded Beams", "RHS / SHS Bracing"],
  },
];

export const CONNECTION_BLUEPRINTS: ConnectionBlueprint[] = [
  {
    id: "moment-end-plate",
    name: "Bolted Extended Moment End-Plate",
    category: "Moment Resisting Frame",
    standards: "AISC 358 / AS 4100 / NZS 3404",
    summary:
      "Full-depth or extended end-plate connection transferring bending moment and shear between beam and column flange, commonly detailed for portal knees and seismic moment frames.",
    loadPath: "Beam flange tension/compression couples through end-plate & tensioned bolts into column stiffeners (continuity plates) and panel-zone doubler plates.",
    teklaChecks: [
      "Bolt wrench & socket clearance from beam flanges and web",
      "Column continuity stiffener & doubler plate weld prep",
      "End-plate flatness & shim allowance at bolted field splice",
    ],
    components: ["End Plate (20–32mm)", "8.8/TB or A490 Tensioned Bolts", "Column Web Stiffeners", "Full-Pen Flange Welds"],
  },
  {
    id: "fin-plate",
    name: "Bolted Fin Plate / Single-Plate Shear Tab",
    category: "Simple Shear Connection",
    standards: "AISC 360 / AS 4100 / NZS 3404",
    summary:
      "Shop-welded fin plate on supporting column web or girder web with field-bolted connection to secondary beam web for rapid crane erection.",
    loadPath: "Beam end vertical shear transfers via single-row or double-row high-strength bolts in bearing into the shop-welded fin plate.",
    teklaChecks: [
      "Top/bottom beam flange cope clearance & edge distances",
      "Erection swing clearance inside column flange pockets",
      "Vertical slotted or standard hole alignment (2mm clearance)",
    ],
    components: ["10–12mm Fin Plate", "2–6x M20 8.8/S or 3/4\" A325N Bolts", "Dual-Side Fillet Welds", "Beam End Cope"],
  },
  {
    id: "gusset-bracing",
    name: "Uniform Force Gusset Bracing Node",
    category: "Lateral Bracing System",
    standards: "AISC / AS 4100 / NZS 3404",
    summary:
      "Work-point intersected concentric diagonal bracing joint connecting hollow section or double-angle braces to beam-column work points.",
    loadPath: "Axial tension and compression forces converge cleanly at beam-column centerline intersection via gusset plate without inducing unintended eccentricity.",
    teklaChecks: [
      "Work-point intersection alignment of beam, column, and brace centerlines",
      "2t seismic hinge clearance zone (where required by NZS/AISC)",
      "Slotted hollow section weld return & seal plate detailing",
    ],
    components: ["16–20mm Gusset Plate", "SHS/RHS Slotted Brace", "Bolt/Cleat Splice or Weld", "2t Yield Zone"],
  },
  {
    id: "base-plate",
    name: "Heavy Column Base Plate & Shear Key",
    category: "Foundation Interface",
    standards: "AISC Design Guide 1 / AS 4100 / NZS 3404",
    summary:
      "Column base assembly with thick bearing plate, anchor bolt holes, leveling nuts/washers, grout pad allowance, and optional welded shear key.",
    loadPath: "Axial compression distributes via base plate bearing on non-shrink grout; uplift and base moment transfer through cast-in anchor rods.",
    teklaChecks: [
      "Oversized base plate holes + heavy plate washers for anchor tolerance",
      "Weld access around column profile and gusset stiffeners",
      "Separate Anchor Bolt Setting Plan with hold-down templates",
    ],
    components: ["32–50mm Base Plate", "4–8x M24/M30 Anchor Bolts", "Plate Washers & Grout Pad", "Optional Shear Key"],
  },
];

export const WORKFLOW_PIPELINE = [
  {
    step: "01",
    phase: "Input Interpretation & RFI Audit",
    description:
      "Review structural drawings, architectural plans, member schedules, and project specs (AISC / AUS / NZS). Resolve discrepancies via concise RFIs prior to modeling.",
    outputs: ["Checked Design Inputs", "RFI Log", "Grid & Level Verification"],
  },
  {
    step: "02",
    phase: "3D Tekla Structural Modeling",
    description:
      "Construct the complete 3D steel frame in Tekla Structures with exact profile grades, cambers, elevations, secondary framing, and architectural clearances.",
    outputs: ["Tekla 3D BIM Model", "IFC Reference Overlay", "Preliminary MTO"],
  },
  {
    step: "03",
    phase: "Connection Detailing & Clash Check",
    description:
      "Detail moment, shear, bracing, and base connections to code requirements while verifying bolt clearances, weld access, and zero hard clashes.",
    outputs: ["Detailed Connections", "Clash Check Report", "Connection Schedules"],
  },
  {
    step: "04",
    phase: "Approval Drawings (IFA / GA)",
    description:
      "Generate General Arrangement erection plans, elevations, anchor bolt layouts, and connection details for engineer/architect approval.",
    outputs: ["GA Erection Plans", "Anchor Bolt Plans", "Approval Transmittal"],
  },
  {
    step: "05",
    phase: "Shop Fabrication Drawings & CNC Data",
    description:
      "Run Tekla numbering and extract Single-Part, Assembly Shop Drawings, Material/Bolt Lists, DXF plates, and NC/DSTV files for shop fabrication.",
    outputs: ["Shop Assembly Sheets", "Single-Part Drawings", "DSTV / NC1 & BOM"],
  },
  {
    step: "06",
    phase: "QA Review & IFC Issue Control",
    description:
      "Execute final quality audit on part marks, weld symbols, revisions, and field erection sequencing before Issuing for Construction (IFC).",
    outputs: ["IFC Fabrication Set", "Erection Bolt Summary", "Revision History"],
  },
];
