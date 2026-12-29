import nodemailer from "nodemailer";

import {
  ALLOWED_ATTACHMENT_TYPES,
  MAX_ATTACHMENT_BYTES,
  type FormEmailPayload,
  type FormSubmitResult,
} from "@/lib/form-submit.types";

const DEFAULT_TO_EMAIL = "hq@ljktamilnadu.com";

interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
  to: string;
}

function readEnv(key: string): string | undefined {
  if (typeof process === "undefined" || !process.env) return undefined;
  const value = process.env[key]?.trim();
  return value ? value : undefined;
}

function getSmtpConfig(): SmtpConfig | null {
  const host = readEnv("SMTP_HOST");
  const user = readEnv("SMTP_USER");
  const pass = readEnv("SMTP_PASS");
  if (!host || !user || !pass) {
    return null;
  }

  const parsedPort = Number(readEnv("SMTP_PORT") ?? "465");
  const port = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 465;

  const secureEnv = readEnv("SMTP_SECURE")?.toLowerCase();
  const secure =
    secureEnv === "true" || secureEnv === "1"
      ? true
      : secureEnv === "false" || secureEnv === "0"
        ? false
        : port === 465;

  const from = readEnv("SMTP_FROM") ?? user;
  const to = readEnv("CONTACT_TO_EMAIL") ?? DEFAULT_TO_EMAIL;

  return { host, port, secure, user, pass, from, to };
}

function stripHeaderNewlines(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function buildEmailContent(fields: Record<string, string>, subject: string) {
  const entries = Object.entries(fields).filter(([, value]) => value.trim().length > 0);

  const textLines = [subject, "", ...entries.map(([key, value]) => `${key}: ${value}`)];
  const rowsHtml = entries
    .map(
      ([key, value]) => `
        <tr>
          <th style="text-align:left;padding:8px 12px;border:1px solid #e2e8f0;background:#f8fafc;vertical-align:top;white-space:nowrap;">${escapeHtml(key)}</th>
          <td style="padding:8px 12px;border:1px solid #e2e8f0;white-space:pre-wrap;word-break:break-word;">${escapeHtml(value)}</td>
        </tr>`,
    )
    .join("");

  const html = `
    <div style="font-family:Arial,sans-serif;font-size:14px;color:#0f172a;">
      <h2 style="margin:0 0 12px;font-size:18px;">${escapeHtml(subject)}</h2>
      <table style="border-collapse:collapse;width:100%;max-width:720px;">
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
  `;

  return { text: textLines.join("\n"), html };
}

function decodeBase64ToBytes(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export async function deliverFormEmail(payload: FormEmailPayload): Promise<FormSubmitResult> {
  // Silently ignore bot submissions that fill the hidden honeypot field.
  if (payload.honeypot?.trim()) {
    return { ok: true };
  }

  const config = getSmtpConfig();
  if (!config) {
    return {
      ok: false,
      message:
        "Email server is not configured. Set SMTP_HOST, SMTP_USER, and SMTP_PASS in your environment variables.",
    };
  }

  const safeSubject = stripHeaderNewlines(payload.subject) || "New LJK Website Form Submission";
  const replyToCandidate = payload.replyTo ? stripHeaderNewlines(payload.replyTo) : "";
  const safeReplyTo = replyToCandidate && isValidEmail(replyToCandidate) ? replyToCandidate : "";

  const mailAttachments: Array<{
    filename: string;
    contentType: string;
    content: Buffer;
  }> = [];

  for (const attachment of payload.attachments ?? []) {
    if (!ALLOWED_ATTACHMENT_TYPES.has(attachment.contentType)) {
      return {
        ok: false,
        message: `Unsupported file type: ${attachment.contentType}. Please upload JPG, PNG, WebP, or PDF files.`,
      };
    }

    const bytes = decodeBase64ToBytes(attachment.contentBase64);
    if (bytes.byteLength > MAX_ATTACHMENT_BYTES) {
      return {
        ok: false,
        message: `Attachment "${stripHeaderNewlines(attachment.filename)}" exceeds the 5 MB limit.`,
      };
    }

    mailAttachments.push({
      filename: stripHeaderNewlines(attachment.filename) || "attachment",
      contentType: attachment.contentType,
      content: Buffer.from(bytes),
    });
  }

  const { text, html } = buildEmailContent(payload.fields, safeSubject);

  try {
    const transporter = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      auth: {
        user: config.user,
        pass: config.pass,
      },
    });

    await transporter.sendMail({
      from: config.from,
      to: config.to,
      subject: safeSubject,
      text,
      html,
      ...(safeReplyTo ? { replyTo: safeReplyTo } : {}),
      ...(mailAttachments.length > 0 ? { attachments: mailAttachments } : {}),
    });

    return { ok: true };
  } catch (error) {
    console.error("Failed to send form email via Nodemailer:", error);
    return {
      ok: false,
      message: "Unable to send your form email right now. Please try again later.",
    };
  }
}
