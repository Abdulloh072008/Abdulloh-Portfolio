import { z } from "zod";

// Contact-form schema — the single source of rules for the Message model
// (prisma: name / email / body). Same pattern as project.ts: consumed by the
// form (zodResolver), the API route (safeParse), and the inferred type.
// Messages are catalogue KEYS (TZ §10) → the `Validation` namespace in
// messages/en.json + ru.json. Consumers translate via t(error.message).
export const contactSchema = z.object({
  name:  z.string().min(2, "nameShort").max(80),
  email: z.string().email("email"),
  body:  z.string().min(10, "sentence").max(1000),
});

export type ContactInput = z.infer<typeof contactSchema>;
