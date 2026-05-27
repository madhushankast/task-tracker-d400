'use client';

import { useTasks } from '@/hooks/useTasks';
import { DashboardStats } from '@/components/organisms/DashboardStats';
import { TaskBoard } from '@/components/organisms/TaskBoard';

export function DashboardClient() {
  const { tasks, isLoading, error, createTask, updateTask, deleteTask } = useTasks();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-gray-500">Loading tasks...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-red-500">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">Overview of all your tasks</p>
      </div>

      <DashboardStats tasks={tasks} />

      <div>
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Task Board</h2>
        <TaskBoard
          tasks={tasks}
          onCreate={createTask}
          onUpdate={updateTask}
          onDelete={deleteTask}
        />
      </div>
    </div>
  );
}
