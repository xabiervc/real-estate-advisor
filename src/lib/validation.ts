import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(200),
  phone: z.string().max(40).optional(),
  budget: z.string().max(40).optional(),
  message: z.string().min(10).max(2000),
  honeypot: z.string().max(0).optional()
});

export type ContactInput = z.infer<typeof contactSchema>;
