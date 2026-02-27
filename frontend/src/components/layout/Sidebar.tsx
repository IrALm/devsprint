import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatDate } from '../../utils/helpers';

export function Sidebar() {
  const { state, createSprint, deleteSprint, setActiveSprint } = useApp();
  const [newSprintName, setNewSprintName] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  const handleCreate = async () => {
    if (!newSprintName.trim()) return;
    try {
      await createSprint(newSprintName.trim());
      setNewSprintName('');
      setIsCreating(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleCreate();
    if (e.key === 'Escape') setIsCreating(false);
  };

  return (
    <aside className="w-[260px] h-screen flex flex-col border-r border-white/5 bg-[#0a0e17] shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-white/5">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <div>
          <p className="font-semibold text-sm text-slate-100">DevSprint</p>
          <p className="text-[10px] text-slate-500">Mini Jira Personnel</p>
        </div>
      </div>

      {/* Sprint list */}
      <div className="flex-1 overflow-y-auto py-4 px-3">
        <div className="flex items-center justify-between px-2 mb-3">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Sprints</span>
          <button
            onClick={() => setIsCreating(true)}
            className="w-5 h-5 rounded flex items-center justify-center text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-all"
            title="New sprint"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>

        {isCreating && (
          <div className="px-2 mb-3 animate-slide-in">
            <input
              autoFocus
              className="input text-xs"
              placeholder="Sprint name..."
              value={newSprintName}
              onChange={(e) => setNewSprintName(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={() => !newSprintName && setIsCreating(false)}
            />
          </div>
        )}

        <div className="space-y-1">
          {state.sprints.map((sprint) => {
            const isActive = state.activeSprint?.id === sprint.id;
            const doneCount = sprint.tickets.filter((t) => t.status === 'done').length;
            const total = sprint.tickets.length;

            return (
              <div
                key={sprint.id}
                onClick={() => setActiveSprint(sprint)}
                className={`group flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-150 ${
                  isActive
                    ? 'bg-indigo-600/15 border border-indigo-500/20 text-slate-100'
                    : 'hover:bg-white/5 text-slate-400 hover:text-slate-300 border border-transparent'
                }`}
              >
                <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${isActive ? 'bg-indigo-400' : 'bg-slate-600'}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{sprint.name}</p>
                  <p className="text-[10px] text-slate-600 mt-0.5">
                    {total > 0 ? `${doneCount}/${total} tickets` : 'No tickets'}
                    {sprint.endDate && (
                      <span className="ml-2">· {formatDate(sprint.endDate)}</span>
                    )}
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteSprint(sprint.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 w-5 h-5 rounded flex items-center justify-center text-slate-600 hover:text-red-400 hover:bg-red-500/10 transition-all"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            );
          })}

          {state.sprints.length === 0 && !isCreating && (
            <p className="text-xs text-slate-600 text-center py-8 px-4">
              No sprints yet. Create your first sprint to get started.
            </p>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-white/5">
        <p className="text-[10px] text-slate-600 text-center">DevSprint v1.0 · M1 Project</p>
      </div>
    </aside>
  );
}
