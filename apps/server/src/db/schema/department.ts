import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const department = sqliteTable("department", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  nameofdepartment: text().notNull(),
  nameofHOD: text().notNull(),
});
