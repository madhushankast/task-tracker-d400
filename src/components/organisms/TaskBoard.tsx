'use client';

import { useState } from 'react';
import { Task, Status } from '@/types';
import { TaskCard } from '@/components/molecules/TaskCard';
import { TaskForm } from './TaskForm';
import { SearchBar } from '@/components/molecules/SearchBar';
import { Button } from '@/components/atoms/Button';

interface TaskBoardProps {
  tasks: Task[];
  onCreate: (data: Partial<Task>) => Promise<void>;
  onUpdate: (id: string, data: Partial<Task>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const COLUMNS: { status: Status; label: string }[] = [
  { status: 'TODO', label: 'To Do' },
  { status: 'IN_PROGRESS', label: 'In Progress' },
  { status: 'DONE', label: 'Done' },
];

export function TaskBoard({ tasks, onCreate, onUpdate, onDelete }: TaskBoardProps) {
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Task | null>(null);

  const filtered = tasks.filter((t) => t.title.toLowerCase().includes(search.toLowerCase()));

  async function handleCreate(data: Partial<Task>) {
    await onCreate(data);
    setShowForm(false);
  }

  async function handleUpdate(data: Partial<Task>) {
    if (!editing) return;
    await onUpdate(editing.id, data);
    setEditing(null);
  }

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex items-center gap-4 flex-wrap">
        <div className="flex-1 min-w-[200px]">
          <SearchBar value={search} onChange={setSearch} />
        </div>
        <Button onClick={() => setShowForm(true)}>+ New Task</Button>
      </div>

      {/* Create form modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-xl">
            <h2 className="text-lg font-semibold mb-4">New Task</h2>
            <TaskForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} />
          </div>
        </div>
      )}

      {/* Edit form modal */}
      {editing && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-xl">
            <h2 className="text-lg font-semibold mb-4">Edit Task</h2>
            <TaskForm initial={editing} onSubmit={handleUpdate} onCancel={() => setEditing(null)} />
          </div>
        </div>
      )}

      {/* Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {COLUMNS.map(({ status, label }) => {
          const columnTasks = filtered.filter((t) => t.status === status);
          return (
            <div
              key={status}
              className="bg-white/70 backdrop-blur rounded-xl border border-slate-200 p-4 space-y-3 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-slate-700 text-sm">{label}</h2>
                <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                  {columnTasks.length}
                </span>
              </div>
              {columnTasks.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-6">No tasks</p>
              ) : (
                columnTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={setEditing}
                    onDelete={onDelete}
                    onStatusChange={(id, s) => onUpdate(id, { status: s })}
                  />
                ))
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
