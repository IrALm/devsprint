import { useState } from 'react';
import { useApp } from './context/AppContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { KanbanBoard } from './components/kanban/KanbanBoard';
import { Dashboard } from './components/dashboard/Dashboard';

export default function App() {
  const { state } = useApp();
  const [showNewTicket, setShowNewTicket] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header onNewTicket={() => setShowNewTicket(true)} />

        <main className="flex-1 overflow-hidden flex flex-col">
          {state.loading ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="flex flex-col items-center gap-3">
                <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                <p className="text-sm text-slate-500">Loading sprints...</p>
              </div>
            </div>
          ) : state.error ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="card p-6 max-w-md text-center">
                <div className="w-12 h-12 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-slate-200 mb-1">Connection Error</h3>
                <p className="text-sm text-slate-500 mb-4">{state.error}</p>
                <p className="text-xs text-slate-600">Make sure the backend server is running on port 3001.</p>
              </div>
            </div>
          ) : (
            <KanbanBoard
              showNewTicketModal={showNewTicket}
              onCloseModal={() => setShowNewTicket(false)}
            />
          )}
        </main>
      </div>

      {state.showDashboard && <Dashboard />}
    </div>
  );
}
