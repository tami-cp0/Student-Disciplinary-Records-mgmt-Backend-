import { Router } from 'express';
import {
	getAllPanels,
	getPanelById,
	createPanel,
	updatePanel,
	deletePanel,
} from '../controllers/panels.controller';

const router = Router();

router.get('/', getAllPanels);
router.get('/:id', getPanelById);
router.post('/', createPanel);
router.put('/:id', updatePanel);
router.delete('/:id', deletePanel);

export default router;
