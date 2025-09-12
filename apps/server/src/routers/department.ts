import z from "zod";
import { eq } from "drizzle-orm";
import { db } from "../db";
import { department } from "@/db/schema/department";
import { publicProcedure } from "../lib/orpc";
import { courses } from "@/db/schema/courses";

export const departmentRouter = {
  getAll: publicProcedure.handler(async () => {
    return await db.select().from(department);
  }),

  create: publicProcedure
    .input(
      z.object({
        nameofdepartment: z.string().min(1),
        nameofHOD: z.string().min(1),
        coursesId: z.int().optional(),
        createdAt: z.date().optional(),
        updatedAt: z.date().optional(),
      })
    )
    .handler(async ({ input }) => {
      return await db.insert(department).values(input);
    }),

  update: publicProcedure
    .input(
      z.object({
        id: z.number(),
        nameofdepartment: z.string().optional(),
        nameofHOD: z.string().optional(),
        coursesId: z.int().optional(),
        updatedAt: z.date().optional(),
      })
    )
    .handler(async ({ input }) => {
      return await db
        .update(department)
        .set(input)
        .where(eq(department.id, input.id));
    }),

  delete: publicProcedure
    .input(z.object({ id: z.number() }))
    .handler(async ({ input }) => {
      return await db.delete(department).where(eq(department.id, input.id));
    }),
};
