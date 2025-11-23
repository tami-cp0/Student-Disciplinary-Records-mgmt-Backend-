// Staff schema
import { mysqlTable, int, varchar } from 'drizzle-orm/mysql-core';
import { departments } from './departments';

export const staff = mysqlTable('staff', {
	id: int('id').primaryKey().autoincrement(),
	name: varchar('name', { length: 255 }).notNull(),
	email: varchar('email', { length: 255 }).notNull(),
	departmentId: int('department_id').references(() => departments.id),
});
