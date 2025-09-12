import z from "zod";
import { eq } from "drizzle-orm";
import { db } from "../db";
import { student } from "../db/schema/student";
import { publicProcedure } from "../lib/orpc";
import { department } from "@/db/schema/department";

export const studentRouter = {
  getAll: publicProcedure.handler(async () => {
    return await db
      .select()
      .from(student)
      .leftJoin(department, eq(student.departmentId, department.id));
  }),

  create: publicProcedure
    .input(
      z.object({
        firstName: z.string().min(1),
        secondName: z.string().optional(),
        lastName: z.string().min(1),
        admissionNumber: z.string(),
        level: z.int(),
        departmentId: z.int().optional(),
        createdAt: z.date().optional(),
        updatedAt: z.date().optional(),
      })
    )
    .handler(async ({ input }) => {
      return await db.insert(student).values(input);
    }),

  update: publicProcedure
    .input(
      z.object({
        id: z.number(),
        firstName: z.string().optional(),
        secondName: z.string().optional(),
        lastName: z.string().optional(),
        admissionNumber: z.string().optional(),
        level: z.int().optional(),
        departmentId: z.int().optional(),
        updatedAt: z.date().optional(),
      })
    )
    .handler(async ({ input }) => {
      return await db
        .update(student)
        .set(input)
        .where(eq(student.id, input.id));
    }),

  delete: publicProcedure
    .input(z.object({ id: z.number() }))
    .handler(async ({ input }) => {
      return await db.delete(student).where(eq(student.id, input.id));
    }),
};
