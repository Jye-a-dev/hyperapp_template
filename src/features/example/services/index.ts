import { createExampleInputSchema } from "@/features/example/schemas";
import type { ExampleItem, ExampleState } from "@/features/example/types";

export const INITIAL_EXAMPLE_ITEMS: readonly ExampleItem[] = [
  { id: "1", title: "Hyperapp v2 pure functional architecture", completed: true },
  { id: "2", title: "TypeScript strict + noUncheckedIndexedAccess", completed: true },
  { id: "3", title: "Tailwind CSS v4 + Zod schema validation", completed: false },
];

export function createInitialExampleState(): ExampleState {
  return {
    items: [...INITIAL_EXAMPLE_ITEMS],
    draftTitle: "",
    errorMessage: null,
  };
}

export function parseCreateExampleTitle(
  rawTitle: string,
): { ok: true; title: string } | { ok: false; error: string } {
  const result = createExampleInputSchema.safeParse({ title: rawTitle });
  if (!result.success) {
    const firstIssue = result.error.issues[0];
    return { ok: false, error: firstIssue?.message ?? "Invalid task title." };
  }
  return { ok: true, title: result.data.title };
}

export function toggleExampleItem(items: readonly ExampleItem[], id: string): ExampleItem[] {
  return items.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item));
}

export function removeExampleItem(items: readonly ExampleItem[], id: string): ExampleItem[] {
  return items.filter((item) => item.id !== id);
}
