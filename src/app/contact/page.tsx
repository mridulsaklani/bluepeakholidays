"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Phone,
  Mail,
  Copy,
  Check,
  Send,
  Compass,
  CheckCircle2,
  ExternalLink,
  Loader2,
} from "lucide-react";
import { SANJEEV_PROFILE } from "@/data/sanjeev";
import { LinkedInIcon } from "@/components/LinkedInIcon";

const SCOPE_OPTIONS = [
  "3D Structural Steel Modeling (Tekla)",
  "Shop Fabrication Drawings",
  "Erection / GA Drawings",
  "Steel Connection Detailing",
  "Residential 2D Floor Plans & Column Layout",
  "3D Home Modelling, Elevations & Isometric Views",
  "Interior Layout & Architectural Visualization",
  "NC / DSTV & BOM Schedules",
];

const STANDARD_OPTIONS = [
  "AISC (US)",
  "Australian (AS 4100)",
  "New Zealand (NZS 3404)",
  "Architectural / Residential 3D",
  "Multi-Standard / Custom",
];

export default function ContactPage() {
  const [copiedField, setCopiedField] = useState<
    "phone" | "email" | "linkedin" | "summary" | null
  >(null);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [standard, setStandard] = useState(STANDARD_OPTIONS[0]);
  const [selectedScopes, setSelectedScopes] = useState<string[]>([
    "3D Structural Steel Modeling (Tekla)",
    "Shop Fabrication Drawings",
  ]);
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<{
    referenceId: string;
    emailSent: boolean;
    saved: boolean;
  } | null>(null);

  const submittedRef = submissionResult?.referenceId ?? null;

  const handleCopy = async (
    field: "phone" | "email" | "linkedin" | "summary",
    text: string
  ) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Ignore clipboard failure in restricted contexts
    }
  };

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope]
    );
  };

  const buildInquiryText = () => {
    return [
      `Structural Steel Detailing Inquiry — Ref: ${submittedRef || "DRAFT"}`,
      `Name: ${name}`,
      company ? `Company: ${company}` : null,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      `Governing Standard: ${standard}`,
      `Requested Scope: ${selectedScopes.join(", ") || "General Consultation"}`,
      `Details:\n${message}`,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg("Please enter your full name (at least 2 characters).");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    if (trimmedMessage.length < 5) {
      setErrorMsg("Please provide brief details about your project or inquiry.");
      return;
    }

    setErrorMsg(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          company: company.trim(),
          email: trimmedEmail,
          phone: phone.trim(),
          standard,
          scopes: selectedScopes,
          message: trimmedMessage,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        emailSent?: boolean;
        saved?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok || !data.referenceId) {
        setErrorMsg(data.error || "Unable to submit inquiry right now. Please try again.");
        return;
      }

      setSubmissionResult({
        referenceId: data.referenceId,
        emailSent: Boolean(data.emailSent),
        saved: Boolean(data.saved),
      });
    } catch {
      setErrorMsg("Network error while submitting the inquiry. Please check connection and retry.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmissionResult(null);
    setName("");
    setCompany("");
    setEmail("");
    setPhone("");
    setMessage("");
    setErrorMsg(null);
  };

  const subjectLine = `Structural Steel & 3D Modeling Inquiry (${standard}) - ${name || "New Project"}`;
  const mailtoHref = `mailto:${SANJEEV_PROFILE.contact.email}?subject=${encodeURIComponent(
    subjectLine
  )}&body=${encodeURIComponent(buildInquiryText())}`;
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    SANJEEV_PROFILE.contact.email
  )}&su=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(buildInquiryText())}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header */}
      <div className="border-b pb-8" style={{ borderColor: "var(--border-subtle)" }}>
        <div
          className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest"
          style={{ color: "var(--accent-cyan)" }}
        >
          <Compass className="h-3.5 w-3.5" />
          <span>05 // Direct Engineering Contact</span>
        </div>
        <h1 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
          Connect With {SANJEEV_PROFILE.name}
        </h1>
        <p className="mt-4 max-w-3xl text-base" style={{ color: "var(--text-secondary)" }}>
          {SANJEEV_PROFILE.collaboration}
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Left Direct Contact Cards */}
        <div className="space-y-5 lg:col-span-5">
          {/* Engineer Profile Card */}
          <div className="eng-card flex items-center gap-4 rounded-lg p-5">
            <div
              className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2"
              style={{ borderColor: "var(--accent-cyan)" }}
            >
              <Image
                src={SANJEEV_PROFILE.avatar}
                alt={`${SANJEEV_PROFILE.name} portrait`}
                width={128}
                height={128}
                className="h-full w-full scale-[1.06] object-cover"
              />
            </div>
            <div>
              <div className="font-display text-lg font-bold">{SANJEEV_PROFILE.name}</div>
              <div className="text-xs" style={{ color: "var(--text-secondary)" }}>
                Tekla Modeler • Steel Detailer • 3D Arch Modeler
              </div>
              <div className="mt-1 font-mono-tech text-[11px]" style={{ color: "var(--accent-cyan)" }}>
                8 Years Experience • AISC / AUS / NZS
              </div>
            </div>
          </div>

          {/* Phone Card */}
          <div className="eng-card rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider" style={{ color: "var(--accent-cyan)" }}>
                <Phone className="h-4 w-4" />
                <span>Direct Phone</span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("phone", SANJEEV_PROFILE.contact.phone)}
                className="flex items-center gap-1 rounded px-2.5 py-1 font-mono-tech text-[11px]"
                style={{
                  backgroundColor: "var(--accent-cyan-soft)",
                  color: "var(--accent-cyan)",
                }}
              >
                {copiedField === "phone" ? (
                  <>
                    <Check className="h-3 w-3" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" /> Copy Number
                  </>
                )}
              </button>
            </div>
            <div className="font-display mt-3 text-2xl font-bold tracking-tight">
              {SANJEEV_PROFILE.contact.phone}
            </div>
            <a
              href={`tel:${SANJEEV_PROFILE.contact.phone}`}
              className="mt-3 inline-flex items-center gap-1.5 font-mono-tech text-xs hover:underline"
              style={{ color: "var(--accent-cyan)" }}
            >
              <span>Call {SANJEEV_PROFILE.contact.phone}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {/* Email Card */}
          <div className="eng-card rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider" style={{ color: "var(--accent-amber)" }}>
                <Mail className="h-4 w-4" />
                <span>Engineering Email</span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("email", SANJEEV_PROFILE.contact.email)}
                className="flex items-center gap-1 rounded px-2.5 py-1 font-mono-tech text-[11px]"
                style={{
                  backgroundColor: "var(--accent-amber-soft)",
                  color: "var(--accent-amber)",
                }}
              >
                {copiedField === "email" ? (
                  <>
                    <Check className="h-3 w-3" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" /> Copy Email
                  </>
                )}
              </button>
            </div>
            <div className="font-display mt-3 break-all text-xl font-bold tracking-tight sm:text-2xl">
              {SANJEEV_PROFILE.contact.email}
            </div>
            <a
              href={`mailto:${SANJEEV_PROFILE.contact.email}`}
              className="mt-3 inline-flex items-center gap-1.5 font-mono-tech text-xs hover:underline"
              style={{ color: "var(--accent-amber)" }}
            >
              <span>Send Direct Email</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {/* LinkedIn Card */}
          <div className="eng-card rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-sky-400">
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn Profile</span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("linkedin", SANJEEV_PROFILE.contact.linkedin)}
                className="flex items-center gap-1 rounded px-2.5 py-1 font-mono-tech text-[11px]"
                style={{
                  backgroundColor: "var(--accent-cyan-soft)",
                  color: "var(--accent-cyan)",
                }}
              >
                {copiedField === "linkedin" ? (
                  <>
                    <Check className="h-3 w-3" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" /> Copy Link
                  </>
                )}
              </button>
            </div>
            <div className="font-display mt-3 break-all text-base font-bold tracking-tight sm:text-lg">
              {SANJEEV_PROFILE.contact.linkedinLabel}
            </div>
            <a
              href={SANJEEV_PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 font-mono-tech text-xs hover:underline"
              style={{ color: "var(--accent-cyan)" }}
            >
              <span>Connect on LinkedIn</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {/* Summary Card */}
          <div className="eng-card rounded-lg p-6">
            <div className="font-mono-tech text-xs uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
              Core Collaboration Domains
            </div>
            <ul className="mt-3 space-y-2 text-sm" style={{ color: "var(--text-secondary)" }}>
              {[
                "Tekla Structures 3D Structural Steel Modeling",
                "Shop Fabrication & General Arrangement Erection Drawings",
                "Steel Connection Detailing & Fabrication Readiness",
                "Architectural & 3D Residential Modeling (Floor Plans, Elevations & Isometrics)",
                "AISC, Australian (AS 4100) & New Zealand (NZS 3404) Projects",
                "8 Years Industry Experience (USD, Seven Continent, Structures Online, Axtella)",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: "var(--accent-emerald)" }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Interactive Inquiry Form */}
        <div className="lg:col-span-7">
          <div className="eng-card rounded-lg p-6 sm:p-8">
            {submissionResult ? (
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-full"
                    style={{ backgroundColor: "rgba(52, 211, 153, 0.15)" }}
                  >
                    <CheckCircle2 className="h-6 w-6" style={{ color: "var(--accent-emerald)" }} />
                  </div>
                  <div>
                    <div className="font-mono-tech text-xs" style={{ color: "var(--accent-emerald)" }}>
                      {submissionResult.emailSent
                        ? `EMAIL SENT & LOGGED // ${submissionResult.referenceId}`
                        : `INQUIRY LOGGED // ${submissionResult.referenceId}`}
                    </div>
                    <h2 className="font-display text-2xl font-bold">
                      Thank you, {name}
                    </h2>
                  </div>
                </div>

                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  {submissionResult.emailSent ? (
                    <>
                      Your inquiry has been emailed directly to{" "}
                      <strong>{SANJEEV_PROFILE.contact.email}</strong> and recorded under
                      reference <strong>{submissionResult.referenceId}</strong>.
                    </>
                  ) : (
                    <>
                      Your inquiry has been saved on the server under reference{" "}
                      <strong>{submissionResult.referenceId}</strong>. To also send an
                      immediate copy from your inbox to{" "}
                      <strong>{SANJEEV_PROFILE.contact.email}</strong>, click{" "}
                      <strong>Send via Gmail</strong> below or open your mail app.
                    </>
                  )}
                </p>

                <pre
                  className="overflow-x-auto rounded-md border p-4 font-mono-tech text-xs whitespace-pre-wrap"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-primary)",
                    color: "var(--text-primary)",
                  }}
                >
                  {buildInquiryText()}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={gmailHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: "var(--accent-cyan)",
                      color: "#06111a",
                    }}
                  >
                    <Mail className="h-4 w-4" />
                    <span>Send via Gmail</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-md border px-4 py-2.5 font-mono-tech text-xs font-semibold transition-colors hover:opacity-90"
                    style={{
                      borderColor: "var(--border-strong)",
                      color: "var(--text-primary)",
                    }}
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Open Mail App</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy("summary", buildInquiryText())}
                    className="inline-flex items-center gap-2 rounded-md border px-4 py-2.5 font-mono-tech text-xs font-semibold"
                    style={{
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-primary)",
                    }}
                  >
                    {copiedField === "summary" ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Brief Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> Copy Brief
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmissionResult(null)}
                    className="font-mono-tech text-xs hover:underline"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="font-mono-tech text-xs hover:underline"
                    style={{ color: "var(--accent-cyan)" }}
                  >
                    New Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <div className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent-cyan)" }}>
                    Project &amp; Collaboration Brief
                  </div>
                  <h2 className="font-display mt-1 text-2xl font-bold">
                    Send a Detailing or Engineering Inquiry
                  </h2>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-xs text-red-400"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono-tech text-xs"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full Name"
                      className="mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-sm outline-none focus:ring-1"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-primary)",
                        color: "var(--text-primary)",
                      }}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block font-mono-tech text-xs"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      Company / Engineering Firm
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Optional"
                      className="mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-sm outline-none"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-primary)",
                        color: "var(--text-primary)",
                      }}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono-tech text-xs"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-sm outline-none"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-primary)",
                        color: "var(--text-primary)",
                      }}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block font-mono-tech text-xs"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Optional"
                      className="mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-sm outline-none"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-primary)",
                        color: "var(--text-primary)",
                      }}
                    />
                  </div>
                </div>

                {/* Standard Selector */}
                <div>
                  <span
                    className="block font-mono-tech text-xs"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Project Governing Standard
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {STANDARD_OPTIONS.map((opt) => {
                      const active = standard === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setStandard(opt)}
                          className="rounded border px-3 py-1.5 font-mono-tech text-xs transition-colors"
                          style={{
                            borderColor: active ? "var(--accent-cyan)" : "var(--border-subtle)",
                            backgroundColor: active ? "var(--accent-cyan-soft)" : "var(--bg-primary)",
                            color: active ? "var(--accent-cyan)" : "var(--text-secondary)",
                          }}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Scope Multi-Select */}
                <div>
                  <span
                    className="block font-mono-tech text-xs"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Detailing Scope Required
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {SCOPE_OPTIONS.map((scope) => {
                      const active = selectedScopes.includes(scope);
                      return (
                        <button
                          key={scope}
                          type="button"
                          onClick={() => toggleScope(scope)}
                          className="rounded border px-2.5 py-1.5 font-mono-tech text-[11px] transition-colors"
                          style={{
                            borderColor: active ? "var(--accent-amber)" : "var(--border-subtle)",
                            backgroundColor: active ? "var(--accent-amber-soft)" : "var(--bg-primary)",
                            color: active ? "var(--accent-amber)" : "var(--text-secondary)",
                          }}
                        >
                          {active ? "✓ " : "+ "}
                          {scope}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono-tech text-xs"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Project Scope / Opportunity Details *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share project requirements, Tekla deliverables needed, timeline, or role details..."
                    className="mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-sm outline-none"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-primary)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  style={{
                    backgroundColor: "var(--accent-cyan)",
                    color: "#06111a",
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Inquiry</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
