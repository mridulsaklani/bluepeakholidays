"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Sun,
  Moon,
  Search,
  Phone,
  ArrowUpRight,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { SANJEEV_PROFILE } from "@/data/sanjeev";
import { CommandPalette } from "./CommandPalette";
import { LinkedInIcon } from "./LinkedInIcon";

const NAV_ITEMS = [
  { href: "/", label: "Home", code: "01" },
  { href: "/about", label: "About", code: "02" },
  { href: "/projects", label: "Projects", code: "03" },
  { href: "/standards", label: "Standards", code: "04" },
  { href: "/contact", label: "Contact", code: "05" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors"
        style={{
          backgroundColor: "var(--bg-glass)",
          borderColor: "var(--border-subtle)",
        }}
      >
        {/* Top micro telemetry bar */}
        <div
          className="hidden border-b px-4 py-1 text-[11px] sm:block"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between font-mono-tech">
            <div className="flex items-center gap-4" style={{ color: "var(--text-muted)" }}>
              <span className="flex items-center gap-1.5">
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: "var(--accent-emerald)" }}
                />
                TEKLA STRUCTURES // 3D STEEL MODELING
              </span>
              <span className="hidden md:inline">•</span>
              <span className="hidden md:inline">AISC • AUS (AS 4100) • NZS 3404</span>
            </div>
            <div className="flex items-center gap-4" style={{ color: "var(--text-muted)" }}>
              <a
                href={`tel:${SANJEEV_PROFILE.contact.phone}`}
                className="flex items-center gap-1 transition-colors hover:opacity-80"
                style={{ color: "var(--text-secondary)" }}
              >
                <Phone className="h-3 w-3" style={{ color: "var(--accent-cyan)" }} />
                {SANJEEV_PROFILE.contact.phone}
              </a>
              <span className="hidden lg:inline">|</span>
              <a
                href={`mailto:${SANJEEV_PROFILE.contact.email}`}
                className="hidden transition-colors hover:opacity-80 lg:inline"
                style={{ color: "var(--text-secondary)" }}
              >
                {SANJEEV_PROFILE.contact.email}
              </a>
              <span className="hidden md:inline">|</span>
              <a
                href={SANJEEV_PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:opacity-80"
                style={{ color: "var(--accent-cyan)" }}
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main navigation bar */}
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="group flex shrink-0 items-center gap-2.5 sm:gap-3">
            {/* Custom I-beam structural SVG mark */}
            <div
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border transition-colors sm:h-10 sm:w-10"
              style={{
                backgroundColor: "var(--accent-cyan-soft)",
                borderColor: "var(--border-strong)",
              }}
            >
              <svg
                viewBox="0 0 32 32"
                className="h-5 w-5 sm:h-6 sm:w-6"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 6H26V10H18.5V22H26V26H6V22H13.5V10H6V6Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  style={{ color: "var(--accent-cyan)" }}
                />
                <circle cx="10" cy="8" r="1" fill="currentColor" style={{ color: "var(--accent-amber)" }} />
                <circle cx="22" cy="8" r="1" fill="currentColor" style={{ color: "var(--accent-amber)" }} />
                <circle cx="10" cy="24" r="1" fill="currentColor" style={{ color: "var(--accent-amber)" }} />
                <circle cx="22" cy="24" r="1" fill="currentColor" style={{ color: "var(--accent-amber)" }} />
              </svg>
            </div>
            <div className="leading-tight whitespace-nowrap">
              <div className="font-display text-base font-bold tracking-tight sm:text-lg">
                SANJEEV
              </div>
              <div
                className="font-mono-tech text-[10px] uppercase tracking-wider sm:tracking-widest"
                style={{ color: "var(--text-muted)" }}
              >
                Tekla Steel Detailer • 8 Yrs
              </div>
            </div>
          </Link>

          {/* Desktop links */}
          <nav className="hidden items-center gap-0.5 md:flex lg:gap-1" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-2 text-xs font-medium transition-colors lg:px-3.5 lg:text-sm"
                  style={{
                    color: active ? "var(--accent-cyan)" : "var(--text-secondary)",
                    backgroundColor: active ? "var(--accent-cyan-soft)" : "transparent",
                  }}
                >
                  <span
                    className="hidden font-mono-tech text-[10px] xl:inline"
                    style={{ color: active ? "var(--accent-cyan)" : "var(--text-muted)" }}
                  >
                    {item.code}
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="hidden items-center gap-2 rounded-md border px-2.5 py-1.5 text-xs transition-colors hover:opacity-90 lg:flex"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-secondary)",
                color: "var(--text-muted)",
              }}
              aria-label="Open quick navigation palette"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Quick Jump</span>
              <kbd
                className="rounded border px-1.5 py-0.5 font-mono-tech text-[10px]"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-md border transition-colors hover:opacity-90"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-secondary)",
                color: "var(--text-secondary)",
              }}
              title={
                theme === "dark"
                  ? "Switch to Drafting Sheet Light Mode"
                  : "Switch to Tekla Dark Viewport Mode"
              }
              aria-label="Toggle color theme"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" style={{ color: "var(--accent-amber)" }} />
              ) : (
                <Moon className="h-4 w-4" style={{ color: "var(--accent-cyan)" }} />
              )}
            </button>

            <Link
              href="/contact"
              className="hidden items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold tracking-wide transition-opacity hover:opacity-90 lg:inline-flex"
              style={{
                backgroundColor: "var(--accent-cyan)",
                color: "#06111a",
              }}
            >
              <span>Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-9 w-9 items-center justify-center rounded-md border md:hidden"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-secondary)",
                color: "var(--text-primary)",
              }}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu drawer */}
        {mobileOpen && (
          <div
            className="border-t px-4 py-4 md:hidden"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-secondary)",
            }}
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium"
                    style={{
                      color: active ? "var(--accent-cyan)" : "var(--text-primary)",
                      backgroundColor: active ? "var(--accent-cyan-soft)" : "transparent",
                    }}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono-tech text-xs" style={{ color: "var(--text-muted)" }}>
                      {item.code}
                    </span>
                  </Link>
                );
              })}
            </nav>
            <div
              className="mt-4 flex flex-col gap-2 border-t pt-3 font-mono-tech text-xs"
              style={{ borderColor: "var(--border-subtle)", color: "var(--text-secondary)" }}
            >
              <a href={`tel:${SANJEEV_PROFILE.contact.phone}`}>
                TEL: {SANJEEV_PROFILE.contact.phone}
              </a>
              <a href={`mailto:${SANJEEV_PROFILE.contact.email}`}>
                EMAIL: {SANJEEV_PROFILE.contact.email}
              </a>
              <a
                href={SANJEEV_PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5"
                style={{ color: "var(--accent-cyan)" }}
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LINKEDIN: sanjeev-kumar-09177b242</span>
              </a>
            </div>
          </div>
        )}
      </header>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
