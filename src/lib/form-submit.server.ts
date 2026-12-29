import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import {
  MAX_ATTACHMENTS,
  type FormEmailPayload,
  type FormSubmitResult,
} from "@/lib/form-submit.types";

const attachmentSchema = z.object({
  fieldName: z.string().max(100),
  filename: z.string().min(1).max(200),
  contentType: z.string().min(1).max(120),
  contentBase64: z.string().min(1),
});

const formEmailPayloadSchema = z.object({
  subject: z.string().min(1).max(250),
  replyTo: z.string().max(254).optional(),
  honeypot: z.string().max(500).optional(),
  fields: z.record(z.string(), z.string().max(10000)),
  attachments: z.array(attachmentSchema).max(MAX_ATTACHMENTS).optional(),
});

export const sendFormEmail = createServerFn({ method: "POST" })
  .validator((input: unknown): FormEmailPayload => formEmailPayloadSchema.parse(input))
  .handler(async ({ data }): Promise<FormSubmitResult> => {
    const { deliverFormEmail } = await import("@/lib/form-submit.mail.server");
    return await deliverFormEmail(data);
  });
