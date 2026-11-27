import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[0-9+\-\s()]{7,30}$/;

function sanitizeText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function validatePayload(body: Record<string, unknown>): {
  data?: ContactPayload;
  fieldErrors?: Record<string, string>;
} {
  const name = sanitizeText(body.name);
  const email = sanitizeText(body.email).toLowerCase();
  const phone = sanitizeText(body.phone);
  const subject = sanitizeText(body.subject);
  const message = sanitizeText(body.message);

  const fieldErrors: Record<string, string> = {};

  if (!name) {
    fieldErrors.name = "Name is required.";
  } else if (name.length < 2 || name.length > 120) {
    fieldErrors.name = "Name must be between 2 and 120 characters.";
  }

  if (!email) {
    fieldErrors.email = "Email address is required.";
  } else if (email.length > 254 || !EMAIL_REGEX.test(email)) {
    fieldErrors.email = "Please provide a valid email address.";
  }

  if (phone && !PHONE_REGEX.test(phone)) {
    fieldErrors.phone = "Please provide a valid phone number.";
  }

  if (subject.length > 120) {
    fieldErrors.subject = "Subject must be 120 characters or fewer.";
  }

  if (!message) {
    fieldErrors.message = "Message is required.";
  } else if (message.length < 10) {
    fieldErrors.message = "Message must be at least 10 characters.";
  } else if (message.length > 5000) {
    fieldErrors.message = "Message must be 5,000 characters or fewer.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { fieldErrors };
  }

  return {
    data: {
      name,
      email,
      phone: phone || undefined,
      subject: subject || "general",
      message,
    },
  };
}

export async function POST(request: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  if (!rawBody || typeof rawBody !== "object" || Array.isArray(rawBody)) {
    return NextResponse.json(
      { ok: false, error: "Request body must be a JSON object." },
      { status: 400 }
    );
  }

  const { data, fieldErrors } = validatePayload(
    rawBody as Record<string, unknown>
  );

  if (fieldErrors || !data) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please correct the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const submissionId = crypto.randomUUID();
  const submittedAt = new Date().toISOString();

  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const contactToEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || "info@alnibras.pk";
  const resendFromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Al Nibras Group <onboarding@resend.dev>";

  const channels: string[] = [];

  try {
    // 1. Optional Supabase persistence (only if valid HTTPS URL + service role key are set)
    if (
      supabaseUrl &&
      supabaseServiceKey &&
      supabaseUrl.startsWith("https://")
    ) {
      const endpoint = `${supabaseUrl.replace(/\/+$/, "")}/rest/v1/contact_submissions`;
      const dbRes = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseServiceKey,
          Authorization: `Bearer ${supabaseServiceKey}`,
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          id: submissionId,
          name: data.name,
          email: data.email,
          phone: data.phone ?? null,
          subject: data.subject ?? "general",
          message: data.message,
          created_at: submittedAt,
        }),
        signal: AbortSignal.timeout(5000),
      });

      if (!dbRes.ok) {
        console.error(
          `[contact] Supabase insert failed with status ${dbRes.status}`
        );
        return NextResponse.json(
          {
            ok: false,
            error:
              "We could not save your inquiry right now. Please try again or email info@alnibras.pk.",
          },
          { status: 502 }
        );
      }
      channels.push("supabase");
    }

    // 2. Optional Resend email notification (plain text to avoid HTML injection)
    if (resendApiKey) {
      const emailLines = [
        `New inquiry received via alnibras.pk`,
        `Reference ID: ${submissionId}`,
        `Submitted At: ${submittedAt}`,
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        data.phone ? `Phone: ${data.phone}` : null,
        `Subject: ${data.subject}`,
        "",
        "Message:",
        data.message,
      ].filter((line): line is string => line !== null);

      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: resendFromEmail,
          to: [contactToEmail],
          reply_to: data.email,
          subject: `[Al Nibras Contact] ${data.subject} — ${data.name}`,
          text: emailLines.join("\n"),
        }),
        signal: AbortSignal.timeout(5000),
      });

      if (!emailRes.ok) {
        console.error(
          `[contact] Resend dispatch failed with status ${emailRes.status}`
        );
        if (channels.length === 0) {
          return NextResponse.json(
            {
              ok: false,
              error:
                "We could not send your inquiry right now. Please try again or email info@alnibras.pk.",
            },
            { status: 502 }
          );
        }
      } else {
        channels.push("resend");
      }
    }

    // 3. Graceful fallback when neither backend integration is configured yet
    if (channels.length === 0) {
      console.info(
        `[contact] Accepted inquiry ${submissionId} (subject=${data.subject}, submittedAt=${submittedAt})`
      );
      channels.push("server-log");
    }

    return NextResponse.json(
      {
        ok: true,
        id: submissionId,
        message:
          "Thank you for reaching out. Your inquiry has been received and our team will respond within 24 hours.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(
      "[contact] Unexpected error handling contact submission:",
      error instanceof Error ? error.message : "unknown_error"
    );
    return NextResponse.json(
      {
        ok: false,
        error:
          "Something went wrong while submitting your inquiry. Please try again or email info@alnibras.pk.",
      },
      { status: 500 }
    );
  }
}
