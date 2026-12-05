import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Standards & Connections | Sanjeev — AISC, AUS & NZS Detailing",
  description:
    "Compare AISC, Australian (AS 4100), and New Zealand (NZS 3404) steel detailing specifications, interactive connection blueprints, and the 6-stage Tekla workflow.",
};

export default function StandardsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
