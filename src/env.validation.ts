import z from 'zod';

export const envSchema = z.object({
  JWT_SECRET: z.string(),
  MONGO_URI: z.string(),
  APP_NAME: z.string(),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
});

export function validate(config: Record<string, unknown>) {
  const result = envSchema.safeParse(config);

  if (!result.success) {
    throw new Error(`Config validation error:`, result.error);
  }

  return result.data;
}

export type Env = z.infer<typeof envSchema>;
