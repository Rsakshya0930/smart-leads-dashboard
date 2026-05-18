import { Router } from 'express';
import {
  getLeads,
  createLead,
  updateLead,
  deleteLead,
  getLeadById,
} from '../controllers/leadController';
import { protect, authorize } from '../middlewares/authMiddleware';

const router = Router();

// Protect all routes below this middleware
router.use(protect);

router.route('/')
  .get(getLeads)
  .post(createLead);

router.route('/:id')
  .get(getLeadById)
  .put(updateLead)
  .delete(authorize('Admin'), deleteLead); // Only Admin can delete

export default router;