import { Request, Response } from 'express';
import { db } from '../db/connection';
import { panelMembers } from '../db/schema';
import { eq } from 'drizzle-orm';

export const getAllPanelMembers = async (req: Request, res: Response) => {
	try {
		const result = await db.select().from(panelMembers);
		res.json(result);
	} catch (error) {
		res.status(500).json({ error: 'Failed to fetch panel members' });
	}
};

export const getPanelMemberById = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const memberId = parseInt(id);

		if (isNaN(memberId)) {
			return res.status(400).json({ error: 'Invalid panel member ID' });
		}

		const result = await db
			.select()
			.from(panelMembers)
			.where(eq(panelMembers.id, memberId));
		if (!result) {
			return res.status(404).json({ error: 'Panel member not found' });
		}
		res.json(result);
	} catch (error) {
		res.status(500).json({ error: 'Failed to fetch panel member' });
	}
};

export const createPanelMember = async (req: Request, res: Response) => {
	try {
		const { panel_id, staff_id } = req.body;

		if (!panel_id || !staff_id) {
			return res
				.status(400)
				.json({ error: 'Panel ID and Staff ID are required' });
		}

		const inserted = await db.insert(panelMembers).values(req.body);
		res.status(201).json({
			id: (inserted as any).insertId ?? null,
			message: 'Panel member created',
		});
	} catch (error) {
		res.status(500).json({ error: 'Failed to create panel member' });
	}
};

export const updatePanelMember = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const memberId = parseInt(id);

		if (isNaN(memberId)) {
			return res.status(400).json({ error: 'Invalid panel member ID' });
		}

		if (Object.keys(req.body).length === 0) {
			return res
				.status(400)
				.json({ error: 'No data provided for update' });
		}

		await db
			.update(panelMembers)
			.set(req.body)
			.where(eq(panelMembers.id, memberId));
		res.json({ message: 'Panel member updated' });
	} catch (error) {
		res.status(500).json({ error: 'Failed to update panel member' });
	}
};

export const deletePanelMember = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const memberId = parseInt(id);

		if (isNaN(memberId)) {
			return res.status(400).json({ error: 'Invalid panel member ID' });
		}

		await db.delete(panelMembers).where(eq(panelMembers.id, memberId));
		res.json({ message: 'Panel member deleted' });
	} catch (error) {
		res.status(500).json({ error: 'Failed to delete panel member' });
	}
};
