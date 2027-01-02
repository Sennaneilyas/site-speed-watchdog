import { z } from "zod";

export const dependencyStatusSchema = z.enum(["up", "down"]);

export const healthSchema = z.object({
  status: z.enum(["ok", "error"]),
  checks: z.object({
    postgres: dependencyStatusSchema,
    redis: dependencyStatusSchema,
  }),
});

export type DependencyStatus = z.infer<typeof dependencyStatusSchema>;
export type Health = z.infer<typeof healthSchema>;
