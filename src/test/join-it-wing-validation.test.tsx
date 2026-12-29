import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { toastErrorMock, toastSuccessMock, submitFormViaEmailMock } = vi.hoisted(() => ({
  toastErrorMock: vi.fn(),
  toastSuccessMock: vi.fn(),
  submitFormViaEmailMock: vi.fn().mockResolvedValue({ ok: true }),
}));

vi.mock("sonner", () => ({
  toast: {
    error: toastErrorMock,
    success: toastSuccessMock,
  },
  Toaster: () => null,
}));

vi.mock("@/lib/form-submit", () => ({
  CONTACT_TO_EMAIL: "hq@ljktamilnadu.com",
  submitFormViaEmail: submitFormViaEmailMock,
}));

import { routeTree } from "@/routeTree.gen";

async function renderJoinPage() {
  const queryClient = new QueryClient();
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ["/join-it-wing"] }),
    context: { queryClient },
  });

  await act(async () => {
    await router.load();
  });

  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);

  await act(async () => {
    root.render(
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>,
    );
  });

  return { container, root };
}

function setInputValue(
  el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement,
  value: string,
) {
  const proto =
    el instanceof HTMLTextAreaElement
      ? HTMLTextAreaElement.prototype
      : el instanceof HTMLSelectElement
        ? HTMLSelectElement.prototype
        : HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
  setter?.call(el, value);
  el.dispatchEvent(new Event("input", { bubbles: true }));
  el.dispatchEvent(new Event("change", { bubbles: true }));
}

describe("Join IT Wing mandatory field validation", () => {
  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  });

  afterEach(() => {
    document.body.innerHTML = "";
    vi.clearAllMocks();
  });

  it("blocks empty submission, shows toast error notification, highlights photo/Aadhaar/fields, and clears field errors on input", async () => {
    const { container, root } = await renderJoinPage();
    const form = container.querySelector("form") as HTMLFormElement;
    expect(form).not.toBeNull();

    await act(async () => {
      form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    });

    expect(submitFormViaEmailMock).not.toHaveBeenCalled();
    expect(toastErrorMock).toHaveBeenCalledTimes(1);
    expect(toastErrorMock.mock.calls[0]?.[0]).toContain("mandatory fields missing or invalid");

    // Inline summary alert shows missing photo and fields
    expect(container.textContent).toContain("Please complete all mandatory fields");
    expect(container.textContent).toContain("Applicant Photograph");

    // Key containers marked with error class
    expect(container.querySelector("#applicantPhotoBox")?.classList.contains("has-error")).toBe(
      true,
    );
    expect(container.querySelector("#aadhaarDocumentBox")?.classList.contains("has-error")).toBe(
      true,
    );
    expect(container.querySelector("#declarationCheck")?.classList.contains("has-error")).toBe(
      true,
    );

    const fullNameInput = container.querySelector("#fullName") as HTMLInputElement;
    expect(fullNameInput.getAttribute("aria-invalid")).toBe("true");

    // Typing clears that specific field error immediately
    await act(async () => {
      setInputValue(fullNameInput, "Arun Kumar");
    });

    expect(fullNameInput.getAttribute("aria-invalid")).toBe("false");

    await act(async () => {
      root.unmount();
    });
  });

  it("requires Applicant Photograph, Aadhaar Card upload, and Other skill when Other is checked", async () => {
    const { container, root } = await renderJoinPage();
    const form = container.querySelector("form") as HTMLFormElement;

    const fieldValues: Record<string, string> = {
      fullName: "Arun Kumar",
      fatherOrHusbandName: "Suresh",
      gender: "male",
      age: "28",
      dateOfBirth: "1998-05-10",
      education: "B.E.",
      profession: "Engineer",
      mobileNumber: "9876543210",
      whatsappNumber: "9876543210",
      emailAddress: "arun@example.com",
      positionApplying: "Coordinator",
      currentPosition: "Member",
      district: "Chennai",
      unionTownArea: "Adyar",
      constituency: "Velachery",
      zoneWard: "Ward 170",
      politicalExperience: "2 years",
      itWingExperience: "1 year",
      residentialAddress: "12 Main Road",
      addressArea: "Adyar",
      addressCity: "Chennai",
      addressDistrict: "Chennai",
      pinCode: "600020",
      socialInstagram: "@arun",
      socialFacebook: "fb.com/arun",
      socialX: "@arun_x",
      socialYoutube: "youtube.com/@arun",
      socialOther: "linkedin.com/in/arun",
      contribution: "Digital design and outreach",
      aadhaarNumber: "1234 5678 9012",
      declarationDate: "2026-12-29",
      declarationPlace: "Chennai",
      applicantSignature: "Arun Kumar",
    };

    await act(async () => {
      for (const [id, value] of Object.entries(fieldValues)) {
        const el = container.querySelector(`#${id}`) as
          HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null;
        if (el) setInputValue(el, value);
      }

      const otherCheckbox = container.querySelector(
        'input[type="checkbox"][name="interest"][value="Other"]',
      ) as HTMLInputElement;
      otherCheckbox.click();

      const declCheckbox = container.querySelector(
        '#declarationCheck input[type="checkbox"]',
      ) as HTMLInputElement;
      declCheckbox.click();
    });

    await act(async () => {
      form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    });

    expect(submitFormViaEmailMock).not.toHaveBeenCalled();
    expect(toastErrorMock).toHaveBeenCalledTimes(1);
    expect(toastErrorMock.mock.calls[0]?.[0]).toContain("3 mandatory fields missing or invalid");
    expect(container.textContent).toContain("Applicant Photograph");
    expect(container.textContent).toContain("Other Skill");
    expect(container.textContent).toContain("Aadhaar Card Upload");

    await act(async () => {
      root.unmount();
    });
  });
});
