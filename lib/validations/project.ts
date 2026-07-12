import { z } from "zod";

// THE centralised project schema (TZ §8). One file. One schema. Three consumers:
//   1. the dialog form   — useForm({ resolver: zodResolver(projectSchema) })
//   2. the API route     — projectSchema.safeParse(body)
//   3. TypeScript        — ProjectInput = z.infer<typeof projectSchema>
// If a rule is written twice, this step is not done.
//
// Messages are catalogue KEYS (TZ §10), not literal copy. Each maps to the
// `Validation` namespace in messages/en.json + ru.json. The consumers render
// them translated: the form via `t(error.message)` (useTranslations("Validation")),
// server 400s return the key for the client to translate. Rules still live once.
export const projectSchema = z.object({
  title:       z.string().min(2, "titleShort").max(80),
  description: z.string().min(10, "sentence").max(300),
  longDesc:    z.string().max(2000).optional(),
  status:      z.enum(["FINISHED", "IN_PROGRESS", "HALF_DONE"]),
  techStack:   z.array(z.string().min(1)).min(1, "techStack"),
  liveUrl:     z.string().url("url").optional().or(z.literal("")),
  repoUrl:     z.string().url("url").optional().or(z.literal("")),
  order:       z.coerce.number().int().min(0).default(0),
});

export const updateProjectSchema = projectSchema.partial();
export type ProjectInput = z.infer<typeof projectSchema>;
