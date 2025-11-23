// Panels schema
import {
	mysqlTable,
	int,
	mysqlEnum,
	datetime,
	text,
	timestamp,
} from 'drizzle-orm/mysql-core';
import { cases } from './cases';

export const panels = mysqlTable('panels', {
	id: int('id').primaryKey().autoincrement(),
	caseId: int('case_id')
		.notNull()
		.unique()
		.references(() => cases.id),
	status: mysqlEnum('status', [
		'scheduled',
		'reviewing',
		'concluded',
	]).default('scheduled'),
	meetingDate: datetime('meeting_date'),
	notes: text('notes'),
	createdAt: timestamp('created_at').defaultNow(),
	updatedAt: timestamp('updated_at').defaultNow().onUpdateNow(),
});
