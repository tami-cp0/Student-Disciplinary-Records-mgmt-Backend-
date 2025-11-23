import { Request, Response } from 'express';
import { db } from '../db/connection';
import { caseEvidence } from '../db/schema';
import { eq } from 'drizzle-orm';

export const getAllCaseEvidence = async (req: Request, res: Response) => {
	try {
		const result = await db.select().from(caseEvidence);
		res.json(result);
	} catch (error) {
		res.status(500).json({ error: 'Failed to fetch case evidence' });
	}
};

export const getCaseEvidenceById = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const evidenceId = parseInt(id);

		if (isNaN(evidenceId)) {
			return res.status(400).json({ error: 'Invalid evidence ID' });
		}

		const result = await db
			.select()
			.from(caseEvidence)
			.where(eq(caseEvidence.id, evidenceId));
		if (!result) {
			return res.status(404).json({ error: 'Case evidence not found' });
		}
		res.json(result);
	} catch (error) {
		res.status(500).json({ error: 'Failed to fetch case evidence' });
	}
};

export const createCaseEvidence = async (req: Request, res: Response) => {
	try {
		const { case_id, file_type, file_data } = req.body;

		if (!case_id || !file_type || !file_data) {
			return res.status(400).json({
				error: 'Case ID, file type, and file data are required',
			});
		}

		const inserted = await db.insert(caseEvidence).values(req.body);
		res.status(201).json({
			id: (inserted as any).insertId ?? null,
			message: 'Case evidence created',
		});
	} catch (error) {
		res.status(500).json({ error: 'Failed to create case evidence' });
	}
};

export const updateCaseEvidence = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const evidenceId = parseInt(id);

		if (isNaN(evidenceId)) {
			return res.status(400).json({ error: 'Invalid evidence ID' });
		}

		if (Object.keys(req.body).length === 0) {
			return res
				.status(400)
				.json({ error: 'No data provided for update' });
		}

		await db
			.update(caseEvidence)
			.set(req.body)
			.where(eq(caseEvidence.id, evidenceId));
		res.json({ message: 'Case evidence updated' });
	} catch (error) {
		res.status(500).json({ error: 'Failed to update case evidence' });
	}
};

export const deleteCaseEvidence = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const evidenceId = parseInt(id);

		if (isNaN(evidenceId)) {
			return res.status(400).json({ error: 'Invalid evidence ID' });
		}

		await db.delete(caseEvidence).where(eq(caseEvidence.id, evidenceId));
		res.json({ message: 'Case evidence deleted' });
	} catch (error) {
		res.status(500).json({ error: 'Failed to delete case evidence' });
	}
};
