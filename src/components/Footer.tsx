"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Phone, Check, Copy, Compass, Layers, ExternalLink } from "lucide-react";
import { SANJEEV_PROFILE } from "@/data/sanjeev";
import { LinkedInIcon } from "./LinkedInIcon";

export function Footer() {
  const [copied, setCopied] = useState<"email" | "phone" | "linkedin" | null>(null);

  const copyValue = async (type: "email" | "phone" | "linkedin", val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopied(type);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
  };

  return (
    <footer
      className="border-t"
      style={{
        borderColor: "var(--border-subtle)",
        backgroundColor: "var(--bg-secondary)",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* CAD Title-Block Header */}
        <div
          className="grid gap-8 border p-6 md:grid-cols-12"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <div className="md:col-span-5">
            <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent-cyan)" }}>
              <Compass className="h-4 w-4" />
              <span>Structural Steel Detailing Portfolio</span>
            </div>
            <h2 className="font-display mt-3 text-2xl font-bold tracking-tight">
              {SANJEEV_PROFILE.name}
            </h2>
            <p className="mt-2 text-sm" style={{ color: "var(--text-secondary)" }}>
              Civil Engineering professional specializing in 3D structural steel modeling,
              shop &amp; erection drawings in Tekla Structures across AISC, Australian, and
              New Zealand standards, plus 2D/3D architectural residential modeling.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["AISC 360 / 303", "AS 4100", "NZS 3404", "Architectural & 3D", "8 Years Exp."].map(
                (badge) => (
                  <span
                    key={badge}
                    className="rounded border px-2 py-0.5 font-mono-tech text-[11px]"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-primary)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {badge}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="md:col-span-3">
            <div
              className="font-mono-tech text-xs uppercase tracking-widest"
              style={{ color: "var(--text-muted)" }}
            >
              Drawing Index
            </div>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                { href: "/", label: "01 // Home Overview" },
                { href: "/about", label: "02 // About & Experience" },
                { href: "/projects", label: "03 // Steel Projects" },
                { href: "/standards", label: "04 // Standards & Workflow" },
                { href: "/contact", label: "05 // Contact & Inquiry" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-mono-tech text-xs transition-colors hover:underline"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div
              className="font-mono-tech text-xs uppercase tracking-widest"
              style={{ color: "var(--text-muted)" }}
            >
              Direct Engineering Contact
            </div>

            <div className="mt-3 space-y-2.5">
              <div
                className="flex items-center justify-between rounded border px-3 py-2"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-primary)",
                }}
              >
                <a
                  href={`tel:${SANJEEV_PROFILE.contact.phone}`}
                  className="flex items-center gap-2 font-mono-tech text-xs"
                  style={{ color: "var(--text-primary)" }}
                >
                  <Phone className="h-3.5 w-3.5" style={{ color: "var(--accent-cyan)" }} />
                  <span>{SANJEEV_PROFILE.contact.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue("phone", SANJEEV_PROFILE.contact.phone)}
                  className="flex items-center gap-1 rounded px-2 py-1 font-mono-tech text-[10px] transition-colors"
                  style={{
                    backgroundColor: "var(--accent-cyan-soft)",
                    color: "var(--accent-cyan)",
                  }}
                  aria-label="Copy phone number"
                >
                  {copied === "phone" ? (
                    <>
                      <Check className="h-3 w-3" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" /> Copy
                    </>
                  )}
                </button>
              </div>

              <div
                className="flex items-center justify-between rounded border px-3 py-2"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-primary)",
                }}
              >
                <a
                  href={`mailto:${SANJEEV_PROFILE.contact.email}`}
                  className="flex items-center gap-2 truncate font-mono-tech text-xs"
                  style={{ color: "var(--text-primary)" }}
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--accent-amber)" }} />
                  <span className="truncate">{SANJEEV_PROFILE.contact.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue("email", SANJEEV_PROFILE.contact.email)}
                  className="ml-2 flex shrink-0 items-center gap-1 rounded px-2 py-1 font-mono-tech text-[10px] transition-colors"
                  style={{
                    backgroundColor: "var(--accent-amber-soft)",
                    color: "var(--accent-amber)",
                  }}
                  aria-label="Copy email address"
                >
                  {copied === "email" ? (
                    <>
                      <Check className="h-3 w-3" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" /> Copy
                    </>
                  )}
                </button>
              </div>

              <div
                className="flex items-center justify-between rounded border px-3 py-2"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-primary)",
                }}
              >
                <a
                  href={SANJEEV_PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 truncate font-mono-tech text-xs hover:underline"
                  style={{ color: "var(--text-primary)" }}
                >
                  <LinkedInIcon className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                  <span className="truncate">LinkedIn Profile</span>
                  <ExternalLink className="h-3 w-3 shrink-0" style={{ color: "var(--text-muted)" }} />
                </a>
                <button
                  type="button"
                  onClick={() => copyValue("linkedin", SANJEEV_PROFILE.contact.linkedin)}
                  className="ml-2 flex shrink-0 items-center gap-1 rounded px-2 py-1 font-mono-tech text-[10px] transition-colors"
                  style={{
                    backgroundColor: "var(--accent-cyan-soft)",
                    color: "var(--accent-cyan)",
                  }}
                  aria-label="Copy LinkedIn URL"
                >
                  {copied === "linkedin" ? (
                    <>
                      <Check className="h-3 w-3" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" /> Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom title block metadata row */}
        <div
          className="mt-4 flex flex-col items-start justify-between gap-2 font-mono-tech text-[11px] sm:flex-row sm:items-center"
          style={{ color: "var(--text-muted)" }}
        >
          <div className="flex items-center gap-2">
            <Layers className="h-3.5 w-3.5" style={{ color: "var(--accent-cyan)" }} />
            <span>DRAWN BY: SANJEEV KUMAR // TEKLA STEEL &amp; ARCHITECTURAL 3D</span>
          </div>
          <div>EXPERIENCE: 8 YEARS • USD ENGINEERING • SEVEN CONTINENT • STRUCTURES ONLINE • AXTELLA STRUCTURES</div>
        </div>
      </div>
    </footer>
  );
}
