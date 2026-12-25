import { z } from "zod";

const envSchema = z.object({
  VITE_APP_TITLE: z.string().min(1).default("Hyperapp Template"),
  VITE_API_BASE_URL: z.url().default("https://api.example.com"),
});

const parsedEnv = envSchema.safeParse({
  VITE_APP_TITLE: import.meta.env.VITE_APP_TITLE,
  VITE_API_BASE_URL: import.meta.env.VITE_API_BASE_URL,
});

if (!parsedEnv.success) {
  const formatted = z.flattenError(parsedEnv.error);
  throw new Error(`Invalid environment configuration: ${JSON.stringify(formatted.fieldErrors)}`);
}

export const env = parsedEnv.data;
