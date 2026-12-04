import { z } from 'zod';

// Env vars always arrive as strings, so `coerce` converts "3001" to 3001
// before the number checks run. Variables without a default are required.
export const envSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
});

export type Env = z.infer<typeof envSchema>;
