import React, { useState, useEffect } from 'react';
import { Search, Plus, Building2, Users, Edit, Trash, X, Save, AlertCircle } from 'lucide-react';
import api from '../../api/api';

const Departments = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDept, setEditingDept] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    head: '',
    count: 0,
    budget: '$100K'
  });
  const [modalError, setModalError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchDepartments = async () => {
    try {
      setLoading(true);
      const res = await api.get('/departments');
      if (res.data.success) {
        setDepartments(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching departments:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const handleOpenAddModal = () => {
    setEditingDept(null);
    setFormData({
      name: '',
      head: '',
      count: 0,
      budget: '$100K'
    });
    setModalError('');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (dept) => {
    setEditingDept(dept);
    setFormData({
      name: dept.name || '',
      head: dept.head || '',
      count: dept.count || 0,
      budget: dept.budget || '$0'
    });
    setModalError('');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingDept(null);
    setModalError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setModalError('Department Name is required');
      return;
    }

    setSubmitting(true);
    setModalError('');

    try {
      if (editingDept) {
        const id = editingDept._id || editingDept.deptId;
        const res = await api.put(`/departments/${id}`, formData);
        if (res.data.success) {
          handleCloseModal();
          fetchDepartments();
        } else {
          setModalError(res.data.message || 'Failed to update department');
        }
      } else {
        const res = await api.post('/departments', formData);
        if (res.data.success) {
          handleCloseModal();
          fetchDepartments();
        } else {
          setModalError(res.data.message || 'Failed to create department');
        }
      }
    } catch (err) {
      setModalError(err.response?.data?.message || 'Error saving department');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this department?')) {
      try {
        await api.delete(`/departments/${id}`);
        fetchDepartments();
      } catch (err) {
        console.error('Error deleting department:', err);
      }
    }
  };

  const filteredDepts = departments.filter(d => 
    d.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.head?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">Departments</h1>
          <p className="text-light-muted dark:text-dark-muted text-sm mt-1">Manage organizational departments.</p>
        </div>
        <button 
          onClick={handleOpenAddModal}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={16} /> Add Department
        </button>
      </div>

      <div className="card overflow-hidden">
        <div className="p-4 border-b border-light-border dark:border-dark-border flex justify-between items-center">
          <div className="relative w-full sm:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={16} className="text-gray-400" />
            </div>
            <input 
              type="text" 
              className="input-field pl-10 text-sm py-1.5"
              placeholder="Search departments..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-light-muted dark:text-dark-muted uppercase bg-gray-50 dark:bg-dark-bg border-b dark:border-dark-border">
              <tr>
                <th className="px-6 py-4 font-medium">Department Name</th>
                <th className="px-6 py-4 font-medium">Department Head</th>
                <th className="px-6 py-4 font-medium">Employees</th>
                <th className="px-6 py-4 font-medium">Budget allocation</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDepts.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center text-light-muted dark:text-dark-muted">
                    No departments found. Click <strong>Add Department</strong> above to create one.
                  </td>
                </tr>
              ) : (
                filteredDepts.map((dept) => {
                  const id = dept._id || dept.deptId;
                  return (
                    <tr key={id} className="border-b dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-bg/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg dark:bg-indigo-900/30 dark:text-indigo-400">
                            <Building2 size={18} />
                          </div>
                          <span className="font-medium text-primary dark:text-white">{dept.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-primary dark:text-white">{dept.head || 'Unassigned'}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5">
                          <Users size={16} className="text-gray-400" />
                          <span>{dept.count || 0} Members</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-light-muted dark:text-dark-muted">{dept.budget || '$0'}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button 
                            onClick={() => handleOpenEditModal(dept)}
                            className="text-light-muted hover:text-blue-500 p-1 transition-colors" 
                            title="Edit"
                          >
                            <Edit size={18} />
                          </button>
                          <button 
                            onClick={() => handleDelete(id)} 
                            className="text-light-muted hover:text-danger p-1 transition-colors" 
                            title="Delete"
                          >
                            <Trash size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Department Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="card max-w-md w-full p-6 shadow-2xl relative">
            <div className="flex justify-between items-center pb-3 border-b border-light-border dark:border-dark-border mb-4">
              <h2 className="text-lg font-bold text-primary dark:text-white flex items-center gap-2">
                <Building2 size={20} className="text-secondary" />
                {editingDept ? 'Edit Department' : 'Add New Department'}
              </h2>
              <button 
                onClick={handleCloseModal}
                className="p-1 rounded-full text-light-muted hover:text-primary dark:hover:text-white hover:bg-gray-100 dark:hover:bg-dark-border"
              >
                <X size={18} />
              </button>
            </div>

            {modalError && (
              <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg flex items-center gap-2 text-danger text-xs">
                <AlertCircle size={16} className="shrink-0" />
                <span>{modalError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label">Department Name *</label>
                <input 
                  type="text" 
                  placeholder="e.g. Quality Assurance"
                  className="input-field"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="label">Department Head</label>
                <input 
                  type="text" 
                  placeholder="e.g. Alice Cooper"
                  className="input-field"
                  value={formData.head}
                  onChange={(e) => setFormData({ ...formData, head: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Employees Count</label>
                  <input 
                    type="number" 
                    min="0"
                    placeholder="e.g. 15"
                    className="input-field"
                    value={formData.count}
                    onChange={(e) => setFormData({ ...formData, count: parseInt(e.target.value, 10) || 0 })}
                  />
                </div>

                <div>
                  <label className="label">Budget Allocation</label>
                  <input 
                    type="text" 
                    placeholder="e.g. $250K"
                    className="input-field"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-light-border dark:border-dark-border">
                <button 
                  type="button" 
                  onClick={handleCloseModal}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={submitting}
                  className="btn-primary flex items-center gap-2"
                >
                  <Save size={16} />
                  {submitting ? 'Saving...' : editingDept ? 'Update Department' : 'Create Department'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Departments;
