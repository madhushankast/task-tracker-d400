import { Task } from '@/types';
import { Badge } from '@/components/atoms/Badge';

interface DashboardStatsProps {
  tasks: Task[];
}

export function DashboardStats({ tasks }: DashboardStatsProps) {
  const total = tasks.length;
  const todo = tasks.filter((t) => t.status === 'TODO').length;
  const inProgress = tasks.filter((t) => t.status === 'IN_PROGRESS').length;
  const done = tasks.filter((t) => t.status === 'DONE').length;
  const overdue = tasks.filter(
    (t) => t.dueDate && new Date(t.dueDate) < new Date() && t.status !== 'DONE'
  ).length;

  const stats = [
    {
      label: 'Total',
      value: total,
      variant: 'default' as const,
      accentColor: 'border-t-slate-400',
      hoverColor: 'hover:border-slate-300',
    },
    {
      label: 'To Do',
      value: todo,
      variant: 'info' as const,
      accentColor: 'border-t-teal-500',
      hoverColor: 'hover:border-teal-300',
    },
    {
      label: 'In Progress',
      value: inProgress,
      variant: 'warning' as const,
      accentColor: 'border-t-amber-500',
      hoverColor: 'hover:border-amber-300',
    },
    {
      label: 'Done',
      value: done,
      variant: 'success' as const,
      accentColor: 'border-t-emerald-500',
      hoverColor: 'hover:border-emerald-300',
    },
    {
      label: 'Overdue',
      value: overdue,
      variant: 'danger' as const,
      accentColor: 'border-t-rose-500',
      hoverColor: 'hover:border-rose-300',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
      {stats.map(({ label, value, variant, accentColor, hoverColor }) => (
        <div
          key={label}
          className={`relative bg-white rounded-2xl border border-slate-200/80 p-5 flex flex-col justify-between items-center text-center shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 border-t-4 ${accentColor} ${hoverColor}`}
        >
          <div className="mt-2">
            <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {value}
            </span>
          </div>

          <div className="mt-3 flex justify-center">
            <Badge variant={variant}>{label}</Badge>
          </div>
        </div>
      ))}
    </div>
  );
}
