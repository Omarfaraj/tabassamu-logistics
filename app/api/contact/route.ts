import { NextRequest, NextResponse } from "next/server";
import { metric } from "@vercel/functions";
import { Resend } from "resend";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX = 5;

const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string, now: number): boolean {
  const cutoff = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipHits.get(ip) ?? []).filter((ts) => ts > cutoff);

  if (recent.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipHits.set(ip, recent);

  // Opportunistic cleanup so memory stays bounded on warm instances.
  if (ipHits.size > 500) {
    for (const [key, timestamps] of ipHits) {
      const valid = timestamps.filter((ts) => ts > cutoff);
      if (valid.length === 0) ipHits.delete(key);
      else ipHits.set(key, valid);
    }
  }

  return false;
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

function readString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export async function POST(req: NextRequest) {
  const startedAt = performance.now();
  let outcome = "error";

  try {
    const now = Date.now();
    const clientIp = getClientIp(req);
    if (isRateLimited(clientIp, now)) {
      outcome = "rate_limited";
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please wait a few minutes or reach us on WhatsApp." },
        { status: 429, headers: { "Retry-After": String(Math.ceil(RATE_LIMIT_WINDOW_MS / 1000)) } }
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      outcome = "validation_error";
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      outcome = "validation_error";
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const record = body as Record<string, unknown>;
    const website = readString(record.website, 200);

    // Honeypot: a hidden field real visitors never fill in, but bots do.
    // Pretend success so bots don't learn to look elsewhere.
    if (website) {
      outcome = "honeypot";
      return NextResponse.json({ ok: true });
    }

    const name = readString(record.name, 120);
    const phone = readString(record.phone, 40);
    const email = readString(record.email, 254);
    const origin = readString(record.origin, 120);
    const destination = readString(record.destination, 120);
    const cargo = readString(record.cargo, 300);
    const message = readString(record.message, 4000);

    if (!name || !phone || !message) {
      outcome = "validation_error";
      return NextResponse.json(
        { ok: false, error: "Name, phone, and message are required." },
        { status: 400 }
      );
    }

    if (email && !EMAIL_RE.test(email)) {
      outcome = "validation_error";
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.CONTACT_FROM_EMAIL;
    const toEmail = process.env.CONTACT_TO_EMAIL;

    if (!apiKey || !fromEmail || !toEmail) {
      outcome = "config_error";
      console.error("Contact form error: missing RESEND_API_KEY, CONTACT_FROM_EMAIL, or CONTACT_TO_EMAIL");
      return NextResponse.json(
        { ok: false, error: "Something went wrong. Please try WhatsApp instead." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);
    const safeSubjectName = name.replace(/[\r\n]+/g, " ").slice(0, 80);

    const resendStart = performance.now();
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: email || undefined,
      subject: `New quote request from ${safeSubjectName}`,
      text: [
        `Name: ${name}`,
        `Phone: ${phone}`,
        email ? `Email: ${email}` : null,
        origin ? `Origin: ${origin}` : null,
        destination ? `Destination: ${destination}` : null,
        cargo ? `Cargo details: ${cargo}` : null,
        "",
        "Message:",
        message,
      ]
        .filter((line): line is string => line !== null)
        .join("\n"),
    });

    const resendDuration = performance.now() - resendStart;
    metric("contact.resend_duration_ms", resendDuration, {
      outcome: error ? "error" : "success",
    });

    if (error) {
      outcome = "provider_error";
      console.error("Resend delivery error:", error);
      return NextResponse.json(
        { ok: false, error: "Could not deliver your request right now. Please try WhatsApp instead." },
        { status: 502 }
      );
    }

    outcome = "success";
    return NextResponse.json({ ok: true });
  } catch (err) {
    outcome = "error";
    console.error("Contact form error:", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try WhatsApp instead." },
      { status: 500 }
    );
  } finally {
    metric("contact.submissions", 1, { outcome });
    metric("contact.duration_ms", performance.now() - startedAt, { outcome });
  }
}
