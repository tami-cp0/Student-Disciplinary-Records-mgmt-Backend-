import { Request, Response, Router } from 'express';
import studentsRoutes from './students.routes';
import staffRoutes from './staff.routes';
import departmentsRoutes from './departments.routes';
import casesRoutes from './cases.routes';
import penaltiesRoutes from './penalties.routes';
import panelsRoutes from './panels.routes';
import panelMembersRoutes from './panelMembers.routes';
import caseEvidenceRoutes from './caseEvidence.routes';

const router = Router();

router.get('/', (req: Request, res: Response) => {
	res.send('Student Disciplinary Records API');
});

router.use('/students', studentsRoutes);
router.use('/staff', staffRoutes);
router.use('/departments', departmentsRoutes);
router.use('/cases', casesRoutes);
router.use('/penalties', penaltiesRoutes);
router.use('/panels', panelsRoutes);
router.use('/panel-members', panelMembersRoutes);
router.use('/case-evidence', caseEvidenceRoutes);

// 404 handler for undefined routes
router.use((req: Request, res: Response) => {
	res.status(404).json({
		error: 'Not Found',
		message: `Cannot ${req.method} ${req.originalUrl}`,
	});
});

export default router;
