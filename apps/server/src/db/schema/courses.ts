import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const courses = sqliteTable("courses", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  coursesName: text("courses_name").notNull(),
  coursesCode: text("courses_code").notNull(),
  coursesGrade: text("courses_grade").notNull(),
  coursesTutor: text("courses_tutor").notNull(),
});
