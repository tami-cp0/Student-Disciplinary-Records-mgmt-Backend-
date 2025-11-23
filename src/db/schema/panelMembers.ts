// Panel Members schema
import { mysqlTable, int, timestamp } from 'drizzle-orm/mysql-core';
import { panels } from './panels';
import { staff } from './staff';

export const panelMembers = mysqlTable('panel_members', {
	id: int('id').primaryKey().autoincrement(),
	panelId: int('panel_id')
		.notNull()
		.references(() => panels.id),
	staffId: int('staff_id')
		.notNull()
		.references(() => staff.id),
	addedAt: timestamp('added_at').defaultNow(),
});
