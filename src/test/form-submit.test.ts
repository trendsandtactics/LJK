import { afterEach, describe, expect, it, vi } from "vitest";

const { sendMailMock, createTransportMock } = vi.hoisted(() => {
  const sendMail = vi.fn().mockResolvedValue({ messageId: "test-msg-id" });
  const createTransport = vi.fn(() => ({
    sendMail,
  }));
  return { sendMailMock: sendMail, createTransportMock: createTransport };
});

vi.mock("nodemailer", () => ({
  default: { createTransport: createTransportMock },
  createTransport: createTransportMock,
}));

import { buildFormEmailPayload } from "@/lib/form-submit";
import { deliverFormEmail } from "@/lib/form-submit.mail.server";

describe("buildFormEmailPayload", () => {
  it("extracts trimmed fields, joins checkboxes, separates honeypot, and preserves attachments", async () => {
    const form = document.createElement("form");
    const file = new File(["image-bytes"], "photo.png", { type: "image/png" });
    const emptyFile = new File([], "", { type: "application/octet-stream" });

    vi.spyOn(FormData.prototype, "entries").mockImplementationOnce(function* () {
      yield ["fullName", "  Arun Kumar  "];
      yield ["blankField", "   "];
      yield ["interest", "Graphic Design"];
      yield ["interest", "Video Editing"];
      yield ["_gotcha", "bot-value"];
      yield ["applicantPhoto", file];
      yield ["aadhaarDocument", emptyFile];
      return undefined;
    } as () => FormDataIterator<[string, FormDataEntryValue]>);

    const payload = await buildFormEmailPayload(form, {
      subject: "New Profile – Arun Kumar",
      replyTo: "arun@example.com",
      extraFields: { declarationAccepted: "Yes" },
    });

    expect(payload.subject).toBe("New Profile – Arun Kumar");
    expect(payload.replyTo).toBe("arun@example.com");
    expect(payload.honeypot).toBe("bot-value");
    expect(payload.fields).toEqual({
      fullName: "Arun Kumar",
      interest: "Graphic Design, Video Editing",
      declarationAccepted: "Yes",
    });
    expect(payload.attachments).toHaveLength(1);
    expect(payload.attachments?.[0]?.filename).toBe("photo.png");
    expect(payload.attachments?.[0]?.contentType).toBe("image/png");
    expect(payload.attachments?.[0]?.contentBase64).toBe(btoa("image-bytes"));
  });

  it("rejects unsupported file types", async () => {
    const form = document.createElement("form");
    const exe = new File(["bad"], "malware.exe", { type: "application/x-msdownload" });

    vi.spyOn(FormData.prototype, "entries").mockImplementationOnce(function* () {
      yield ["applicantPhoto", exe];
      return undefined;
    } as () => FormDataIterator<[string, FormDataEntryValue]>);

    await expect(
      buildFormEmailPayload(form, {
        subject: "Test",
      }),
    ).rejects.toThrow("Unsupported file format");
  });
});

describe("deliverFormEmail", () => {
  const originalEnv = { ...process.env };

  afterEach(() => {
    vi.clearAllMocks();
    process.env = { ...originalEnv };
  });

  it("silently ignores submissions with honeypot filled", async () => {
    const result = await deliverFormEmail({
      subject: "Spam",
      honeypot: "http://spam.example.com",
      fields: { name: "Bot" },
    });

    expect(result).toEqual({ ok: true });
    expect(createTransportMock).not.toHaveBeenCalled();
  });

  it("returns an error when SMTP environment variables are missing", async () => {
    delete process.env["SMTP_HOST"];
    delete process.env["SMTP_USER"];
    delete process.env["SMTP_PASS"];

    const result = await deliverFormEmail({
      subject: "Test",
      fields: { fullName: "Arun" },
    });

    expect(result.ok).toBe(false);
    expect(result.message).toContain("SMTP_HOST");
    expect(createTransportMock).not.toHaveBeenCalled();
  });

  it("sends escaped HTML email with attachments and replyTo via Nodemailer", async () => {
    process.env["SMTP_HOST"] = "smtp.example.com";
    process.env["SMTP_PORT"] = "465";
    process.env["SMTP_USER"] = "sender@example.com";
    process.env["SMTP_PASS"] = "app-password";
    process.env["CONTACT_TO_EMAIL"] = "hq@ljktamilnadu.com";

    const result = await deliverFormEmail({
      subject: "New LJK IT Wing Profile\r\nInjected: Header",
      replyTo: "arun@example.com",
      fields: {
        fullName: '<script>alert("xss")</script>',
      },
      attachments: [
        {
          fieldName: "applicantPhoto",
          filename: "photo.png",
          contentType: "image/png",
          contentBase64: btoa("image-bytes"),
        },
      ],
    });

    expect(result).toEqual({ ok: true });
    expect(createTransportMock).toHaveBeenCalledWith({
      host: "smtp.example.com",
      port: 465,
      secure: true,
      auth: {
        user: "sender@example.com",
        pass: "app-password",
      },
    });

    expect(sendMailMock).toHaveBeenCalledTimes(1);
    const mailOptions = sendMailMock.mock.calls[0]?.[0] as {
      from: string;
      to: string;
      subject: string;
      replyTo: string;
      html: string;
      attachments: Array<{ filename: string; contentType: string; content: Buffer }>;
    };
    expect(mailOptions.from).toBe("sender@example.com");
    expect(mailOptions.to).toBe("hq@ljktamilnadu.com");
    expect(mailOptions.subject).toBe("New LJK IT Wing Profile Injected: Header");
    expect(mailOptions.replyTo).toBe("arun@example.com");
    expect(mailOptions.html).not.toContain("<script>");
    expect(mailOptions.html).toContain("&lt;script&gt;");
    expect(mailOptions.attachments).toHaveLength(1);
    expect(mailOptions.attachments[0]?.filename).toBe("photo.png");
    expect(mailOptions.attachments[0]?.content.toString()).toBe("image-bytes");
  });

  it("returns an error when Nodemailer fails to send", async () => {
    process.env["SMTP_HOST"] = "smtp.example.com";
    process.env["SMTP_USER"] = "sender@example.com";
    process.env["SMTP_PASS"] = "wrong-password";
    sendMailMock.mockRejectedValueOnce(new Error("Invalid login"));

    const result = await deliverFormEmail({
      subject: "Test",
      fields: { fullName: "Arun" },
    });

    expect(result.ok).toBe(false);
    expect(result.message).toContain("Unable to send");
  });
});
