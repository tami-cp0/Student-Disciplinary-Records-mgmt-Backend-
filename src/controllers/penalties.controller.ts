import { Request, Response } from 'express';
import { db } from '../db/connection';
import { penalties } from '../db/schema';
import { eq } from 'drizzle-orm';

export const getAllPenalties = async (req: Request, res: Response) => {
	try {
		const result = await db.select().from(penalties);
		res.json(result);
	} catch (error) {
		res.status(500).json({ error: 'Failed to fetch penalties' });
	}
};

export const getPenaltyById = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const penaltyId = parseInt(id);

		if (isNaN(penaltyId)) {
			return res.status(400).json({ error: 'Invalid penalty ID' });
		}

		const result = await db
			.select()
			.from(penalties)
			.where(eq(penalties.id, penaltyId));
		if (!result) {
			return res.status(404).json({ error: 'Penalty not found' });
		}
		res.json(result);
	} catch (error) {
		res.status(500).json({ error: 'Failed to fetch penalty' });
	}
};

export const createPenalty = async (req: Request, res: Response) => {
	try {
		const { case_id, type, duration } = req.body;

		if (!case_id || !type || !duration) {
			return res
				.status(400)
				.json({ error: 'Case ID, type, and duration are required' });
		}

		const inserted = await db.insert(penalties).values(req.body);
		res.status(201).json({
			id: (inserted as any).insertId ?? null,
			message: 'Penalty created',
		});
	} catch (error) {
		res.status(500).json({ error: 'Failed to create penalty' });
	}
};

export const updatePenalty = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const penaltyId = parseInt(id);

		if (isNaN(penaltyId)) {
			return res.status(400).json({ error: 'Invalid penalty ID' });
		}

		if (Object.keys(req.body).length === 0) {
			return res
				.status(400)
				.json({ error: 'No data provided for update' });
		}

		await db
			.update(penalties)
			.set(req.body)
			.where(eq(penalties.id, penaltyId));
		res.json({ message: 'Penalty updated' });
	} catch (error) {
		res.status(500).json({ error: 'Failed to update penalty' });
	}
};

export const deletePenalty = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const penaltyId = parseInt(id);

		if (isNaN(penaltyId)) {
			return res.status(400).json({ error: 'Invalid penalty ID' });
		}

		await db.delete(penalties).where(eq(penalties.id, penaltyId));
		res.json({ message: 'Penalty deleted' });
	} catch (error) {
		res.status(500).json({ error: 'Failed to delete penalty' });
	}
};
