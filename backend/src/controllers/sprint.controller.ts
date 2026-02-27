import { Request, Response, NextFunction } from 'express';
import prisma from '../models/prisma';
import { createSprintSchema, updateSprintSchema } from '../validators/schemas';
import { AppError } from '../middleware/errorHandler';

export const getSprints = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const sprints = await prisma.sprint.findMany({
      include: { tickets: { orderBy: { order: 'asc' } } },
      orderBy: { createdAt: 'asc' },
    });
    res.json(sprints);
  } catch (err) {
    next(err);
  }
};

export const getSprintById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const sprint = await prisma.sprint.findUnique({
      where: { id: req.params.id },
      include: { tickets: { orderBy: { order: 'asc' } } },
    });
    if (!sprint) throw new AppError(404, 'Sprint not found');
    res.json(sprint);
  } catch (err) {
    next(err);
  }
};

export const createSprint = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const data = createSprintSchema.parse(req.body);
    const sprint = await prisma.sprint.create({
      data: {
        name: data.name,
        startDate: data.startDate ? new Date(data.startDate) : null,
        endDate: data.endDate ? new Date(data.endDate) : null,
      },
      include: { tickets: true },
    });
    res.status(201).json(sprint);
  } catch (err) {
    next(err);
  }
};

export const updateSprint = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const data = updateSprintSchema.parse(req.body);
    const sprint = await prisma.sprint.update({
      where: { id: req.params.id },
      data: {
        ...(data.name && { name: data.name }),
        ...(data.startDate !== undefined && { startDate: data.startDate ? new Date(data.startDate) : null }),
        ...(data.endDate !== undefined && { endDate: data.endDate ? new Date(data.endDate) : null }),
      },
      include: { tickets: { orderBy: { order: 'asc' } } },
    });
    res.json(sprint);
  } catch (err) {
    next(err);
  }
};

export const deleteSprint = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    await prisma.sprint.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

export const exportSprints = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const sprints = await prisma.sprint.findMany({
      include: { tickets: { orderBy: { order: 'asc' } } },
      orderBy: { createdAt: 'asc' },
    });
    res.setHeader('Content-Disposition', 'attachment; filename="devsprint-export.json"');
    res.setHeader('Content-Type', 'application/json');
    res.json({ exportedAt: new Date().toISOString(), sprints });
  } catch (err) {
    next(err);
  }
};
