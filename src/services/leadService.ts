import { EligibilityFormValues } from "@/lib/validation";

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT;

export interface LeadSubmissionResult {
  success: boolean;
  message: string;
}

/**
 * Submits the eligibility assessment form to Formspree, which forwards it by
 * email to whatever address the Formspree form is configured with (set that
 * up once at formspree.io — see README "Connecting the lead form" section).
 *
 * Falls back to a clearly-labelled mock in development if no endpoint is
 * configured yet, so the UI can be built/tested without pretending a lead
 * was actually delivered.
 */
export async function submitEligibilityForm(
  values: EligibilityFormValues
): Promise<LeadSubmissionResult> {
  if (!FORMSPREE_ENDPOINT) {
    if (import.meta.env.DEV) {
      console.warn(
        "[leadService] VITE_FORMSPREE_ENDPOINT is not set — using local mock submission. " +
          "Create a form at https://formspree.io pointed at info@migratoglobals.com and set " +
          "VITE_FORMSPREE_ENDPOINT before going to production."
      );
      await new Promise((resolve) => setTimeout(resolve, 900));
      return {
        success: true,
        message: "Mock submission accepted (no Formspree endpoint configured).",
      };
    }
    return {
      success: false,
      message: "Lead service is not configured. Please contact us on WhatsApp instead.",
    };
  }

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Required by Formspree to return JSON instead of redirecting.
        Accept: "application/json",
      },
      body: JSON.stringify({
        // Human-readable subject line for the email Formspree sends.
        _subject: `New eligibility assessment — ${values.fullName} (${values.visaType})`,
        _replyto: values.email,
        fullName: values.fullName,
        phone: values.phone,
        email: values.email,
        visaType: values.visaType,
        preferredCountry: values.preferredCountry,
        background: values.background,
      }),
    });

    if (!response.ok) {
      const data = await response.json().catch(() => null);
      const detail = data?.errors?.map((e: { message: string }) => e.message).join(", ");
      return {
        success: false,
        message: detail || "We couldn't submit your request. Please try again or use WhatsApp.",
      };
    }

    return { success: true, message: "Your eligibility request has been received." };
  } catch {
    return {
      success: false,
      message: "Network error — please check your connection and try again.",
    };
  }
}
