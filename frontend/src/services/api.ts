import type {
  Sprint,
  Ticket,
  CreateSprintInput,
  UpdateSprintInput,
  CreateTicketInput,
  UpdateTicketInput,
} from '../models/types';

const BASE_URL = '/api';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${url}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(error.error || `HTTP ${res.status}`);
  }

  if (res.status === 204) return undefined as unknown as T;
  return res.json();
}

// Sprint API
export const sprintApi = {
  getAll: () => request<Sprint[]>('/sprints'),
  getById: (id: string) => request<Sprint>(`/sprints/${id}`),
  create: (data: CreateSprintInput) =>
    request<Sprint>('/sprints', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: UpdateSprintInput) =>
    request<Sprint>(`/sprints/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  delete: (id: string) =>
    request<void>(`/sprints/${id}`, { method: 'DELETE' }),
  export: async () => {
    const res = await fetch(`${BASE_URL}/sprints/export`);
    if (!res.ok) throw new Error('Export failed');
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'devsprint-export.json';
    a.click();
    URL.revokeObjectURL(url);
  },
};

// Ticket API
export const ticketApi = {
  getAll: (params?: { sprintId?: string; type?: string; status?: string }) => {
    const query = new URLSearchParams(params as Record<string, string>).toString();
    return request<Ticket[]>(`/tickets${query ? `?${query}` : ''}`);
  },
  getById: (id: string) => request<Ticket>(`/tickets/${id}`),
  create: (data: CreateTicketInput) =>
    request<Ticket>('/tickets', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: UpdateTicketInput) =>
    request<Ticket>(`/tickets/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  delete: (id: string) =>
    request<void>(`/tickets/${id}`, { method: 'DELETE' }),
  reorder: (tickets: { id: string; status: string; order: number }[]) =>
    request<{ message: string }>('/tickets/reorder', {
      method: 'PATCH',
      body: JSON.stringify({ tickets }),
    }),
};
