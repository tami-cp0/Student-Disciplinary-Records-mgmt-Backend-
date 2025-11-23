import { Router } from 'express';
import {
	getAllCases,
	getCaseById,
	createCase,
	updateCase,
	deleteCase,
} from '../controllers/cases.controller';

const router = Router();

router.get('/', getAllCases);
router.get('/:id', getCaseById);
router.post('/', createCase);
router.put('/:id', updateCase);
router.delete('/:id', deleteCase);

export default router;
