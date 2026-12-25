import { httpClient } from "@/lib/httpClient";
import { exampleItemListSchema } from "@/features/example/schemas";
import type { ExampleItem } from "@/features/example/types";

export async function fetchExampleItems(signal?: AbortSignal): Promise<ExampleItem[]> {
  const raw = await httpClient.get<unknown>("/examples", { signal });
  return exampleItemListSchema.parse(raw);
}
