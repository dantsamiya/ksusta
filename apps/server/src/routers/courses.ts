import z, { string } from "zod";
import { eq } from "drizzle-orm";
import { db } from "../db";
import { publicProcedure } from "../lib/orpc";
import { courses } from "@/db/schema/courses";

export const coursesRouter = {
  getAll: publicProcedure.handler(async () => {
    return await db.select().from(courses);
  }),

  create: publicProcedure
    .input(
      z.object({
        coursesName: z.string().min(1),
        coursesCode: z.string().min(1),
        coursesGrade: z.string().min(1),
        coursesTutor: z.string().min(1),
      })
    )
    .handler(async ({ input }) => {
      return await db.insert(courses).values(input);
    }),

  update: publicProcedure
    .input(
      z.object({
        id: z.number(),
        coursesName: z.string().optional(),
        coursesCode: z.string().optional(),
        coursesGrade: z.string().optional(),
        coursesTutor: z.string().optional(),
      })
    )
    .handler(async ({ input }) => {
      return await db
        .update(courses)
        .set(input)
        .where(eq(courses.id, input.id));
    }),

  delete: publicProcedure
    .input(z.object({ id: z.number() }))
    .handler(async ({ input }) => {
      return await db.delete(courses).where(eq(courses.id, input.id));
    }),
};
