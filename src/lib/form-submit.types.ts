export const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024;
export const MAX_ATTACHMENTS = 5;
export const ALLOWED_ATTACHMENT_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
]);

export interface FormEmailAttachment {
  fieldName: string;
  filename: string;
  contentType: string;
  contentBase64: string;
}

export interface FormEmailPayload {
  subject: string;
  replyTo?: string | undefined;
  honeypot?: string | undefined;
  fields: Record<string, string>;
  attachments?: FormEmailAttachment[] | undefined;
}

export interface FormSubmitResult {
  ok: boolean;
  message?: string;
}
