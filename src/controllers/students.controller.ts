import { Request, Response } from 'express';
import { db } from '../db/connection';
import { students } from '../db/schema';
import { eq } from 'drizzle-orm';

export const getAllStudents = async (req: Request, res: Response) => {
	try {
		const result = await db.select().from(students);
		res.json(result);
	} catch (error) {
		res.status(500).json({ error: 'Failed to fetch students' });
	}
};

export const getStudentById = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const studentId = parseInt(id);

		if (isNaN(studentId)) {
			return res.status(400).json({ error: 'Invalid student ID' });
		}

		const result = await db
			.select()
			.from(students)
			.where(eq(students.id, studentId));
		if (!result || result.length === 0) {
			return res.status(404).json({ error: 'Student not found' });
		}
		res.json(result[0]);
	} catch (error) {
		res.status(500).json({ error: 'Failed to fetch student' });
	}
};

export const createStudent = async (req: Request, res: Response) => {
	try {
		const { first_name, last_name, matric_no, email, department_id } =
			req.body;

		if (
			!first_name ||
			!last_name ||
			!matric_no ||
			!email ||
			!department_id
		) {
			return res.status(400).json({ error: 'Missing required fields' });
		}

		if (matric_no.length !== 7) {
			return res
				.status(400)
				.json({ error: 'Matric number must be 7 characters' });
		}

		const result = await db.insert(students).values(req.body);
		res.status(201).json({
			id: (result as any).insertId ?? null,
			message: 'Student created',
		});
	} catch (error) {
		res.status(500).json({ error: 'Failed to create student' });
	}
};

export const updateStudent = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const studentId = parseInt(id);

		if (isNaN(studentId)) {
			return res.status(400).json({ error: 'Invalid student ID' });
		}

		if (Object.keys(req.body).length === 0) {
			return res
				.status(400)
				.json({ error: 'No data provided for update' });
		}

		if (req.body.matric_no && req.body.matric_no.length !== 7) {
			return res
				.status(400)
				.json({ error: 'Matric number must be 7 characters' });
		}

		await db
			.update(students)
			.set(req.body)
			.where(eq(students.id, studentId));
		res.json({ message: 'Student updated' });
	} catch (error) {
		res.status(500).json({ error: 'Failed to update student' });
	}
};

export const deleteStudent = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const studentId = parseInt(id);

		if (isNaN(studentId)) {
			return res.status(400).json({ error: 'Invalid student ID' });
		}

		await db.delete(students).where(eq(students.id, studentId));
		res.json({ message: 'Student deleted' });
	} catch (error) {
		res.status(500).json({ error: 'Failed to delete student' });
	}
};
