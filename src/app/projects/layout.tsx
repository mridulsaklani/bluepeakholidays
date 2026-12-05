import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | Sanjeev — Tekla Structural Steel Detailing",
  description:
    "Explore structural steel 3D modeling, shop drawing, erection drawing, and BOM packages across AISC, Australian (AS 4100), and New Zealand (NZS 3404) standards.",
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
