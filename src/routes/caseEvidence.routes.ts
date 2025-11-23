import { Router } from 'express';
import {
	getAllCaseEvidence,
	getCaseEvidenceById,
	createCaseEvidence,
	updateCaseEvidence,
	deleteCaseEvidence,
} from '../controllers/caseEvidence.controller';

const router = Router();

router.get('/', getAllCaseEvidence);
router.get('/:id', getCaseEvidenceById);
router.post('/', createCaseEvidence);
router.put('/:id', updateCaseEvidence);
router.delete('/:id', deleteCaseEvidence);

export default router;
