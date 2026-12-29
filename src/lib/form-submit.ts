import { sendFormEmail } from "@/lib/form-submit.server";
import {
  ALLOWED_ATTACHMENT_TYPES,
  MAX_ATTACHMENT_BYTES,
  type FormEmailPayload,
  type FormSubmitResult,
} from "@/lib/form-submit.types";

export type { FormSubmitResult };

export const CONTACT_TO_EMAIL = "hq@ljktamilnadu.com";

function bytesToBase64(bytes: Uint8Array): string {
  const chunkSize = 0x8000;
  let binary = "";
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

function inferContentType(file: File): string {
  if (file.type) return file.type;
  const lower = file.name.toLowerCase();
  if (lower.endsWith(".pdf")) return "application/pdf";
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".webp")) return "image/webp";
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
  return "application/octet-stream";
}

async function readFileAsBase64(file: File): Promise<string> {
  if (typeof file.arrayBuffer === "function") {
    const buffer = await file.arrayBuffer();
    return bytesToBase64(new Uint8Array(buffer));
  }

  return await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const commaIndex = result.indexOf(",");
      resolve(commaIndex >= 0 ? result.slice(commaIndex + 1) : result);
    };
    reader.onerror = () => reject(reader.error ?? new Error(`Failed to read "${file.name}".`));
    reader.readAsDataURL(file);
  });
}

async function readFileAsAttachment(fieldName: string, file: File) {
  const contentType = inferContentType(file);
  if (!ALLOWED_ATTACHMENT_TYPES.has(contentType)) {
    throw new Error(
      `Unsupported file format for "${file.name}". Please upload JPG, PNG, WebP, or PDF.`,
    );
  }
  if (file.size > MAX_ATTACHMENT_BYTES) {
    throw new Error(`File "${file.name}" exceeds the 5 MB limit.`);
  }

  const contentBase64 = await readFileAsBase64(file);
  return {
    fieldName,
    filename: file.name || "attachment",
    contentType,
    contentBase64,
  };
}

export async function buildFormEmailPayload(
  formElement: HTMLFormElement,
  options: {
    subject: string;
    replyTo?: string;
    extraFields?: Record<string, string>;
  },
): Promise<FormEmailPayload> {
  const formData = new FormData(formElement);
  const groupedTextValues = new Map<string, string[]>();
  const attachmentEntries: Array<{ fieldName: string; file: File }> = [];
  let honeypot = "";

  for (const [key, value] of formData.entries()) {
    if (value instanceof File) {
      if (value.size > 0) {
        attachmentEntries.push({ fieldName: key, file: value });
      }
      continue;
    }

    const trimmed = value.trim();
    if (!trimmed) continue;

    if (key === "_gotcha" || key === "_honey") {
      honeypot = trimmed;
      continue;
    }

    const existing = groupedTextValues.get(key);
    if (existing) {
      existing.push(trimmed);
    } else {
      groupedTextValues.set(key, [trimmed]);
    }
  }

  const fields: Record<string, string> = {};
  for (const [key, values] of groupedTextValues.entries()) {
    fields[key] = values.join(", ");
  }

  if (options.extraFields) {
    for (const [key, value] of Object.entries(options.extraFields)) {
      const trimmed = value.trim();
      if (trimmed) {
        fields[key] = trimmed;
      }
    }
  }

  const attachments = await Promise.all(
    attachmentEntries.map(({ fieldName, file }) => readFileAsAttachment(fieldName, file)),
  );

  const replyTo = options.replyTo?.trim();

  return {
    subject: options.subject.trim(),
    ...(replyTo ? { replyTo } : {}),
    ...(honeypot ? { honeypot } : {}),
    fields,
    ...(attachments.length > 0 ? { attachments } : {}),
  };
}

export async function submitFormViaEmail(
  formElement: HTMLFormElement,
  options: {
    subject: string;
    replyTo?: string;
    extraFields?: Record<string, string>;
  },
): Promise<FormSubmitResult> {
  try {
    const payload = await buildFormEmailPayload(formElement, options);
    return await sendFormEmail({ data: payload });
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof Error
          ? error.message
          : "Network error while sending your form. Please check your connection and try again.",
    };
  }
}
