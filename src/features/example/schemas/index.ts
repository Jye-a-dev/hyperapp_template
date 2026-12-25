import { z } from "zod";

export const exampleItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().trim().min(1).max(120),
  completed: z.boolean(),
});

export const exampleItemListSchema = z.array(exampleItemSchema);

export const createExampleInputSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Task title must be at least 2 characters.")
    .max(120, "Task title must be at most 120 characters."),
});

export type CreateExampleInput = z.infer<typeof createExampleInputSchema>;
