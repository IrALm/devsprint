import { useApp } from '../../context/AppContext';

interface HeaderProps {
  onNewTicket: () => void;
}

export function Header({ onNewTicket }: HeaderProps) {
  const { state, exportData, toggleTheme, toggleDashboard, setFilterType } = useApp();

  const typeFilters = [
    { label: 'All', value: null },
    { label: 'Feature', value: 'feature' },
    { label: 'Bug', value: 'bug' },
    { label: 'Refactor', value: 'refactor' },
  ];

  return (
    <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 shrink-0 bg-[#0a0e17]/80 backdrop-blur-sm">
      {/* Left: Sprint name + ticket count */}
      <div className="flex items-center gap-4">
        {state.activeSprint ? (
          <>
            <h1 className="font-semibold text-slate-100">{state.activeSprint.name}</h1>
            <span className="text-xs text-slate-500 bg-white/5 px-2 py-1 rounded-md">
              {state.activeSprint.tickets.length} tickets
            </span>
          </>
        ) : (
          <h1 className="font-semibold text-slate-500">No sprint selected</h1>
        )}

        {/* Type filters */}
        {state.activeSprint && (
          <div className="flex items-center gap-1 ml-2">
            {typeFilters.map((f) => (
              <button
                key={f.label}
                onClick={() => setFilterType(f.value)}
                className={`text-xs px-3 py-1 rounded-md transition-all ${
                  state.filterType === f.value
                    ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30'
                    : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {/* Dashboard button */}
        <button
          onClick={toggleDashboard}
          className="btn-ghost flex items-center gap-2"
          title="Burndown chart"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          Dashboard
        </button>

        {/* Export */}
        <button onClick={exportData} className="btn-ghost flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Export
        </button>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="btn-ghost w-9 h-9 p-0 flex items-center justify-center"
          title="Toggle theme"
        >
          {state.theme === 'dark' ? (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>

        {/* New ticket */}
        <button onClick={onNewTicket} className="btn-primary flex items-center gap-2" disabled={!state.activeSprint}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Ticket
        </button>
      </div>
    </header>
  );
}
