import { z } from 'zod';

export const createSprintSchema = z.object({
  name: z.string().min(1, 'Sprint name is required').max(100),
  startDate: z.string().datetime().optional().nullable(),
  endDate: z.string().datetime().optional().nullable(),
});

export const updateSprintSchema = createSprintSchema.partial();

export const createTicketSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  description: z.string().optional().default(''),
  type: z.enum(['feature', 'bug', 'refactor']),
  status: z.enum(['backlog', 'in_progress', 'done']).optional().default('backlog'),
  storyPoints: z.number().int().min(1).max(100).optional().default(1),
  sprintId: z.string().uuid('Invalid sprint ID'),
  order: z.number().int().optional().default(0),
});

export const updateTicketSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().optional(),
  type: z.enum(['feature', 'bug', 'refactor']).optional(),
  status: z.enum(['backlog', 'in_progress', 'done']).optional(),
  storyPoints: z.number().int().min(1).max(100).optional(),
  sprintId: z.string().uuid().optional(),
  order: z.number().int().optional(),
});

export type CreateSprintInput = z.infer<typeof createSprintSchema>;
export type UpdateSprintInput = z.infer<typeof updateSprintSchema>;
export type CreateTicketInput = z.infer<typeof createTicketSchema>;
export type UpdateTicketInput = z.infer<typeof updateTicketSchema>;
