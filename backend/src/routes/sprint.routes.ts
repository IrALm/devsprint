import { Router } from 'express';
import {
  getSprints,
  getSprintById,
  createSprint,
  updateSprint,
  deleteSprint,
  exportSprints,
} from '../controllers/sprint.controller';

const router = Router();

router.get('/', getSprints);
router.get('/export', exportSprints);
router.get('/:id', getSprintById);
router.post('/', createSprint);
router.patch('/:id', updateSprint);
router.delete('/:id', deleteSprint);

export default router;
