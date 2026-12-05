import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import nodemailer from "nodemailer";

interface ContactPayload {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  standard?: string;
  scopes?: string[];
  message?: string;
}

interface StoredInquiry {
  referenceId: string;
  createdAt: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  standard: string;
  scopes: string[];
  message: string;
  emailSent: boolean;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_RECIPIENT = "sanjeev000202@gmail.com";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

async function saveInquiryLocally(entry: StoredInquiry): Promise<boolean> {
  try {
    const dataDir = path.join(process.cwd(), "data");
    const filePath = path.join(dataDir, "inquiries.json");
    await fs.mkdir(dataDir, { recursive: true });

    let existing: StoredInquiry[] = [];
    try {
      const raw = await fs.readFile(filePath, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }

    existing.unshift(entry);
    await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf-8");
    return true;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = (body.name || "").trim();
  const company = (body.company || "").trim();
  const email = (body.email || "").trim();
  const phone = (body.phone || "").trim();
  const standard = (body.standard || "General").trim();
  const scopes = Array.isArray(body.scopes)
    ? body.scopes.map((s) => String(s).trim()).filter(Boolean)
    : [];
  const message = (body.message || "").trim();

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your full name (at least 2 characters)." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (message.length < 5) {
    return NextResponse.json(
      { ok: false, error: "Please include brief details about your project or inquiry." },
      { status: 400 }
    );
  }

  const referenceId = `TEKLA-INQ-${Math.floor(1000 + Math.random() * 9000)}`;
  const createdAt = new Date().toISOString();
  const toEmail = process.env.CONTACT_TO_EMAIL || DEFAULT_RECIPIENT;

  const plainText = [
    `New Portfolio Inquiry — ${referenceId}`,
    `Submitted: ${createdAt}`,
    `Name: ${name}`,
    company ? `Company / Firm: ${company}` : null,
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : null,
    `Governing Standard: ${standard}`,
    `Scope: ${scopes.length > 0 ? scopes.join(", ") : "General Consultation"}`,
    ``,
    `Message:`,
    message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 640px; margin: 0 auto; border: 1px solid #cbd5e1; border-radius: 8px; overflow: hidden;">
      <div style="background: #090e14; color: #eef4fb; padding: 18px 24px; border-bottom: 2px solid #38bdf8;">
        <div style="font-size: 11px; color: #38bdf8; letter-spacing: 0.08em; text-transform: uppercase;">Sanjeev Kumar Portfolio // ${escapeHtml(referenceId)}</div>
        <h2 style="margin: 6px 0 0; font-size: 18px;">New Engineering &amp; Detailing Inquiry</h2>
      </div>
      <div style="padding: 20px 24px; background: #ffffff; color: #0f172a; font-size: 14px; line-height: 1.6;">
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        ${company ? `<p><strong>Company / Firm:</strong> ${escapeHtml(company)}</p>` : ""}
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        ${phone ? `<p><strong>Phone:</strong> ${escapeHtml(phone)}</p>` : ""}
        <p><strong>Standard:</strong> ${escapeHtml(standard)}</p>
        <p><strong>Scope:</strong> ${escapeHtml(scopes.length > 0 ? scopes.join(", ") : "General Consultation")}</p>
        <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
        <p style="margin-bottom: 6px;"><strong>Project / Message Details:</strong></p>
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px; white-space: pre-wrap;">${escapeHtml(message)}</div>
      </div>
    </div>
  `;

  let emailSent = false;
  let deliveryMode: "smtp" | "resend" | "recorded_only" = "recorded_only";
  let emailError: string | null = null;

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const resendKey = process.env.RESEND_API_KEY;

  if (smtpUser && smtpPass && smtpPass !== "your_gmail_app_password_here") {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: Number(process.env.SMTP_PORT || 465),
        secure: process.env.SMTP_SECURE !== "false",
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"Portfolio Inquiry (${name})" <${smtpUser}>`,
        to: toEmail,
        replyTo: email,
        subject: `[${referenceId}] Portfolio Inquiry (${standard}) — ${name}`,
        text: plainText,
        html: htmlBody,
      });

      emailSent = true;
      deliveryMode = "smtp";
    } catch (err) {
      emailError = err instanceof Error ? err.message : "SMTP delivery failed.";
    }
  } else if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: email,
          subject: `[${referenceId}] Portfolio Inquiry (${standard}) — ${name}`,
          text: plainText,
          html: htmlBody,
        }),
      });
      if (res.ok) {
        emailSent = true;
        deliveryMode = "resend";
      } else {
        emailError = "Email service returned an error.";
      }
    } catch {
      emailError = "Email service request failed.";
    }
  }

  const saved = await saveInquiryLocally({
    referenceId,
    createdAt,
    name,
    company,
    email,
    phone,
    standard,
    scopes,
    message,
    emailSent,
  });

  if (!saved && !emailSent) {
    return NextResponse.json(
      {
        ok: false,
        error:
          emailError ||
          "Could not record or send the inquiry automatically. Please send via Gmail or direct email.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json({
    ok: true,
    referenceId,
    saved,
    emailSent,
    deliveryMode,
    emailError,
  });
}
