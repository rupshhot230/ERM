import React, { useState, useEffect } from 'react';
import { 
  Plus, MoreHorizontal, Calendar, MessageSquare, Paperclip, 
  X, Check, Trash2, Edit2, AlertCircle, CheckCircle2, ArrowRight
} from 'lucide-react';
import api from '../../api/api';

const columnConfigs = [
  { id: 'pending', title: 'Pending', color: 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300', badgeColor: 'bg-gray-100 text-gray-700' },
  { id: 'in-progress', title: 'In Progress', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300', badgeColor: 'bg-blue-50 text-blue-700' },
  { id: 'testing', title: 'Testing', color: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300', badgeColor: 'bg-yellow-50 text-yellow-700' },
  { id: 'completed', title: 'Completed', color: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300', badgeColor: 'bg-green-50 text-green-700' }
];

const formatDisplayDate = (dateStr) => {
  if (!dateStr) return 'Today';
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  } catch {
    return dateStr;
  }
};

const KanbanBoard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [activeMenuTaskId, setActiveMenuTaskId] = useState(null);
  const [draggedTaskId, setDraggedTaskId] = useState(null);
  const [dragOverColId, setDragOverColId] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    desc: '',
    status: 'pending',
    date: new Date().toISOString().split('T')[0],
    comments: 0,
    attach: 0
  });

  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await api.get('/tasks');
      if (res.data.success) {
        setTasks(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Open modal to create a task (optionally with pre-selected column)
  const handleOpenAddModal = (defaultStatus = 'pending') => {
    setEditingTask(null);
    setFormError('');
    setFormSuccess('');
    setFormData({
      title: '',
      desc: '',
      status: defaultStatus,
      date: new Date().toISOString().split('T')[0],
      comments: 0,
      attach: 0
    });
    setIsModalOpen(true);
  };

  // Open modal to edit existing task
  const handleOpenEditModal = (task) => {
    setEditingTask(task);
    setFormError('');
    setFormSuccess('');
    setFormData({
      title: task.title || '',
      desc: task.desc || '',
      status: (task.status || 'pending').toLowerCase(),
      date: task.date || new Date().toISOString().split('T')[0],
      comments: task.comments || 0,
      attach: task.attach || 0
    });
    setActiveMenuTaskId(null);
    setIsModalOpen(true);
  };

  // Handle Form Submission (Create or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      setFormError('Task title is required.');
      return;
    }

    setSubmitting(true);
    setFormError('');
    setFormSuccess('');

    try {
      const payload = {
        title: formData.title.trim(),
        desc: formData.desc.trim(),
        status: formData.status.toLowerCase(),
        date: formatDisplayDate(formData.date),
        comments: Number(formData.comments) || 0,
        attach: Number(formData.attach) || 0
      };

      if (editingTask) {
        const id = editingTask._id || editingTask.taskId;
        const res = await api.put(`/tasks/${id}`, payload);
        if (res.data.success) {
          setFormSuccess('Task updated successfully!');
          setTimeout(() => {
            setIsModalOpen(false);
            fetchTasks();
          }, 600);
        }
      } else {
        const res = await api.post('/tasks', payload);
        if (res.data.success) {
          setFormSuccess(`Task #${res.data.data?.taskId || 'new'} created successfully!`);
          setTimeout(() => {
            setIsModalOpen(false);
            fetchTasks();
          }, 600);
        }
      }
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to save task.');
    } finally {
      setSubmitting(false);
    }
  };

  // Delete Task
  const handleDeleteTask = async (task) => {
    if (!window.confirm(`Are you sure you want to delete task "${task.title}"?`)) return;
    try {
      const id = task._id || task.taskId;
      await api.delete(`/tasks/${id}`);
      setActiveMenuTaskId(null);
      fetchTasks();
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  };

  // Quick Move Task to a different column
  const handleMoveStatus = async (task, newStatus) => {
    const id = task._id || task.taskId;
    setActiveMenuTaskId(null);

    // Optimistic UI Update
    setTasks(prev => prev.map(t => {
      const match = (t._id === id || t.taskId === id);
      return match ? { ...t, status: newStatus } : t;
    }));

    try {
      await api.put(`/tasks/${id}`, { status: newStatus });
    } catch (err) {
      console.error('Failed to move task:', err);
      fetchTasks();
    }
  };

  // Native HTML5 Drag and Drop handlers
  const handleDragStart = (e, task) => {
    const id = task._id || task.taskId;
    setDraggedTaskId(id);
    e.dataTransfer.setData('text/plain', id);
  };

  const handleDragOver = (e, colId) => {
    e.preventDefault();
    if (dragOverColId !== colId) {
      setDragOverColId(colId);
    }
  };

  const handleDragLeave = () => {
    setDragOverColId(null);
  };

  const handleDrop = async (e, targetStatus) => {
    e.preventDefault();
    setDragOverColId(null);
    const id = e.dataTransfer.getData('text/plain') || draggedTaskId;
    if (!id) return;

    // Optimistic update
    setTasks(prev => prev.map(t => {
      const match = (t._id === id || t.taskId === id);
      return match ? { ...t, status: targetStatus } : t;
    }));

    try {
      await api.put(`/tasks/${id}`, { status: targetStatus });
    } catch (err) {
      console.error('Failed to drop task into column:', err);
      fetchTasks();
    } finally {
      setDraggedTaskId(null);
    }
  };

  const columns = columnConfigs.map(col => ({
    ...col,
    tasks: tasks.filter(t => (t.status || 'pending').toLowerCase() === col.id)
  }));

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col relative" onClick={() => activeMenuTaskId && setActiveMenuTaskId(null)}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 shrink-0 gap-4">
        <div>
          <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">Task Board</h1>
          <p className="text-light-muted dark:text-dark-muted text-sm mt-1">
            Manage project tasks across dynamic stages using Kanban.
          </p>
        </div>
        <button 
          onClick={() => handleOpenAddModal('pending')}
          className="btn-primary flex items-center gap-2 shadow-sm"
          id="btn-add-new-task"
        >
          <Plus size={16} /> New Task
        </button>
      </div>

      {/* Kanban Board Columns */}
      <div className="flex-1 overflow-x-auto custom-scrollbar pb-4 flex gap-6 items-start">
        {columns.map(column => (
          <div 
            key={column.id} 
            className="min-w-[280px] w-[280px] flex flex-col max-h-full"
            onDragOver={(e) => handleDragOver(e, column.id)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, column.id)}
          >
            {/* Column Header */}
            <div className={`px-3.5 py-2.5 rounded-t-lg font-semibold flex justify-between items-center transition-colors ${column.color}`}>
              <span className="text-sm tracking-wide">
                {column.title} ({column.tasks.length})
              </span>
              <button 
                onClick={() => handleOpenAddModal(column.id)}
                title={`Add task to ${column.title}`}
                className="p-1 hover:bg-black/10 dark:hover:bg-white/10 rounded-md transition-colors"
              >
                <Plus size={16} />
              </button>
            </div>
            
            {/* Column Task Cards Container */}
            <div className={`bg-gray-50 dark:bg-dark-surface/40 p-2 rounded-b-lg border-x border-b border-light-border dark:border-dark-border flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-2.5 min-h-[220px] transition-all ${
              dragOverColId === column.id ? 'ring-2 ring-secondary bg-secondary/5 dark:bg-secondary/10' : ''
            }`}>
              {column.tasks.map(task => {
                const id = task._id || task.taskId;
                const code = task.taskId || String(id).slice(-4).toUpperCase();
                const isMenuOpen = activeMenuTaskId === id;

                return (
                  <div 
                    key={id} 
                    draggable
                    onDragStart={(e) => handleDragStart(e, task)}
                    className="bg-white dark:bg-dark-surface p-3.5 rounded-lg shadow-xs border border-light-border dark:border-dark-border cursor-grab active:cursor-grabbing hover:border-secondary/60 dark:hover:border-secondary/60 hover:shadow-md transition-all group relative"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-mono font-bold text-secondary bg-secondary/10 dark:bg-secondary/20 px-2 py-0.5 rounded">
                        #{code}
                      </span>
                      
                      {/* Card Action Menu */}
                      <div className="relative">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveMenuTaskId(isMenuOpen ? null : id);
                          }}
                          className="text-light-muted hover:text-primary dark:hover:text-white p-1 rounded-md hover:bg-gray-100 dark:hover:bg-dark-bg transition-colors"
                          title="Task Options"
                        >
                          <MoreHorizontal size={16} />
                        </button>

                        {/* Dropdown Options */}
                        {isMenuOpen && (
                          <div 
                            onClick={(e) => e.stopPropagation()}
                            className="absolute right-0 mt-1 w-44 bg-white dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-lg shadow-xl py-1 z-30 animate-fade-in text-xs"
                          >
                            <div className="px-2.5 py-1 text-[11px] font-semibold text-light-muted uppercase tracking-wider border-b border-light-border dark:border-dark-border">
                              Move To
                            </div>
                            {columnConfigs.map(c => {
                              if (c.id === column.id) return null;
                              return (
                                <button
                                  key={c.id}
                                  onClick={() => handleMoveStatus(task, c.id)}
                                  className="w-full text-left px-3 py-1.5 hover:bg-gray-50 dark:hover:bg-dark-bg text-primary dark:text-gray-200 flex items-center justify-between"
                                >
                                  <span>{c.title}</span>
                                  <ArrowRight size={12} className="text-light-muted" />
                                </button>
                              );
                            })}

                            <div className="border-t border-light-border dark:border-dark-border my-1"></div>

                            <button
                              onClick={() => handleOpenEditModal(task)}
                              className="w-full text-left px-3 py-1.5 hover:bg-gray-50 dark:hover:bg-dark-bg text-primary dark:text-gray-200 flex items-center gap-2"
                            >
                              <Edit2 size={13} className="text-secondary" /> Edit Task
                            </button>

                            <button
                              onClick={() => handleDeleteTask(task)}
                              className="w-full text-left px-3 py-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 text-danger flex items-center gap-2"
                            >
                              <Trash2 size={13} /> Delete Task
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    <h4 className="font-semibold text-sm text-primary dark:text-white mb-1.5 leading-snug">
                      {task.title}
                    </h4>

                    {task.desc && (
                      <p className="text-xs text-light-muted dark:text-dark-muted line-clamp-2 mb-3 leading-relaxed">
                        {task.desc}
                      </p>
                    )}
                    
                    <div className="flex items-center justify-between mt-auto pt-2 border-t border-light-border/50 dark:border-dark-border/50">
                      <div className="flex items-center gap-2.5 text-light-muted text-xs">
                        {Number(task.comments) > 0 ? (
                          <div className="flex items-center gap-1">
                            <MessageSquare size={13} /> {task.comments}
                          </div>
                        ) : null}
                        {Number(task.attach) > 0 ? (
                          <div className="flex items-center gap-1">
                            <Paperclip size={13} /> {task.attach}
                          </div>
                        ) : null}
                      </div>

                      <div className="flex items-center gap-1 text-[11px] text-light-muted dark:text-dark-muted font-medium bg-gray-100 dark:bg-dark-bg px-2 py-0.5 rounded">
                        <Calendar size={12} /> {task.date || 'Today'}
                      </div>
                    </div>
                  </div>
                );
              })}

              {column.tasks.length === 0 && (
                <div className="h-full min-h-[140px] flex flex-col items-center justify-center text-xs text-light-muted/70 dark:text-dark-muted/70 italic border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-lg p-4 text-center">
                  <span>No tasks in {column.title}</span>
                  <button 
                    onClick={() => handleOpenAddModal(column.id)}
                    className="mt-2 text-secondary font-medium hover:underline text-[11px] flex items-center gap-1"
                  >
                    <Plus size={12} /> Add a task
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Task Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="card max-w-lg w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex justify-between items-center pb-3 border-b border-light-border dark:border-dark-border mb-4">
              <h2 className="text-lg font-bold text-primary dark:text-white flex items-center gap-2">
                <Plus size={18} className="text-secondary" />
                {editingTask ? `Edit Task #${editingTask.taskId || ''}` : 'Add New Task'}
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-full text-light-muted hover:text-primary dark:hover:text-white hover:bg-gray-100 dark:hover:bg-dark-border"
              >
                <X size={18} />
              </button>
            </div>

            {formError && (
              <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg flex items-center gap-2 text-danger text-xs">
                <AlertCircle size={16} className="shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            {formSuccess && (
              <div className="mb-4 p-3 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg flex items-center gap-2 text-success text-xs">
                <CheckCircle2 size={16} className="shrink-0" />
                <span>{formSuccess}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label">Task Title *</label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="e.g. Design Database Schema"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  autoFocus
                />
              </div>

              <div>
                <label className="label">Description / Summary</label>
                <textarea
                  rows="3"
                  className="input-field"
                  placeholder="Provide clear requirements, acceptance criteria or context..."
                  value={formData.desc}
                  onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
                ></textarea>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">Kanban Column / Stage *</label>
                  <select
                    className="input-field capitalize"
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="testing">Testing</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>

                <div>
                  <label className="label">Due Date *</label>
                  <input
                    type="date"
                    className="input-field"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Comments Count</label>
                  <input
                    type="number"
                    min="0"
                    className="input-field"
                    placeholder="0"
                    value={formData.comments}
                    onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                  />
                </div>
                <div>
                  <label className="label">Attachments Count</label>
                  <input
                    type="number"
                    min="0"
                    className="input-field"
                    placeholder="0"
                    value={formData.attach}
                    onChange={(e) => setFormData({ ...formData, attach: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-light-border dark:border-dark-border mt-6">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="btn-secondary text-sm py-2 px-4"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary text-sm py-2 px-5 flex items-center gap-1.5 disabled:opacity-50"
                >
                  <Check size={16} /> {submitting ? 'Saving...' : editingTask ? 'Update Task' : 'Create Task'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default KanbanBoard;
