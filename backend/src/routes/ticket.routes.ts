import { Router } from 'express';
import {
  getTickets,
  getTicketById,
  createTicket,
  updateTicket,
  deleteTicket,
  reorderTickets,
} from '../controllers/ticket.controller';

const router = Router();

router.get('/', getTickets);
router.get('/:id', getTicketById);
router.post('/', createTicket);
router.patch('/reorder', reorderTickets);
router.patch('/:id', updateTicket);
router.delete('/:id', deleteTicket);

export default router;
