import { Router } from 'express';
import {
	getAllPanelMembers,
	getPanelMemberById,
	createPanelMember,
	updatePanelMember,
	deletePanelMember,
} from '../controllers/panelMembers.controller';

const router = Router();

router.get('/', getAllPanelMembers);
router.get('/:id', getPanelMemberById);
router.post('/', createPanelMember);
router.put('/:id', updatePanelMember);
router.delete('/:id', deletePanelMember);

export default router;
