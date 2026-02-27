import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { BurndownPoint, Ticket } from '../models/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | null): string {
  if (!date) return '—';
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date));
}

export function calculateBurndown(tickets: Ticket[], startDate?: string | null, endDate?: string | null): BurndownPoint[] {
  const totalPoints = tickets.reduce((sum, t) => sum + t.storyPoints, 0);
  const donePoints = tickets
    .filter((t) => t.status === 'done')
    .reduce((sum, t) => sum + t.storyPoints, 0);
  const remainingPoints = totalPoints - donePoints;

  if (!startDate || !endDate) {
    // Default: show 14-day sprint
    const days = 14;
    return Array.from({ length: days + 1 }, (_, i) => ({
      day: i,
      ideal: Math.round(totalPoints - (totalPoints / days) * i),
      actual: i === days ? remainingPoints : i === 0 ? totalPoints : totalPoints,
    }));
  }

  const start = new Date(startDate);
  const end = new Date(endDate);
  const totalDays = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  const today = new Date();
  const elapsedDays = Math.min(
    Math.ceil((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)),
    totalDays,
  );

  return Array.from({ length: totalDays + 1 }, (_, i) => ({
    day: i,
    ideal: Math.round(totalPoints - (totalPoints / totalDays) * i),
    actual: i === 0 ? totalPoints : i === elapsedDays ? remainingPoints : i > elapsedDays ? NaN : totalPoints,
  }));
}

export function getTicketTypeColor(type: Ticket['type']): string {
  switch (type) {
    case 'feature':
      return 'badge-feature';
    case 'bug':
      return 'badge-bug';
    case 'refactor':
      return 'badge-refactor';
  }
}

export function getStatusLabel(status: Ticket['status']): string {
  switch (status) {
    case 'backlog':
      return 'Backlog';
    case 'in_progress':
      return 'In Progress';
    case 'done':
      return 'Done';
  }
}
