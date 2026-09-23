import React, { useState, useEffect } from 'react';
import { Search, Plus, MapPin, Edit, Trash, X, Save, AlertCircle } from 'lucide-react';
import api from '../../api/api';

const Branches = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(false);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBranch, setEditingBranch] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    manager: '',
    employees: 0,
    status: 'Active'
  });
  const [modalError, setModalError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchBranches = async () => {
    try {
      setLoading(true);
      const res = await api.get('/branches');
      if (res.data.success) {
        setBranches(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching branches:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBranches();
  }, []);

  const handleOpenAddModal = () => {
    setEditingBranch(null);
    setFormData({
      name: '',
      location: '',
      manager: '',
      employees: 0,
      status: 'Active'
    });
    setModalError('');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (branch) => {
    setEditingBranch(branch);
    setFormData({
      name: branch.name || '',
      location: branch.location || '',
      manager: branch.manager || '',
      employees: branch.employees || 0,
      status: branch.status || 'Active'
    });
    setModalError('');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingBranch(null);
    setModalError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setModalError('Branch Name is required');
      return;
    }

    setSubmitting(true);
    setModalError('');

    try {
      if (editingBranch) {
        const id = editingBranch._id || editingBranch.branchId;
        const res = await api.put(`/branches/${id}`, formData);
        if (res.data.success) {
          handleCloseModal();
          fetchBranches();
        } else {
          setModalError(res.data.message || 'Failed to update branch');
        }
      } else {
        const res = await api.post('/branches', formData);
        if (res.data.success) {
          handleCloseModal();
          fetchBranches();
        } else {
          setModalError(res.data.message || 'Failed to create branch');
        }
      }
    } catch (err) {
      setModalError(err.response?.data?.message || 'Error saving branch');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this branch location?')) {
      try {
        await api.delete(`/branches/${id}`);
        fetchBranches();
      } catch (err) {
        console.error('Error deleting branch:', err);
      }
    }
  };

  const filteredBranches = branches.filter(b => 
    b.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.location?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">Branches</h1>
          <p className="text-light-muted dark:text-dark-muted text-sm mt-1">Manage corporate branch locations.</p>
        </div>
        <button 
          onClick={handleOpenAddModal}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={16} /> Add Branch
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
              placeholder="Search branches..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6 bg-gray-50 dark:bg-dark-bg/50">
          {filteredBranches.length === 0 ? (
            <div className="col-span-full py-8 text-center text-light-muted dark:text-dark-muted">
              No branches found. Click <strong>Add Branch</strong> above to create one.
            </div>
          ) : (
            filteredBranches.map((branch) => {
              const id = branch._id || branch.branchId;
              return (
                <div key={id} className="card p-5 hover:shadow-md transition-shadow bg-white dark:bg-dark-surface">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-secondary rounded-lg">
                      <MapPin size={24} />
                    </div>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                      branch.status === 'Active' 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                        : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'
                    }`}>
                      {branch.status || 'Active'}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-primary dark:text-white mb-1">{branch.name}</h3>
                  <p className="text-sm text-light-muted dark:text-dark-muted mb-4">{branch.location}</p>
                  
                  <div className="flex justify-between items-center text-sm border-t border-light-border dark:border-dark-border pt-4">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Manager</p>
                      <p className="font-medium text-primary dark:text-white">{branch.manager || 'Unassigned'}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Employees</p>
                      <p className="font-medium text-primary dark:text-white">{branch.employees || 0}</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 mt-4 pt-4 border-t border-light-border dark:border-dark-border">
                    <button 
                      onClick={() => handleOpenEditModal(branch)}
                      className="flex-1 py-1.5 text-sm text-secondary border border-secondary rounded-md hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors flex justify-center items-center gap-1"
                    >
                      <Edit size={14} /> Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(id)} 
                      className="flex-1 py-1.5 text-sm text-danger border border-danger rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors flex justify-center items-center gap-1"
                    >
                      <Trash size={14} /> Delete
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Add / Edit Branch Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="card max-w-md w-full p-6 shadow-2xl relative">
            <div className="flex justify-between items-center pb-3 border-b border-light-border dark:border-dark-border mb-4">
              <h2 className="text-lg font-bold text-primary dark:text-white flex items-center gap-2">
                <MapPin size={20} className="text-secondary" />
                {editingBranch ? 'Edit Branch' : 'Add New Branch'}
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
                <label className="label">Branch Name *</label>
                <input 
                  type="text" 
                  placeholder="e.g. San Francisco Office"
                  className="input-field"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="label">Location / Address</label>
                <input 
                  type="text" 
                  placeholder="e.g. 500 Market St, San Francisco, CA"
                  className="input-field"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Branch Manager</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Alex Morgan"
                    className="input-field"
                    value={formData.manager}
                    onChange={(e) => setFormData({ ...formData, manager: e.target.value })}
                  />
                </div>

                <div>
                  <label className="label">Employees Count</label>
                  <input 
                    type="number" 
                    min="0"
                    placeholder="e.g. 35"
                    className="input-field"
                    value={formData.employees}
                    onChange={(e) => setFormData({ ...formData, employees: parseInt(e.target.value, 10) || 0 })}
                  />
                </div>
              </div>

              <div>
                <label className="label">Status</label>
                <select 
                  className="input-field"
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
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
                  {submitting ? 'Saving...' : editingBranch ? 'Update Branch' : 'Create Branch'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Branches;
