import { useState } from 'react';
import type { TicketStatus } from '../../models/types';
import { useApp } from '../../context/AppContext';
import { KanbanColumn } from './KanbanColumn';
import { TicketModal } from '../ticket/TicketModal';

const COLUMNS: { status: TicketStatus; label: string }[] = [
  { status: 'backlog', label: 'Backlog' },
  { status: 'in_progress', label: 'In Progress' },
  { status: 'done', label: 'Done' },
];

interface KanbanBoardProps {
  showNewTicketModal: boolean;
  onCloseModal: () => void;
  initialStatus?: TicketStatus;
}

export function KanbanBoard({ showNewTicketModal, onCloseModal, initialStatus }: KanbanBoardProps) {
  const { state } = useApp();
  const [columnStatus, setColumnStatus] = useState<TicketStatus>('backlog');

  const handleAddTicket = (status: TicketStatus) => {
    setColumnStatus(status);
  };

  const activeSprint = state.activeSprint;

  if (!activeSprint) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-slate-400 font-medium mb-1">No sprint selected</h3>
          <p className="text-slate-600 text-sm">Create a sprint in the sidebar to get started.</p>
        </div>
      </div>
    );
  }

  const tickets = activeSprint.tickets.filter((t) =>
    state.filterType ? t.type === state.filterType : true,
  );

  return (
    <div className="flex-1 overflow-hidden flex flex-col">
      {/* Sprint progress bar */}
      <div className="px-6 py-3 border-b border-white/5">
        <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
          <span>Sprint Progress</span>
          <span>
            {activeSprint.tickets.filter((t) => t.status === 'done').reduce((s, t) => s + t.storyPoints, 0)} /
            {activeSprint.tickets.reduce((s, t) => s + t.storyPoints, 0)} SP
          </span>
        </div>
        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-600 to-indigo-400 rounded-full transition-all duration-500"
            style={{
              width: activeSprint.tickets.length === 0
                ? '0%'
                : `${(activeSprint.tickets.filter((t) => t.status === 'done').length / activeSprint.tickets.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Board */}
      <div className="flex-1 overflow-x-auto p-6">
        <div className="grid grid-cols-3 gap-4 h-full min-w-[700px]">
          {COLUMNS.map(({ status, label }) => (
            <KanbanColumn
              key={status}
              status={status}
              label={label}
              tickets={tickets.filter((t) => t.status === status).sort((a, b) => a.order - b.order)}
              onAddTicket={handleAddTicket}
            />
          ))}
        </div>
      </div>

      {/* New ticket modal from header button */}
      {showNewTicketModal && (
        <TicketModal initialStatus={initialStatus ?? 'backlog'} onClose={onCloseModal} />
      )}
    </div>
  );
}
