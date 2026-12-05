"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  X,
  ArrowRight,
  Copy,
  Check,
  Sun,
  Moon,
} from "lucide-react";
import { SANJEEV_PROFILE } from "@/data/sanjeev";
import { useTheme } from "./ThemeProvider";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [copiedMsg, setCopiedMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setCopiedMsg(null);
      return;
    }
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open, onClose]);

  if (!open) return null;

  const actions = [
    {
      id: "home",
      label: "Go to Home",
      meta: "Overview & 3D Tekla Frame Viewer",
      run: () => {
        router.push("/");
        onClose();
      },
    },
    {
      id: "about",
      label: "Go to About & 8-Year Experience",
      meta: "USD Engineering, Seven Continent, Structures Online, Axtella Structures",
      run: () => {
        router.push("/about");
        onClose();
      },
    },
    {
      id: "projects",
      label: "Go to Projects Portfolio",
      meta: "Inspect AISC, AUS, NZS steel & Architectural 3D floor plans",
      run: () => {
        router.push("/projects");
        onClose();
      },
    },
    {
      id: "linkedin",
      label: "Open Sanjeev Kumar LinkedIn Profile",
      meta: SANJEEV_PROFILE.contact.linkedinLabel,
      run: () => {
        window.open(SANJEEV_PROFILE.contact.linkedin, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
    {
      id: "standards",
      label: "Go to Standards & Connection Explorer",
      meta: "AISC 360, AS 4100, NZS 3404 + Connection Blueprints",
      run: () => {
        router.push("/standards");
        onClose();
      },
    },
    {
      id: "contact",
      label: "Go to Contact & Detailing Inquiry",
      meta: "Request modeling/detailing support or direct reach out",
      run: () => {
        router.push("/contact");
        onClose();
      },
    },
    {
      id: "copy-email",
      label: `Copy Email (${SANJEEV_PROFILE.contact.email})`,
      meta: "Copy Sanjeev's direct email to clipboard",
      isCopy: true,
      run: async () => {
        await navigator.clipboard.writeText(SANJEEV_PROFILE.contact.email);
        setCopiedMsg("Email copied!");
        setTimeout(() => setCopiedMsg(null), 1500);
      },
    },
    {
      id: "copy-phone",
      label: `Copy Phone (${SANJEEV_PROFILE.contact.phone})`,
      meta: "Copy Sanjeev's phone number to clipboard",
      isCopy: true,
      run: async () => {
        await navigator.clipboard.writeText(SANJEEV_PROFILE.contact.phone);
        setCopiedMsg("Phone copied!");
        setTimeout(() => setCopiedMsg(null), 1500);
      },
    },
    {
      id: "toggle-theme",
      label:
        theme === "dark"
          ? "Switch to Light Drafting Sheet Theme"
          : "Switch to Dark Tekla Viewport Theme",
      meta: "Toggle visual color mode",
      isTheme: true,
      run: () => {
        toggleTheme();
      },
    },
  ];

  const filtered = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.meta.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick Navigation"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-lg border shadow-2xl"
        style={{
          backgroundColor: "var(--bg-secondary)",
          borderColor: "var(--border-strong)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center gap-3 border-b px-4 py-3"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <Search className="h-4 w-4" style={{ color: "var(--accent-cyan)" }} />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to page, standard (AISC/AUS/NZS), or copy contact..."
            className="w-full bg-transparent text-sm outline-none"
            style={{ color: "var(--text-primary)" }}
          />
          {copiedMsg && (
            <span
              className="flex shrink-0 items-center gap-1 rounded px-2 py-0.5 font-mono-tech text-[11px]"
              style={{
                backgroundColor: "var(--accent-cyan-soft)",
                color: "var(--accent-cyan)",
              }}
            >
              <Check className="h-3 w-3" /> {copiedMsg}
            </span>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 hover:opacity-80"
            style={{ color: "var(--text-muted)" }}
            aria-label="Close quick jump"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm" style={{ color: "var(--text-muted)" }}>
              No matching command found.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.run}
                className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left transition-colors hover:bg-sky-500/10"
              >
                <div>
                  <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                    {item.label}
                  </div>
                  <div className="font-mono-tech text-[11px]" style={{ color: "var(--text-muted)" }}>
                    {item.meta}
                  </div>
                </div>
                {item.isCopy ? (
                  <Copy className="h-4 w-4 shrink-0" style={{ color: "var(--accent-amber)" }} />
                ) : item.isTheme ? (
                  theme === "dark" ? (
                    <Sun className="h-4 w-4 shrink-0" style={{ color: "var(--accent-amber)" }} />
                  ) : (
                    <Moon className="h-4 w-4 shrink-0" style={{ color: "var(--accent-cyan)" }} />
                  )
                ) : (
                  <ArrowRight className="h-4 w-4 shrink-0" style={{ color: "var(--accent-cyan)" }} />
                )}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
