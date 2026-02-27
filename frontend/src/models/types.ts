export type TicketType = 'feature' | 'bug' | 'refactor';
export type TicketStatus = 'backlog' | 'in_progress' | 'done';

export interface Ticket {
  id: string;
  title: string;
  description: string;
  type: TicketType;
  status: TicketStatus;
  storyPoints: number;
  sprintId: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface Sprint {
  id: string;
  name: string;
  startDate: string | null;
  endDate: string | null;
  tickets: Ticket[];
  createdAt: string;
  updatedAt: string;
}

export type CreateTicketInput = Omit<Ticket, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateTicketInput = Partial<Omit<Ticket, 'id' | 'createdAt' | 'updatedAt'>>;
export type CreateSprintInput = { name: string; startDate?: string | null; endDate?: string | null };
export type UpdateSprintInput = Partial<CreateSprintInput>;

export interface BurndownPoint {
  day: number;
  ideal: number;
  actual: number;
}
