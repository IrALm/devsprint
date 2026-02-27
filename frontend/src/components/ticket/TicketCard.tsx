import { useState, useRef } from 'react';
import { useDrag } from 'react-dnd';
import type { Ticket } from '../../models/types';
import { getTicketTypeColor, cn } from '../../utils/helpers';
import { TicketModal } from './TicketModal';

interface TicketCardProps {
  ticket: Ticket;
}

export const DRAG_TYPE = 'TICKET';

export function TicketCard({ ticket }: TicketCardProps) {
  const [showModal, setShowModal] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const [{ isDragging }, drag] = useDrag({
    type: DRAG_TYPE,
    item: { id: ticket.id, status: ticket.status, order: ticket.order },
    collect: (monitor) => ({ isDragging: monitor.isDragging() }),
  });

  drag(ref);

  const typeColors: Record<string, string> = {
    feature: 'bg-blue-500/20 border-l-blue-500',
    bug: 'bg-red-500/20 border-l-red-500',
    refactor: 'bg-violet-500/20 border-l-violet-500',
  };

  return (
    <>
      <div
        ref={ref}
        onClick={() => setShowModal(true)}
        className={cn(
          'ticket-card border-l-2',
          typeColors[ticket.type],
          isDragging && 'opacity-40 scale-95',
        )}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <span className={getTicketTypeColor(ticket.type)}>
            {ticket.type}
          </span>
          <span className="text-xs text-slate-500 font-mono shrink-0">
            {ticket.storyPoints} SP
          </span>
        </div>

        {/* Title */}
        <p className="text-sm font-medium text-slate-200 leading-snug line-clamp-2 mb-2">
          {ticket.title}
        </p>

        {/* Description preview */}
        {ticket.description && (
          <p className="text-xs text-slate-500 line-clamp-1 mb-3">{ticket.description}</p>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center">
              <svg className="w-3 h-3 text-indigo-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
              </svg>
            </div>
          </div>
          <svg className="w-3.5 h-3.5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h7" />
          </svg>
        </div>
      </div>

      {showModal && <TicketModal ticket={ticket} onClose={() => setShowModal(false)} />}
    </>
  );
}
