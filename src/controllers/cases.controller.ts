import { Request, Response } from 'express';
import { db } from '../db/connection';
import { cases } from '../db/schema';
import { eq } from 'drizzle-orm';

export const getAllCases = async (req: Request, res: Response) => {
	try {
		const result = await db.select().from(cases);
		res.json(result);
	} catch (error) {
		res.status(500).json({ error: 'Failed to fetch cases' });
	}
};

export const getCaseById = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const caseId = parseInt(id);

		if (isNaN(caseId)) {
			return res.status(400).json({ error: 'Invalid case ID' });
		}

		const result = await db
			.select()
			.from(cases)
			.where(eq(cases.id, caseId))
			.limit(1);
		if (!result) {
			return res.status(404).json({ error: 'Case not found' });
		}
		res.json(result);
	} catch (error) {
		res.status(500).json({ error: 'Failed to fetch case' });
	}
};

export const createCase = async (req: Request, res: Response) => {
	try {
		const {
			student_id,
			reported_by_staff_id,
			title,
			description,
			incident_date,
		} = req.body;

		if (
			!student_id ||
			!reported_by_staff_id ||
			!title ||
			!description ||
			!incident_date
		) {
			return res.status(400).json({ error: 'Missing required fields' });
		}

		const result = await db.insert(cases).values(req.body);
		res.status(201).json({
			id: (result as any).insertId,
			message: 'Case created',
		});
	} catch (error) {
		res.status(500).json({ error: 'Failed to create case' });
	}
};

export const updateCase = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const caseId = parseInt(id);

		if (isNaN(caseId)) {
			return res.status(400).json({ error: 'Invalid case ID' });
		}

		if (Object.keys(req.body).length === 0) {
			return res
				.status(400)
				.json({ error: 'No data provided for update' });
		}

		await db.update(cases).set(req.body).where(eq(cases.id, caseId));
		res.json({ message: 'Case updated' });
	} catch (error) {
		res.status(500).json({ error: 'Failed to update case' });
	}
};

export const deleteCase = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const caseId = parseInt(id);

		if (isNaN(caseId)) {
			return res.status(400).json({ error: 'Invalid case ID' });
		}

		await db.delete(cases).where(eq(cases.id, caseId));
		res.json({ message: 'Case deleted' });
	} catch (error) {
		res.status(500).json({ error: 'Failed to delete case' });
	}
};
