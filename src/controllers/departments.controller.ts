import { Request, Response } from 'express';
import { db } from '../db/connection';
import { departments } from '../db/schema';
import { eq } from 'drizzle-orm';

export const getAllDepartments = async (req: Request, res: Response) => {
	try {
		const result = await db.select().from(departments);
		res.json(result);
	} catch (error) {
		res.status(500).json({ error: 'Failed to fetch departments' });
	}
};

export const getDepartmentById = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const deptId = parseInt(id);

		if (isNaN(deptId)) {
			return res.status(400).json({ error: 'Invalid department ID' });
		}

		const result = await db
			.select()
			.from(departments)
			.where(eq(departments.id, deptId));
		if (!result || result.length === 0) {
			return res.status(404).json({ error: 'Department not found' });
		}
		res.json(result[0]);
	} catch (error) {
		res.status(500).json({ error: 'Failed to fetch department' });
	}
};

export const createDepartment = async (req: Request, res: Response) => {
	try {
		const { name } = req.body;

		if (!name) {
			return res
				.status(400)
				.json({ error: 'Department name is required' });
		}

		const result = await db.insert(departments).values(req.body);
		res.status(201).json({
			id: (result as any).insertId ?? null,
			message: 'Department created',
		});
	} catch (error) {
		res.status(500).json({ error: 'Failed to create department' });
	}
};

export const updateDepartment = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const deptId = parseInt(id);

		if (isNaN(deptId)) {
			return res.status(400).json({ error: 'Invalid department ID' });
		}

		if (Object.keys(req.body).length === 0) {
			return res
				.status(400)
				.json({ error: 'No data provided for update' });
		}

		await db
			.update(departments)
			.set(req.body)
			.where(eq(departments.id, deptId));
		res.json({ message: 'Department updated' });
	} catch (error) {
		res.status(500).json({ error: 'Failed to update department' });
	}
};

export const deleteDepartment = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const deptId = parseInt(id);

		if (isNaN(deptId)) {
			return res.status(400).json({ error: 'Invalid department ID' });
		}

		await db.delete(departments).where(eq(departments.id, deptId));
		res.json({ message: 'Department deleted' });
	} catch (error) {
		res.status(500).json({ error: 'Failed to delete department' });
	}
};
