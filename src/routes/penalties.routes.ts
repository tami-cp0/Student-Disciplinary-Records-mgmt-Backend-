import { Router } from 'express';
import {
	getAllPenalties,
	getPenaltyById,
	createPenalty,
	updatePenalty,
	deletePenalty,
} from '../controllers/penalties.controller';

const router = Router();

router.get('/', getAllPenalties);
router.get('/:id', getPenaltyById);
router.post('/', createPenalty);
router.put('/:id', updatePenalty);
router.delete('/:id', deletePenalty);

export default router;
