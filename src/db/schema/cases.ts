// Cases schema
import {
	mysqlTable,
	int,
	varchar,
	text,
	datetime,
	mysqlEnum,
} from 'drizzle-orm/mysql-core';
import { students } from './students';
import { staff } from './staff';

export const cases = mysqlTable('cases', {
	id: int('id').primaryKey().autoincrement(),
	studentId: int('student_id')
		.notNull()
		.references(() => students.id),
	reportedByStaffId: int('reported_by_staff_id')
		.notNull()
		.references(() => staff.id),
	title: varchar('title', { length: 255 }).notNull(),
	description: text('description').notNull(),
	incidentDate: datetime('incident_date').notNull(),
	status: mysqlEnum('status', [
		'open',
		'under_review',
		'panel_scheduled',
		'closed',
	]).default('open'),
});
