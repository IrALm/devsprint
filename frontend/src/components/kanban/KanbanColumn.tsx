import { useRef, useState } from 'react';
import { useDrop } from 'react-dnd';
import type { Ticket, TicketStatus } from '../../models/types';
import { DRAG_TYPE } from '../ticket/TicketCard';
import { TicketCard } from '../ticket/TicketCard';
import { useApp } from '../../context/AppContext';
import { cn } from '../../utils/helpers';

interface KanbanColumnProps {
  status: TicketStatus;
  label: string;
  tickets: Ticket[];
  onAddTicket: (status: TicketStatus) => void;
}

const statusColors: Record<TicketStatus, string> = {
  backlog: 'text-slate-400',
  in_progress: 'text-yellow-400',
  done: 'text-green-400',
};

const statusDotColors: Record<TicketStatus, string> = {
  backlog: 'bg-slate-500',
  in_progress: 'bg-yellow-500',
  done: 'bg-green-500',
};

export function KanbanColumn({ status, label, tickets, onAddTicket }: KanbanColumnProps) {
  const { moveTicket } = useApp();
  const ref = useRef<HTMLDivElement>(null);
  const [isOver, setIsOver] = useState(false);

  const [, drop] = useDrop({
    accept: DRAG_TYPE,
    drop: (item: { id: string; status: TicketStatus; order: number }) => {
      if (item.status !== status) {
        moveTicket(item.id, status, tickets.length);
      }
    },
    hover: () => setIsOver(true),
    collect: (monitor) => {
      if (!monitor.isOver()) setIsOver(false);
    },
  });

  drop(ref);

  const totalPoints = tickets.reduce((sum, t) => sum + t.storyPoints, 0);

  return (
    <div
      ref={ref}
      className={cn(
        'kanban-column transition-all duration-150',
        isOver && 'drop-target',
      )}
    >
      {/* Column header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${statusDotColors[status]}`} />
          <span className={`text-sm font-semibold ${statusColors[status]}`}>{label}</span>
          <span className="text-xs text-slate-600 bg-white/5 px-1.5 py-0.5 rounded-md">
            {tickets.length}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {totalPoints > 0 && (
            <span className="text-xs text-slate-600">{totalPoints} SP</span>
          )}
          <button
            onClick={() => onAddTicket(status)}
            className="w-6 h-6 rounded flex items-center justify-center text-slate-600 hover:text-slate-300 hover:bg-white/5 transition-all"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>

      {/* Tickets */}
      <div className="flex-1 p-3 space-y-2.5 overflow-y-auto">
        {tickets.map((ticket) => (
          <TicketCard key={ticket.id} ticket={ticket} />
        ))}

        {tickets.length === 0 && !isOver && (
          <div className="flex flex-col items-center justify-center py-12 text-slate-700">
            <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <p className="text-xs">Drop tickets here</p>
          </div>
        )}

        {isOver && (
          <div className="h-24 rounded-lg border-2 border-dashed border-indigo-500/30 bg-indigo-500/5 flex items-center justify-center">
            <p className="text-xs text-indigo-400">Drop here</p>
          </div>
        )}
      </div>
    </div>
  );
}
