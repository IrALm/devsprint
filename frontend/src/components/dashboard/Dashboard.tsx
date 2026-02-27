import { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import { useApp } from '../../context/AppContext';
import { calculateBurndown } from '../../utils/helpers';

Chart.register(...registerables);

export function Dashboard() {
  const { state, toggleDashboard } = useApp();
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);

  const sprint = state.activeSprint;

  useEffect(() => {
    if (!sprint || !chartRef.current) return;

    const points = calculateBurndown(sprint.tickets, sprint.startDate, sprint.endDate);
    const labels = points.map((p) => `Day ${p.day}`);
    const idealData = points.map((p) => p.ideal);
    const actualData = points.map((p) => (isNaN(p.actual) ? null : p.actual));

    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    chartInstance.current = new Chart(chartRef.current, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Ideal Burndown',
            data: idealData,
            borderColor: 'rgba(99, 102, 241, 0.5)',
            borderDash: [6, 3],
            backgroundColor: 'transparent',
            pointRadius: 0,
            borderWidth: 2,
          },
          {
            label: 'Actual Progress',
            data: actualData,
            borderColor: 'rgba(99, 102, 241, 1)',
            backgroundColor: 'rgba(99, 102, 241, 0.1)',
            fill: true,
            pointRadius: 4,
            pointBackgroundColor: 'rgba(99, 102, 241, 1)',
            borderWidth: 2,
            spanGaps: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { intersect: false, mode: 'index' },
        plugins: {
          legend: {
            labels: { color: 'rgba(148, 163, 184, 1)', font: { family: 'Inter', size: 12 } },
          },
          tooltip: {
            backgroundColor: '#161b27',
            borderColor: 'rgba(255,255,255,0.1)',
            borderWidth: 1,
            titleColor: '#e2e8f0',
            bodyColor: '#94a3b8',
          },
        },
        scales: {
          x: {
            grid: { color: 'rgba(255,255,255,0.05)' },
            ticks: { color: '#64748b', font: { family: 'Inter', size: 11 } },
          },
          y: {
            grid: { color: 'rgba(255,255,255,0.05)' },
            ticks: { color: '#64748b', font: { family: 'Inter', size: 11 } },
            title: { display: true, text: 'Story Points', color: '#64748b' },
          },
        },
      },
    });

    return () => {
      chartInstance.current?.destroy();
    };
  }, [sprint]);

  if (!sprint) return null;

  const totalSP = sprint.tickets.reduce((s, t) => s + t.storyPoints, 0);
  const doneSP = sprint.tickets.filter((t) => t.status === 'done').reduce((s, t) => s + t.storyPoints, 0);
  const inProgressSP = sprint.tickets.filter((t) => t.status === 'in_progress').reduce((s, t) => s + t.storyPoints, 0);
  const remainingSP = totalSP - doneSP;
  const completionRate = totalSP > 0 ? Math.round((doneSP / totalSP) * 100) : 0;

  const typeBreakdown = {
    feature: sprint.tickets.filter((t) => t.type === 'feature').length,
    bug: sprint.tickets.filter((t) => t.type === 'bug').length,
    refactor: sprint.tickets.filter((t) => t.type === 'refactor').length,
  };

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-6 animate-fade-in"
      onClick={(e) => e.target === e.currentTarget && toggleDashboard()}
    >
      <div className="card w-full max-w-3xl animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5">
          <div>
            <h2 className="font-semibold text-slate-100">Sprint Dashboard</h2>
            <p className="text-xs text-slate-500 mt-0.5">{sprint.name}</p>
          </div>
          <button onClick={toggleDashboard} className="btn-ghost w-8 h-8 p-0 flex items-center justify-center">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Stats grid */}
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: 'Total SP', value: totalSP, color: 'text-slate-200' },
              { label: 'Done SP', value: doneSP, color: 'text-green-400' },
              { label: 'In Progress', value: inProgressSP, color: 'text-yellow-400' },
              { label: 'Completion', value: `${completionRate}%`, color: 'text-indigo-400' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/5 rounded-xl p-4 border border-white/5">
                <p className="text-xs text-slate-500 mb-1">{stat.label}</p>
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Remaining SP highlight */}
          <div className="flex items-center gap-4 bg-indigo-600/10 border border-indigo-500/20 rounded-xl p-4">
            <div className="w-10 h-10 bg-indigo-600/20 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-200">{remainingSP} story points remaining</p>
              <p className="text-xs text-slate-500">
                {typeBreakdown.feature} features · {typeBreakdown.bug} bugs · {typeBreakdown.refactor} refactors
              </p>
            </div>
          </div>

          {/* Burndown chart */}
          <div>
            <h3 className="text-sm font-medium text-slate-300 mb-4">Burndown Chart</h3>
            <div className="h-64">
              <canvas ref={chartRef} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
