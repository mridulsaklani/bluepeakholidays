import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <div
        className="flex h-12 w-12 items-center justify-center rounded-full border"
        style={{
          borderColor: "var(--border-strong)",
          backgroundColor: "var(--accent-cyan-soft)",
          color: "var(--accent-cyan)",
        }}
      >
        <Compass className="h-6 w-6" />
      </div>
      <div className="mt-4 font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent-amber)" }}>
        SHEET NOT FOUND // 404
      </div>
      <h1 className="font-display mt-2 text-3xl font-bold sm:text-4xl">
        Drawing Sheet Out of Scope
      </h1>
      <p className="mt-3 text-sm sm:text-base" style={{ color: "var(--text-secondary)" }}>
        The requested drawing sheet or route does not exist in Sanjeev&apos;s portfolio index.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
        style={{
          backgroundColor: "var(--accent-cyan)",
          color: "#06111a",
        }}
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return to Home Overview</span>
      </Link>
    </div>
  );
}
