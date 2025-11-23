// Departments schema
import { mysqlTable, int, varchar } from 'drizzle-orm/mysql-core';

export const departments = mysqlTable('departments', {
	id: int('id').primaryKey().autoincrement(),
	name: varchar('name', { length: 255 }).notNull(),
});
