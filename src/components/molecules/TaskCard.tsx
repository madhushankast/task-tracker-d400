import { Task } from '@/types';
import { PriorityBadge } from './PriorityBadge';
import { StatusBadge } from './StatusBadge';
import { Button } from '@/components/atoms/Button';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Task['status']) => void;
}

function isOverdue(dueDate?: string) {
  if (!dueDate) return false;
  return new Date(dueDate) < new Date();
}

export function TaskCard({ task, onEdit, onDelete, onStatusChange }: TaskCardProps) {
  const overdue = isOverdue(task.dueDate) && task.status !== 'DONE';

  return (
    <div
      className={`group relative flex flex-col justify-between bg-white rounded-xl border p-5 gap-4 transition-all duration-300 ease-out shadow-sm hover:shadow-md hover:-translate-y-1 ${
        overdue
          ? 'border-rose-200 bg-rose-50/40 hover:border-rose-300'
          : 'border-slate-200/80 hover:border-teal-200'
      }`}
    >
      {/* Top bar indicator for overdue items */}
      {overdue && (
        <span className="absolute top-0 left-0 right-0 h-1 bg-rose-500 rounded-t-xl" />
      )}

      <div className="space-y-2.5">
        {/* Title row */}
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-semibold text-slate-900 text-sm leading-snug group-hover:text-teal-700 transition-colors duration-200">
            {task.title}
          </h3>
          {overdue && (
            <span className="text-[10px] uppercase tracking-wider bg-rose-100 text-rose-600 font-bold px-2 py-0.5 rounded-full shrink-0">
              Overdue
            </span>
          )}
        </div>

        {/* Description */}
        {task.description && (
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{task.description}</p>
        )}

        {/* Badges */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <PriorityBadge priority={task.priority} />
          <StatusBadge status={task.status} />
        </div>
      </div>

      <div className="space-y-3 pt-1">
        {/* Due date */}
        {task.dueDate && (
          <div className="flex items-center gap-1.5">
            <p className={`text-[11px] font-medium ${overdue ? 'text-rose-500' : 'text-slate-500'}`}>
              Due: {new Date(task.dueDate).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </p>
          </div>
        )}

        {/* Status dropdown */}
        <div className="relative">
          <select
            value={task.status}
            onChange={(e) => onStatusChange(task.id, e.target.value as Task['status'])}
            className="w-full text-xs bg-slate-50 border border-slate-200 text-slate-700 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all duration-200 cursor-pointer appearance-none"
          >
            <option value="TODO">To Do</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="DONE">Done</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2.5 text-slate-400">
            <svg className="h-3 w-3 fill-current" viewBox="0 0 20 20">
              <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
            </svg>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-1 border-t border-slate-100">
          <Button
            variant="secondary"
            onClick={() => onEdit(task)}
            className="text-xs px-2.5 py-1.5 h-auto w-auto font-medium"
          >
            Edit
          </Button>
          <Button
            variant="secondary"
            onClick={() => onDelete(task.id)}
            className="text-xs px-2.5 py-1.5 h-auto w-auto font-medium text-rose-600 hover:bg-rose-50 hover:text-rose-700 transition-colors duration-200"
          >
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}
