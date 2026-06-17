import React, { useState } from 'react';
import { Plus, MoreHorizontal, Calendar, MessageSquare, Paperclip } from 'lucide-react';

// For simplicity in this dummy implementation, we use standard state for drag and drop simulation.
// In a real app, `react-beautiful-dnd` or `@dnd-kit/core` would be used.
const KanbanBoard = () => {
  const [columns, setColumns] = useState([
    {
      id: 'pending',
      title: 'Pending',
      color: 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300',
      tasks: [
        { id: 'T1', title: 'Design Database Schema', desc: 'Create ERD for new ERM modules', date: 'Jun 16', comments: 2, attach: 1 },
        { id: 'T2', title: 'API Endpoints Mock', desc: 'Mock APIs for frontend integration', date: 'Jun 17', comments: 0, attach: 0 },
      ]
    },
    {
      id: 'in-progress',
      title: 'In Progress',
      color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
      tasks: [
        { id: 'T3', title: 'Implement Dashboard Recharts', desc: 'Integrate charts on dashboard', date: 'Jun 15', comments: 4, attach: 2 },
      ]
    },
    {
      id: 'testing',
      title: 'Testing',
      color: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300',
      tasks: [
        { id: 'T4', title: 'Auth Module QA', desc: 'Test login and JWT flows', date: 'Jun 14', comments: 1, attach: 0 },
      ]
    },
    {
      id: 'completed',
      title: 'Completed',
      color: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300',
      tasks: [
        { id: 'T5', title: 'Project Setup', desc: 'Vite and Tailwind configuration', date: 'Jun 12', comments: 0, attach: 0 },
      ]
    }
  ]);

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col">
      <div className="flex justify-between items-center mb-6 shrink-0">
        <div>
          <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">Task Board</h1>
          <p className="text-light-muted dark:text-dark-muted text-sm mt-1">Manage project tasks using Kanban.</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus size={16} /> New Task
        </button>
      </div>

      <div className="flex-1 overflow-x-auto custom-scrollbar pb-4 flex gap-6 items-start">
        {columns.map(column => (
          <div key={column.id} className="min-w-[280px] w-[280px] flex flex-col max-h-full">
            <div className={`px-3 py-2 rounded-t-md font-semibold flex justify-between items-center ${column.color}`}>
              <span>{column.title} ({column.tasks.length})</span>
              <button className="p-1 hover:bg-black/10 rounded"><Plus size={16} /></button>
            </div>
            
            <div className="bg-gray-50 dark:bg-dark-surface/50 p-2 rounded-b-md border-x border-b border-light-border dark:border-dark-border flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-2 min-h-[150px]">
              {column.tasks.map(task => (
                <div key={task.id} className="bg-white dark:bg-dark-surface p-3 rounded-md shadow-sm border border-light-border dark:border-dark-border cursor-grab active:cursor-grabbing hover:border-secondary transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-semibold text-secondary bg-secondary/10 px-2 py-0.5 rounded">#{task.id}</span>
                    <button className="text-gray-400 hover:text-gray-600"><MoreHorizontal size={16} /></button>
                  </div>
                  <h4 className="font-semibold text-sm text-primary dark:text-white mb-1">{task.title}</h4>
                  <p className="text-xs text-light-muted dark:text-dark-muted line-clamp-2 mb-3">{task.desc}</p>
                  
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-3 text-gray-400 text-xs">
                      {task.comments > 0 && (
                        <div className="flex items-center gap-1"><MessageSquare size={14} /> {task.comments}</div>
                      )}
                      {task.attach > 0 && (
                        <div className="flex items-center gap-1"><Paperclip size={14} /> {task.attach}</div>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-light-muted dark:text-dark-muted font-medium bg-gray-100 dark:bg-dark-bg px-1.5 py-0.5 rounded">
                      <Calendar size={12} /> {task.date}
                    </div>
                  </div>
                </div>
              ))}
              {column.tasks.length === 0 && (
                <div className="h-full flex items-center justify-center text-xs text-gray-400 italic py-4 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-md">
                  Drop tasks here
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KanbanBoard;
