import { Request, Response, NextFunction } from 'express';
import prisma from '../models/prisma';
import { createTicketSchema, updateTicketSchema } from '../validators/schemas';
import { AppError } from '../middleware/errorHandler';

export const getTickets = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { sprintId, type, status } = req.query;
    const tickets = await prisma.ticket.findMany({
      where: {
        ...(sprintId && { sprintId: String(sprintId) }),
        ...(type && { type: type as 'feature' | 'bug' | 'refactor' }),
        ...(status && { status: status as 'backlog' | 'in_progress' | 'done' }),
      },
      orderBy: { order: 'asc' },
    });
    res.json(tickets);
  } catch (err) {
    next(err);
  }
};

export const getTicketById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const ticket = await prisma.ticket.findUnique({ where: { id: req.params.id } });
    if (!ticket) throw new AppError(404, 'Ticket not found');
    res.json(ticket);
  } catch (err) {
    next(err);
  }
};

export const createTicket = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const data = createTicketSchema.parse(req.body);
    // Validate sprint exists
    const sprint = await prisma.sprint.findUnique({ where: { id: data.sprintId } });
    if (!sprint) throw new AppError(404, 'Sprint not found');

    // Get max order for status column
    const maxOrder = await prisma.ticket.aggregate({
      where: { sprintId: data.sprintId, status: data.status },
      _max: { order: true },
    });

    const ticket = await prisma.ticket.create({
      data: {
        ...data,
        order: (maxOrder._max.order ?? -1) + 1,
      },
    });
    res.status(201).json(ticket);
  } catch (err) {
    next(err);
  }
};

export const updateTicket = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const data = updateTicketSchema.parse(req.body);
    const ticket = await prisma.ticket.update({
      where: { id: req.params.id },
      data,
    });
    res.json(ticket);
  } catch (err) {
    next(err);
  }
};

export const deleteTicket = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    await prisma.ticket.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

export const reorderTickets = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { tickets } = req.body as { tickets: { id: string; status: string; order: number }[] };
    
    await prisma.$transaction(
      tickets.map(({ id, status, order }) =>
        prisma.ticket.update({
          where: { id },
          data: { status: status as 'backlog' | 'in_progress' | 'done', order },
        })
      )
    );
    
    res.json({ message: 'Reordered successfully' });
  } catch (err) {
    next(err);
  }
};
