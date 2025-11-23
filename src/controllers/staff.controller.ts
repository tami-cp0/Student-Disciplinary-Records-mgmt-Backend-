import { Request, Response } from 'express';
import { db } from '../db/connection';
import { staff } from '../db/schema';
import { eq } from 'drizzle-orm';

export const getAllStaff = async (req: Request, res: Response) => {
	try {
		const result = await db.select().from(staff);
		res.json(result);
	} catch (error) {
		console.error('Error in getAllStaff:', error);
		res.status(500).json({ error: 'Failed to fetch staff' });
	}
};

export const getStaffById = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const staffId = parseInt(id);

		if (isNaN(staffId)) {
			return res.status(400).json({ error: 'Invalid staff ID' });
		}

		const result = await db
			.select()
			.from(staff)
			.where(eq(staff.id, staffId))
			.limit(1);
		if (!result) {
			return res.status(404).json({ error: 'Staff not found' });
		}
		res.json(result);
	} catch (error) {
		res.status(500).json({ error: 'Failed to fetch staff' });
	}
};

export const createStaff = async (req: Request, res: Response) => {
	try {
		const { name, email } = req.body;

		if (!name || !email) {
			return res
				.status(400)
				.json({ error: 'Name and email are required' });
		}

		const result = await db.insert(staff).values(req.body);
		res.status(201).json({
			id: (result as any).insertId,
			message: 'Staff created',
		});
	} catch (error) {
		console.error('Error in createStaff:', error);
		res.status(500).json({ error: 'Failed to create staff' });
	}
};

export const updateStaff = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const staffId = parseInt(id);

		if (isNaN(staffId)) {
			return res.status(400).json({ error: 'Invalid staff ID' });
		}

		if (Object.keys(req.body).length === 0) {
			return res
				.status(400)
				.json({ error: 'No data provided for update' });
		}

		await db.update(staff).set(req.body).where(eq(staff.id, staffId));
		res.json({ message: 'Staff updated' });
	} catch (error) {
		res.status(500).json({ error: 'Failed to update staff' });
	}
};

export const deleteStaff = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const staffId = parseInt(id);

		if (isNaN(staffId)) {
			return res.status(400).json({ error: 'Invalid staff ID' });
		}

		await db.delete(staff).where(eq(staff.id, staffId));
		res.json({ message: 'Staff deleted' });
	} catch (error) {
		res.status(500).json({ error: 'Failed to delete staff' });
	}
};
