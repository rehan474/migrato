import { z } from "zod";

// Accepts Saudi mobile numbers in local (05XXXXXXXX) or international (+9665XXXXXXXX) format
const saudiPhoneRegex = /^(?:\+966|00966|0)?5\d{8}$/;

export const eligibilitySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name"),
  phone: z
    .string()
    .trim()
    .regex(saudiPhoneRegex, "Enter a valid Saudi phone/WhatsApp number"),
  email: z.string().trim().email("Enter a valid email address"),
  visaType: z.string().min(1, "Please select a visa type"),
  preferredCountry: z.string().min(1, "Please select a preferred country"),
  background: z
    .string()
    .trim()
    .min(10, "Tell us a little about your background (min. 10 characters)"),
});

export type EligibilityFormValues = z.infer<typeof eligibilitySchema>;
