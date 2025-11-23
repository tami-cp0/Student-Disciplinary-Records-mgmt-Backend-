// Students schema
import { mysqlTable, int, varchar } from 'drizzle-orm/mysql-core';
import { departments } from './departments';

export const students = mysqlTable('students', {
	id: int('id').primaryKey().autoincrement(),
	firstName: varchar('first_name', { length: 255 }).notNull(),
	lastName: varchar('last_name', { length: 255 }).notNull(),
	matricNo: varchar('matric_no', { length: 7 }).notNull().unique(),
	email: varchar('email', { length: 255 }).notNull().unique(),
	departmentId: int('department_id')
		.notNull()
		.references(() => departments.id),
});
