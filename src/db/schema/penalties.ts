// Penalties schema
import {
	mysqlTable,
	int,
	varchar,
	text,
	timestamp,
} from 'drizzle-orm/mysql-core';
import { cases } from './cases';

export const penalties = mysqlTable('penalties', {
	id: int('id').primaryKey().autoincrement(),
	caseId: int('case_id')
		.notNull()
		.unique()
		.references(() => cases.id),
	type: varchar('type', { length: 255 }).notNull(),
	duration: varchar('duration', { length: 255 }).notNull(),
	notes: text('notes'),
	issuedAt: timestamp('issued_at').defaultNow(),
});
