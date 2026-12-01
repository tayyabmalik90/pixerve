import { z } from "zod";

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  whatsapp: z.string().trim().min(8, "Enter a valid WhatsApp number").max(20).regex(/^[+0-9\s-]+$/, "Numbers only, with country code"),
  salon: z.string().trim().min(2, "Please enter your salon name").max(100),
  city: z.string().trim().min(2, "Please enter your city").max(60),
  email: z.union([z.literal(""), z.string().trim().email("Enter a valid email")]).optional(),
  hasWebsite: z.enum(["yes", "no"]).optional(),
  social: z.string().trim().max(200).optional(),
  needs: z.array(z.string()).max(10).optional(),
  style: z.string().max(30).optional(),
  notes: z.string().trim().max(1000).optional(),
  callTime: z.string().max(30).optional(),
  consent: z.literal(true, { error: "Please tick this box so we can contact you" }),
  website_url: z.string().max(0).optional(), // honeypot
  utm: z.record(z.string(), z.string()).optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;
