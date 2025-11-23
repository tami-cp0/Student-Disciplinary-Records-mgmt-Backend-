import { Request, Response } from 'express';
import { db } from '../db/connection';
import { panels } from '../db/schema';
import { eq } from 'drizzle-orm';

export const getAllPanels = async (req: Request, res: Response) => {
	try {
		const result = await db.select().from(panels);
		res.json(result);
	} catch (error) {
		res.status(500).json({ error: 'Failed to fetch panels' });
	}
};

export const getPanelById = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const panelId = parseInt(id);

		if (isNaN(panelId)) {
			return res.status(400).json({ error: 'Invalid panel ID' });
		}

		const result = await db
			.select()
			.from(panels)
			.where(eq(panels.id, panelId));
		if (!result || result.length === 0) {
			return res.status(404).json({ error: 'Panel not found' });
		}
		res.json(result[0]);
	} catch (error) {
		res.status(500).json({ error: 'Failed to fetch panel' });
	}
};

export const createPanel = async (req: Request, res: Response) => {
	try {
		const { case_id } = req.body;

		if (!case_id) {
			return res.status(400).json({ error: 'Case ID is required' });
		}

		const result = await db.insert(panels).values(req.body);
		const insertId = (result as any).insertId ?? undefined;
		res.status(201).json({ id: insertId, message: 'Panel created' });
	} catch (error) {
		res.status(500).json({ error: 'Failed to create panel' });
	}
};

export const updatePanel = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const panelId = parseInt(id);

		if (isNaN(panelId)) {
			return res.status(400).json({ error: 'Invalid panel ID' });
		}

		if (Object.keys(req.body).length === 0) {
			return res
				.status(400)
				.json({ error: 'No data provided for update' });
		}

		await db.update(panels).set(req.body).where(eq(panels.id, panelId));
		res.json({ message: 'Panel updated' });
	} catch (error) {
		res.status(500).json({ error: 'Failed to update panel' });
	}
};

export const deletePanel = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const panelId = parseInt(id);

		if (isNaN(panelId)) {
			return res.status(400).json({ error: 'Invalid panel ID' });
		}

		await db.delete(panels).where(eq(panels.id, panelId));
		res.json({ message: 'Panel deleted' });
	} catch (error) {
		res.status(500).json({ error: 'Failed to delete panel' });
	}
};
