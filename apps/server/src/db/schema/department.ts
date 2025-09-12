import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { courses } from "./courses";
import { Relation, relations, Relations } from "drizzle-orm";

export const department = sqliteTable("department", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  nameofdepartment: text().notNull(),
  nameofHOD: text().notNull(),
  coursesId: integer("courses_id").references(() => courses.id),
  createdAt: integer("created_at", { mode: "timestamp" }),
  updatedAt: integer("updated_at", { mode: "timestamp" }),
});

export const departmentRelations = relations(department, ({ one }) => ({
  courses: one(courses, {
    fields: [department.coursesId],
    references: [courses.id],
  }),
}));
