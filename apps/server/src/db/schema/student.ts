import { relations } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { department } from "./department";

export const student = sqliteTable("student", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  firstName: text().notNull(),
  secondName: text(),
  lastName: text().notNull(),
  admissionNumber: text().notNull(),
  level: integer().default(100),
  departmentId: integer("department_id").references(() => department.id),
  createdAt: integer("created_at", { mode: "timestamp" }),
  updatedAt: integer("updated_at", { mode: "timestamp" }),
});

export const studentRelations = relations(student, ({ one }) => ({
  department: one(department, {
    fields: [student.departmentId],
    references: [department.id],
  }),
}));
