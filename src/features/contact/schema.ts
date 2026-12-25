import { z } from "zod";

export const topics = [
  "Product questions",
  "Pricing",
  "Hardware",
  "Support",
  "Something else",
] as const;

export const contactSchema = z.object({
  topic: z.enum(topics, { error: "Choose what you need help with." }),
  name: z.string().trim().min(1, "Enter your name.").max(100, "Use 100 characters or fewer."),
  phone: z
    .string()
    .trim()
    .min(1, "Enter your phone or WhatsApp number.")
    .regex(/^\+?[\d\s()-]{7,20}$/, "Enter a valid phone number, such as +00 123 456 789."),
  business: z.string().trim().max(100, "Use 100 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more, at least 10 characters.")
    .max(1000, "Use 1,000 characters or fewer."),
});

export type ContactMessage = z.infer<typeof contactSchema>;
