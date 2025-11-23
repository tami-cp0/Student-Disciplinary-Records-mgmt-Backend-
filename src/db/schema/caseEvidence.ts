// Case Evidence schema
import {
	mysqlTable,
	int,
	varchar,
	text,
	binary,
	timestamp,
} from 'drizzle-orm/mysql-core';
import { cases } from './cases';

export const caseEvidence = mysqlTable('case_evidence', {
	id: int('id').primaryKey().autoincrement(),
	caseId: int('case_id')
		.notNull()
		.references(() => cases.id),
	fileType: varchar('file_type', { length: 50 }).notNull(),
	fileData: binary('file_data').notNull(),
	description: text('description'),
	uploadedAt: timestamp('uploaded_at').defaultNow(),
});
