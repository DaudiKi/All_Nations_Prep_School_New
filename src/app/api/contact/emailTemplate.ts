/**
 * The branded email the school receives for each website enquiry.
 *
 * Email clients ignore most modern CSS, so this is built the old, reliable
 * way: nested tables, inline styles, and PNG logos served from the website
 * (Gmail will not show SVG). Fonts fall back to Arial where the brand's Arial
 * Rounded MT is not installed.
 */

export type EnquiryEmail = {
  name: string;
  phone: string;
  email: string;
  child: string;
  age: string;
  section: string;
  message: string;
};

const SITE = (process.env.SITE_URL || "https://allnationsprepschool.com").replace(/\/$/, "");

const INKY = "#023266";
const YELLOW = "#F1A719";
const CREAM = "#FFFDF5";
const SKY_20 = "#CCE7E9";
const GREY = "#5B6B80";
const FONT = "'Arial Rounded MT Bold','Arial Rounded MT',Arial,Helvetica,sans-serif";
const BODY_FONT = "Arial,Helvetica,sans-serif";

/** Section pill colours: the brand's 20% tints, as on the website cards. */
const SECTION_TINT: Record<string, string> = {
  Daycare: "#FCEDD1",
  Kindergarten: "#CCE7E9",
  Primary: "#CCE9DA",
  "Not sure yet": "#E6EAF0",
};

export const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/** Ugandan numbers written locally (0782...) become international for WhatsApp. */
function whatsappNumber(phone: string): string | null {
  let digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = "256" + digits.slice(1);
  return digits.length >= 9 ? digits : null;
}

function button(href: string, label: string, background: string, color: string) {
  return `<td style="padding:0 8px 8px 0">
    <a href="${escapeHtml(href)}" style="display:inline-block;padding:11px 20px;border-radius:999px;white-space:nowrap;background:${background};color:${color};font-family:${FONT};font-size:14px;font-weight:bold;text-decoration:none">${label}</a>
  </td>`;
}

export function renderEnquiryEmail(e: EnquiryEmail) {
  const received = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Africa/Kampala",
  }).format(new Date());
  const message = e.message || "(No message was written.)";
  const tint = SECTION_TINT[e.section] ?? "#E6EAF0";
  const replySubject = encodeURIComponent("Your enquiry to All Nations Prep School");
  const wa = whatsappNumber(e.phone);

  const rows: [string, string][] = [
    ["Parent or guardian", e.name],
    ["Phone", e.phone],
    ["Email", e.email],
    ["Child's name", e.child],
    ["Child's age", `${e.age} ${e.age === "1" ? "year" : "years"}`],
  ];

  const html = `<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Website enquiry</title></head>
<body style="margin:0;padding:0;background:${CREAM}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${CREAM}">
<tr><td align="center" style="padding:24px 12px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #EFE7D2">
    <tr><td style="height:6px;background:${YELLOW};font-size:0;line-height:0">&nbsp;</td></tr>
    <tr><td align="center" style="padding:28px 24px 8px">
      <img src="${SITE}/email/logo-primary.png" width="240" alt="All Nations Prep School" style="display:block;width:240px;max-width:80%;height:auto;border:0">
    </td></tr>
    <tr><td style="padding:16px 32px 0">
      <p style="margin:0 0 6px;font-family:${BODY_FONT};font-size:13px;color:${GREY};text-transform:uppercase;letter-spacing:1px">New website enquiry</p>
      <h1 style="margin:0;font-family:${FONT};font-size:24px;line-height:1.25;color:${INKY}">${escapeHtml(e.name)} is asking about ${escapeHtml(e.section === "Not sure yet" ? "joining the school" : e.section)}</h1>
      <p style="margin:8px 0 0;font-family:${BODY_FONT};font-size:13px;color:${GREY}">Received ${escapeHtml(received)}</p>
    </td></tr>
    <tr><td style="padding:20px 32px 0">
      <span style="display:inline-block;padding:6px 14px;border-radius:999px;background:${tint};font-family:${FONT};font-size:13px;font-weight:bold;color:${INKY}">${escapeHtml(e.section)}</span>
    </td></tr>
    <tr><td style="padding:16px 32px 0">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">
        ${rows
          .map(
            ([label, value], i) => `<tr>
          <td style="padding:10px 12px 10px 0;width:38%;font-family:${BODY_FONT};font-size:14px;color:${GREY};vertical-align:top;${i ? "border-top:1px solid #EEF1F4;" : ""}">${label}</td>
          <td style="padding:10px 0;font-family:${BODY_FONT};font-size:15px;font-weight:bold;color:${INKY};vertical-align:top;${i ? "border-top:1px solid #EEF1F4;" : ""}">${escapeHtml(value)}</td>
        </tr>`
          )
          .join("")}
      </table>
    </td></tr>
    <tr><td style="padding:24px 32px 0">
      <p style="margin:0 0 8px;font-family:${FONT};font-size:16px;font-weight:bold;color:${INKY}">Message</p>
      <div style="padding:16px 18px;border-radius:12px;background:${SKY_20};border-left:4px solid ${YELLOW};font-family:${BODY_FONT};font-size:15px;line-height:1.6;color:${INKY};white-space:pre-wrap">${escapeHtml(message)}</div>
    </td></tr>
    <tr><td style="padding:24px 32px 4px">
      <table role="presentation" cellpadding="0" cellspacing="0"><tr>
        ${button(`mailto:${e.email}?subject=${replySubject}`, "Reply", YELLOW, INKY)}
        ${button(`tel:${e.phone.replace(/[^\d+]/g, "")}`, "Call", INKY, "#ffffff")}
        ${wa ? button(`https://wa.me/${wa}`, "WhatsApp", "#25D366", "#ffffff") : ""}
      </tr></table>
      <p style="margin:8px 0 0;font-family:${BODY_FONT};font-size:12px;color:${GREY}">Or just press Reply in your email: it goes straight to ${escapeHtml(e.email)}.</p>
    </td></tr>
    <tr><td style="padding:28px 0 0"></td></tr>
    <tr><td style="background:${INKY};padding:20px 32px" align="center">
      <p style="margin:0;font-family:${FONT};font-size:14px;font-weight:bold;color:#ffffff">All Nations Prep School</p>
      <p style="margin:4px 0 0;font-family:${BODY_FONT};font-size:12px;font-style:italic;color:${YELLOW}">Train up a child in the way to go</p>
      <p style="margin:10px 0 0;font-family:${BODY_FONT};font-size:12px;color:#C9D3E0">Sent from the contact form on <a href="${SITE}" style="color:#ffffff;text-decoration:underline">allnationsprepschool.com</a></p>
    </td></tr>
  </table>
</td></tr>
</table>
</body></html>`;

  const text = [
    `New website enquiry: ${e.name} (${e.section})`,
    `Received ${received}`,
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    `Section: ${e.section}`,
    "",
    "Message:",
    message,
    "",
    `Reply to this email to answer ${e.name} directly.`,
  ].join("\n");

  return { html, text };
}
