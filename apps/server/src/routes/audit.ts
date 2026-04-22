import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { z } from "zod";

export const auditRouter = new Hono();

const auditSubmitSchema = z.object({
  email: z.string().email(),
  courseSlug: z.string().min(1),
  scoreBand: z.enum(["low", "medium", "high"]),
});

auditRouter.post(
  "/submit",
  zValidator("json", auditSubmitSchema),
  async (c) => {
    const { email, courseSlug, scoreBand } = c.req.valid("json");

    console.log(`[AUDIT] ${email} -> ${courseSlug} (${scoreBand})`);

    return c.json({ data: { received: true } }, 201);
  },
);