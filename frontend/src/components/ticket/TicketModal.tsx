import { useState, useEffect } from 'react';
import type { Ticket, TicketType, TicketStatus } from '../../models/types';
import { useApp } from '../../context/AppContext';

interface TicketModalProps {
  ticket?: Ticket;
  initialStatus?: TicketStatus;
  onClose: () => void;
}

export function TicketModal({ ticket, initialStatus = 'backlog', onClose }: TicketModalProps) {
  const { createTicket, updateTicket, deleteTicket } = useApp();
  const isEditing = !!ticket;

  const [title, setTitle] = useState(ticket?.title ?? '');
  const [description, setDescription] = useState(ticket?.description ?? '');
  const [type, setType] = useState<TicketType>(ticket?.type ?? 'feature');
  const [status, setStatus] = useState<TicketStatus>(ticket?.status ?? initialStatus);
  const [storyPoints, setStoryPoints] = useState(ticket?.storyPoints ?? 3);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);
    try {
      if (isEditing) {
        await updateTicket(ticket.id, { title, description, type, status, storyPoints });
      } else {
        await createTicket({ title, description, type, status, storyPoints, order: 0 });
      }
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!ticket || !confirm('Delete this ticket?')) return;
    await deleteTicket(ticket.id);
    onClose();
  };

  const sprintOptions = [1, 2, 3, 5, 8, 13, 21];
  const typeOptions: TicketType[] = ['feature', 'bug', 'refactor'];
  const statusOptions: { value: TicketStatus; label: string }[] = [
    { value: 'backlog', label: 'Backlog' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'done', label: 'Done' },
  ];

  const typeBadgeClass: Record<TicketType, string> = {
    feature: 'badge-feature',
    bug: 'badge-bug',
    refactor: 'badge-refactor',
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="card w-full max-w-lg animate-scale-in">
        {/* Modal header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5">
          <h2 className="font-semibold text-slate-100">
            {isEditing ? 'Edit Ticket' : 'Create Ticket'}
          </h2>
          <button onClick={onClose} className="btn-ghost w-8 h-8 p-0 flex items-center justify-center">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Title */}
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">Title *</label>
            <input
              autoFocus
              className="input"
              placeholder="Ticket title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">Description</label>
            <textarea
              className="input resize-none"
              placeholder="Describe the ticket..."
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Type + Status row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Type</label>
              <div className="flex gap-2 flex-wrap">
                {typeOptions.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setType(t)}
                    className={`${typeBadgeClass[t]} cursor-pointer transition-all ${
                      type === t ? 'ring-2 ring-offset-2 ring-offset-[#161b27] ring-current opacity-100' : 'opacity-50 hover:opacity-75'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Status</label>
              <select
                className="input"
                value={status}
                onChange={(e) => setStatus(e.target.value as TicketStatus)}
              >
                {statusOptions.map((s) => (
                  <option key={s.value} value={s.value} className="bg-[#161b27]">
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Story Points */}
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">
              Story Points: <span className="text-slate-200 font-semibold">{storyPoints}</span>
            </label>
            <div className="flex gap-2">
              {sprintOptions.map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => setStoryPoints(sp)}
                  className={`w-9 h-9 rounded-lg text-sm font-medium transition-all ${
                    storyPoints === sp
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200'
                  }`}
                >
                  {sp}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-2">
            {isEditing ? (
              <button type="button" onClick={handleDelete} className="btn-danger">
                Delete
              </button>
            ) : (
              <div />
            )}
            <div className="flex gap-3">
              <button type="button" onClick={onClose} className="btn-ghost">
                Cancel
              </button>
              <button type="submit" className="btn-primary" disabled={loading || !title.trim()}>
                {loading ? 'Saving...' : isEditing ? 'Save Changes' : 'Create Ticket'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
