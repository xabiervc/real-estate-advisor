import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(40).optional(),
  budget: z.string().trim().max(40).optional(),
  message: z.string().trim().min(10).max(2000),
  consent: z.string().optional(),
  honeypot: z.string().max(200).optional()
});

export type ContactInput = z.infer<typeof contactSchema>;
