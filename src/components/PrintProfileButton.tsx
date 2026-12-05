"use client";

import React from "react";
import { Printer } from "lucide-react";

export function PrintProfileButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-md border px-4 py-2.5 font-mono-tech text-xs font-semibold transition-colors hover:opacity-90"
      style={{
        borderColor: "var(--border-strong)",
        backgroundColor: "var(--bg-secondary)",
        color: "var(--text-primary)",
      }}
    >
      <Printer className="h-3.5 w-3.5" style={{ color: "var(--accent-cyan)" }} />
      <span>Print / Save CV Sheet</span>
    </button>
  );
}
