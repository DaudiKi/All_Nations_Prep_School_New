import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

/**
 * Receives the contact form and emails it to the school's Gmail inbox.
 *
 * Mail goes out through Gmail's own SMTP server, signed in as the school's
 * account with an App Password, and is addressed back to the same inbox. The
 * parent's address is set as Reply-To, so pressing Reply in Gmail answers
 * the parent directly.
 *
 * Needs, as environment variables on the host (never in the code):
 *   GMAIL_USER          the Gmail address that sends, e.g. allnationsprep@gmail.com
 *   GMAIL_APP_PASSWORD  a 16-character App Password for that account
 *   CONTACT_TO          optional: where enquiries land (defaults to GMAIL_USER)
 */
export const runtime = "nodejs";

const SECTIONS = ["Daycare", "Kindergarten", "Primary", "Not sure yet"] as const;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Enquiry = {
  name: string;
  phone: string;
  email: string;
  child: string;
  age: string;
  section: string;
  message: string;
};

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/** Header values must stay on one line, or they could inject extra headers. */
const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ");

function validate(body: Record<string, unknown>): { enquiry?: Enquiry; error?: string } {
  const enquiry: Enquiry = {
    name: text(body.name, 100),
    phone: text(body.phone, 30),
    email: text(body.email, 200),
    child: text(body.child, 100),
    age: text(body.age, 3),
    section: text(body.section, 40),
    message: text(body.message, 5000),
  };

  if (!enquiry.name) return { error: "Please tell us your name." };
  if (!EMAIL.test(enquiry.email)) return { error: "Please give a valid email address." };
  if (!/^[+\d][\d\s()-]{6,}$/.test(enquiry.phone)) return { error: "Please give a valid phone number." };
  if (!enquiry.child) return { error: "Please tell us your child's name." };
  const age = Number(enquiry.age);
  if (!Number.isInteger(age) || age < 0 || age > 18) return { error: "Please give your child's age in years." };
  if (!SECTIONS.includes(enquiry.section as (typeof SECTIONS)[number])) {
    return { error: "Please choose a section." };
  }
  if (body.terms !== true) return { error: "Please agree to the privacy policy." };
  return { enquiry };
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "The form could not be read." }, { status: 400 });
  }

  // A hidden field people never see. Bots fill every field, so a value here
  // means a bot: answer as if it worked and send nothing.
  if (text(body.website, 200)) return NextResponse.json({ ok: true });

  const { enquiry, error } = validate(body);
  if (!enquiry) return NextResponse.json({ ok: false, error }, { status: 400 });

  const user = process.env.GMAIL_USER?.trim();
  // Google shows App Passwords in four spaced groups; the spaces are not part of it.
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  if (!user || !pass) {
    console.error("Contact form: GMAIL_USER or GMAIL_APP_PASSWORD is not set.");
    return NextResponse.json(
      { ok: false, error: "Our message service is not available right now." },
      { status: 503 }
    );
  }

  const rows: [string, string][] = [
    ["Parent or guardian", enquiry.name],
    ["Phone", enquiry.phone],
    ["Email", enquiry.email],
    ["Child's name", enquiry.child],
    ["Child's age", enquiry.age],
    ["Section", enquiry.section],
  ];
  const message = enquiry.message || "(no message)";

  const plain = [
    "New enquiry from the All Nations Prep School website",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Message:",
    message,
  ].join("\n");

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#023266;max-width:560px">
      <h2 style="margin:0 0 16px">New enquiry from the website</h2>
      <table style="border-collapse:collapse;width:100%">
        ${rows
          .map(
            ([label, value]) =>
              `<tr><td style="padding:6px 12px 6px 0;color:#555;white-space:nowrap;vertical-align:top">${label}</td>` +
              `<td style="padding:6px 0"><strong>${escapeHtml(value)}</strong></td></tr>`
          )
          .join("")}
      </table>
      <h3 style="margin:20px 0 8px">Message</h3>
      <p style="white-space:pre-wrap;margin:0">${escapeHtml(message)}</p>
      <p style="margin:24px 0 0;color:#777;font-size:13px">Press Reply to answer ${escapeHtml(enquiry.name)} directly.</p>
    </div>`;

  try {
    const transport = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user, pass },
    });
    await transport.sendMail({
      from: { name: "All Nations website", address: user },
      to: process.env.CONTACT_TO || user,
      replyTo: { name: oneLine(enquiry.name), address: oneLine(enquiry.email) },
      subject: oneLine(`Website enquiry: ${enquiry.name} (${enquiry.section})`),
      text: plain,
      html,
    });
  } catch (err) {
    console.error("Contact form: sending failed.", err);
    return NextResponse.json(
      { ok: false, error: "Your message could not be sent just now." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
