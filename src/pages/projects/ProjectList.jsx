import React, { useState, useEffect } from 'react';
import { 
  Search, Plus, Calendar, Paperclip, CheckSquare, Users, 
  UserPlus, UserMinus, Edit2, Trash2, X, Check, AlertCircle, 
  CheckCircle2, FileText, Download, ExternalLink, Briefcase
} from 'lucide-react';
import api from '../../api/api';

const ProjectList = () => {
  const [projects, setProjects] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'team', 'tasks', 'files'
  const [loading, setLoading] = useState(false);

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [modalError, setModalError] = useState('');
  const [modalSuccess, setModalSuccess] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    client: '',
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    status: 'In Progress',
    progress: 0,
    description: '',
    selectedEmployeeIds: []
  });

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const res = await api.get('/projects');
      if (res.data.success) {
        setProjects(res.data.data);
        if (res.data.data.length > 0) {
          // If a project is already selected, keep it updated; otherwise select first
          setSelectedProject(prev => {
            if (!prev) return res.data.data[0];
            const updated = res.data.data.find(p => (p._id === prev._id || p.projectId === prev.projectId));
            return updated || res.data.data[0];
          });
        }
      }
    } catch (err) {
      console.error('Error fetching projects:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchEmployees = async () => {
    try {
      const res = await api.get('/employees');
      if (res.data.success) {
        setEmployees(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching employees:', err);
    }
  };

  useEffect(() => {
    fetchProjects();
    fetchEmployees();
  }, []);

  const getStatusColor = (status) => {
    switch(status) {
      case 'Pending': return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
      case 'In Progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      case 'Testing': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'Completed': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Open modal to Create a new Project
  const handleOpenCreateModal = () => {
    setEditingProject(null);
    setModalError('');
    setModalSuccess('');
    setFormData({
      name: '',
      client: '',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: 'In Progress',
      progress: 0,
      description: '',
      selectedEmployeeIds: []
    });
    setIsModalOpen(true);
  };

  // Open modal to Edit existing project
  const handleOpenEditModal = (project) => {
    setEditingProject(project);
    setModalError('');
    setModalSuccess('');
    const existingTeamIds = (project.team || []).map(m => m.employeeId || m._id).filter(Boolean);
    setFormData({
      name: project.name || '',
      client: project.client || '',
      startDate: project.startDate || '',
      endDate: project.endDate || '',
      status: project.status || 'In Progress',
      progress: project.progress || 0,
      description: project.description || '',
      selectedEmployeeIds: existingTeamIds
    });
    setIsModalOpen(true);
  };

  // Toggle Employee Selection in Modal
  const handleToggleEmployee = (empId) => {
    setFormData(prev => {
      const exists = prev.selectedEmployeeIds.includes(empId);
      return {
        ...prev,
        selectedEmployeeIds: exists
          ? prev.selectedEmployeeIds.filter(id => id !== empId)
          : [...prev.selectedEmployeeIds, empId]
      };
    });
  };

  // Submit Create or Edit Project
  const handleSubmitProject = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.client.trim() || !formData.startDate || !formData.endDate) {
      setModalError('Project name, client, start date, and end date are required.');
      return;
    }

    setSubmitting(true);
    setModalError('');
    setModalSuccess('');

    try {
      // Map selected employee IDs to full team objects
      const teamObjects = formData.selectedEmployeeIds.map(empId => {
        const emp = employees.find(e => (e.employeeId === empId || e._id === empId));
        if (!emp) return { employeeId: empId, name: 'Assigned Member' };
        return {
          employeeId: emp.employeeId,
          name: emp.name || `${emp.firstName || ''} ${emp.lastName || ''}`.trim() || 'Employee',
          designation: emp.designation || 'Staff',
          department: emp.department || 'General',
          email: emp.email || ''
        };
      });

      const payload = {
        name: formData.name.trim(),
        client: formData.client.trim(),
        startDate: formData.startDate,
        endDate: formData.endDate,
        status: formData.status,
        progress: Number(formData.progress) || 0,
        description: formData.description.trim(),
        team: teamObjects
      };

      if (editingProject) {
        const id = editingProject._id || editingProject.projectId;
        const res = await api.put(`/projects/${id}`, payload);
        if (res.data.success) {
          setModalSuccess('Project updated successfully!');
          setTimeout(() => {
            setIsModalOpen(false);
            fetchProjects();
          }, 600);
        }
      } else {
        const res = await api.post('/projects', payload);
        if (res.data.success) {
          setModalSuccess(`Project "${res.data.data?.name}" created successfully!`);
          setTimeout(() => {
            setIsModalOpen(false);
            fetchProjects();
          }, 600);
        }
      }
    } catch (err) {
      setModalError(err.response?.data?.message || 'Failed to save project.');
    } finally {
      setSubmitting(false);
    }
  };

  // Delete Project
  const handleDeleteProject = async (project) => {
    if (!window.confirm(`Are you sure you want to delete project "${project.name}"?`)) return;
    try {
      const id = project._id || project.projectId;
      await api.delete(`/projects/${id}`);
      fetchProjects();
    } catch (err) {
      console.error('Error deleting project:', err);
    }
  };

  // Quick Remove Team Member directly from the Team tab
  const handleRemoveTeamMember = async (empIdToRemove) => {
    if (!selectedProject) return;
    const currentTeam = selectedProject.team || [];
    const updatedTeam = currentTeam.filter(m => m.employeeId !== empIdToRemove);

    // Optimistic update
    setSelectedProject(prev => ({ ...prev, team: updatedTeam }));
    setProjects(prev => prev.map(p => {
      const match = (p._id === selectedProject._id || p.projectId === selectedProject.projectId);
      return match ? { ...p, team: updatedTeam } : p;
    }));

    try {
      const id = selectedProject._id || selectedProject.projectId;
      await api.put(`/projects/${id}`, { team: updatedTeam });
    } catch (err) {
      console.error('Error updating project team:', err);
      fetchProjects();
    }
  };

  // Quick Add / Assign an Employee directly to the selected project
  const handleQuickAssignEmployee = async (emp) => {
    if (!selectedProject) return;
    const currentTeam = selectedProject.team || [];
    const exists = currentTeam.some(m => m.employeeId === emp.employeeId);
    if (exists) return;

    const newMember = {
      employeeId: emp.employeeId,
      name: emp.name || `${emp.firstName || ''} ${emp.lastName || ''}`.trim(),
      designation: emp.designation || 'Staff',
      department: emp.department || 'General',
      email: emp.email || ''
    };

    const updatedTeam = [...currentTeam, newMember];

    // Optimistic update
    setSelectedProject(prev => ({ ...prev, team: updatedTeam }));
    setProjects(prev => prev.map(p => {
      const match = (p._id === selectedProject._id || p.projectId === selectedProject.projectId);
      return match ? { ...p, team: updatedTeam } : p;
    }));

    try {
      const id = selectedProject._id || selectedProject.projectId;
      await api.put(`/projects/${id}`, { team: updatedTeam });
    } catch (err) {
      console.error('Error assigning employee to project:', err);
      fetchProjects();
    }
  };

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (p.client && p.client.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-8rem)]">
      {/* Project List Sidebar */}
      <div className="w-full lg:w-1/3 flex flex-col h-full card overflow-hidden">
        <div className="p-4 border-b border-light-border dark:border-dark-border">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold font-poppins text-primary dark:text-white flex items-center gap-2">
              <Briefcase size={20} className="text-secondary" />
              Projects
            </h2>
            <button 
              onClick={handleOpenCreateModal}
              className="btn-primary p-2 flex items-center gap-1.5 text-xs shadow-sm hover:scale-105 transition-transform"
              title="Create New Project"
              id="btn-create-project"
            >
              <Plus size={18} />
            </button>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={16} className="text-gray-400" />
            </div>
            <input 
              type="text" 
              className="input-field pl-10 text-sm py-1.5"
              placeholder="Search projects or clients..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1.5">
          {filteredProjects.length === 0 ? (
            <div className="text-center py-8 text-light-muted dark:text-dark-muted text-xs">
              No projects found. Click <kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-dark-bg rounded">+</kbd> to create one.
            </div>
          ) : (
            filteredProjects.map((project) => {
              const prjId = project._id || project.projectId;
              const isSelected = selectedProject && (selectedProject._id === project._id || selectedProject.projectId === project.projectId);
              const teamCount = project.team?.length || 0;

              return (
                <div 
                  key={prjId} 
                  onClick={() => setSelectedProject(project)}
                  className={`p-3 rounded-lg cursor-pointer transition-all border ${
                    isSelected 
                      ? 'bg-blue-50/80 border-secondary dark:bg-blue-900/20 shadow-xs' 
                      : 'border-transparent hover:bg-gray-50 dark:hover:bg-dark-surface/50'
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-semibold text-sm text-primary dark:text-white truncate pr-2">
                      {project.name}
                    </h3>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium whitespace-nowrap ${getStatusColor(project.status)}`}>
                      {project.status}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-xs text-light-muted dark:text-dark-muted">{project.client}</p>
                    {teamCount > 0 && (
                      <span className="text-[10px] text-secondary font-medium flex items-center gap-1">
                        <Users size={11} /> {teamCount}
                      </span>
                    )}
                  </div>
                
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mb-1 overflow-hidden">
                    <div 
                      className="bg-secondary h-1.5 rounded-full transition-all duration-300" 
                      style={{ width: `${Math.min(100, Math.max(0, project.progress || 0))}%` }}
                    ></div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Project Details Panel */}
      <div className="w-full lg:w-2/3 flex flex-col h-full card overflow-hidden">
        {selectedProject ? (
          <>
            <div className="p-6 border-b border-light-border dark:border-dark-border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">
                    {selectedProject.name}
                  </h1>
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${getStatusColor(selectedProject.status)}`}>
                    {selectedProject.status}
                  </span>
                </div>
                <p className="text-secondary font-medium text-sm mt-1">{selectedProject.client}</p>
              </div>

              {/* Action Buttons: Edit, Manage Team, Delete */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsTeamModalOpen(true)}
                  className="btn-secondary text-xs py-1.5 px-3 flex items-center gap-1.5"
                  title="Assign Employees to this Project"
                >
                  <UserPlus size={14} className="text-secondary" /> Assign Employees
                </button>
                <button
                  onClick={() => handleOpenEditModal(selectedProject)}
                  className="p-2 text-light-muted hover:text-primary dark:hover:text-white hover:bg-gray-100 dark:hover:bg-dark-border rounded-lg transition-colors"
                  title="Edit Project"
                >
                  <Edit2 size={16} />
                </button>
                <button
                  onClick={() => handleDeleteProject(selectedProject)}
                  className="p-2 text-light-muted hover:text-danger hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                  title="Delete Project"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            
            {/* Tabs */}
            <div className="flex border-b border-light-border dark:border-dark-border px-6">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'team', label: `Team (${selectedProject.team?.length || 0})` },
                { id: 'tasks', label: 'Tasks' },
                { id: 'files', label: 'Files' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id 
                      ? 'border-secondary text-secondary font-semibold' 
                      : 'border-transparent text-light-muted dark:text-dark-muted hover:text-primary dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Contents */}
            <div className="p-6 flex-1 overflow-y-auto custom-scrollbar">
              {/* 1. OVERVIEW TAB */}
              {activeTab === 'overview' && (
                <div className="space-y-6 animate-fade-in">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="card bg-gray-50 dark:bg-dark-bg p-4 flex items-center gap-3">
                      <div className="p-2.5 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-secondary">
                        <Calendar size={20} />
                      </div>
                      <div>
                        <p className="text-xs text-light-muted dark:text-dark-muted font-medium">Start Date</p>
                        <p className="font-semibold text-sm text-primary dark:text-white">{selectedProject.startDate}</p>
                      </div>
                    </div>

                    <div className="card bg-gray-50 dark:bg-dark-bg p-4 flex items-center gap-3">
                      <div className="p-2.5 rounded-lg bg-red-100 dark:bg-red-900/30 text-danger">
                        <Calendar size={20} />
                      </div>
                      <div>
                        <p className="text-xs text-light-muted dark:text-dark-muted font-medium">End Date</p>
                        <p className="font-semibold text-sm text-primary dark:text-white">{selectedProject.endDate}</p>
                      </div>
                    </div>

                    <div className="card bg-gray-50 dark:bg-dark-bg p-4 flex items-center gap-3">
                      <div className="p-2.5 rounded-lg bg-green-100 dark:bg-green-900/30 text-success">
                        <CheckSquare size={20} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center">
                          <p className="text-xs text-light-muted dark:text-dark-muted font-medium">Progress</p>
                          <span className="text-xs font-bold text-success">{selectedProject.progress || 0}%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mt-1.5 overflow-hidden">
                          <div 
                            className="bg-success h-1.5 rounded-full" 
                            style={{ width: `${selectedProject.progress || 0}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-sm text-primary dark:text-white mb-2">Project Description</h3>
                    <p className="text-light-muted dark:text-dark-muted text-sm leading-relaxed p-4 bg-gray-50 dark:bg-dark-bg rounded-lg border border-light-border dark:border-dark-border">
                      {selectedProject.description || 'No detailed description provided for this project.'}
                    </p>
                  </div>

                  {/* Assigned Team Preview on Overview */}
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-semibold text-sm text-primary dark:text-white flex items-center gap-2">
                        <Users size={16} className="text-secondary" />
                        Assigned Project Team ({selectedProject.team?.length || 0})
                      </h3>
                      <button 
                        onClick={() => setActiveTab('team')}
                        className="text-xs text-secondary hover:underline font-medium"
                      >
                        View & Manage Team →
                      </button>
                    </div>

                    {(!selectedProject.team || selectedProject.team.length === 0) ? (
                      <div className="p-4 bg-gray-50 dark:bg-dark-bg rounded-lg border border-dashed border-light-border dark:border-dark-border text-center text-xs text-light-muted">
                        No employees assigned yet. Click <button onClick={() => setIsTeamModalOpen(true)} className="text-secondary underline font-semibold">Assign Employees</button> to assign members.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                        {selectedProject.team.map((member, idx) => (
                          <div 
                            key={member.employeeId || idx}
                            className="p-2.5 bg-gray-50 dark:bg-dark-bg rounded-lg border border-light-border dark:border-dark-border flex items-center gap-3"
                          >
                            <div className="h-8 w-8 rounded-full bg-secondary/10 text-secondary font-bold flex items-center justify-center text-xs shrink-0">
                              {member.name ? member.name.charAt(0).toUpperCase() : 'E'}
                            </div>
                            <div className="truncate">
                              <p className="text-xs font-semibold text-primary dark:text-white truncate">{member.name}</p>
                              <p className="text-[10px] text-light-muted dark:text-dark-muted truncate">
                                {member.employeeId && <span className="font-mono">{member.employeeId} • </span>}
                                {member.designation || member.department || 'Staff'}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 2. TEAM TAB (DECIDE AND ASSIGN EMPLOYEES) */}
              {activeTab === 'team' && (
                <div className="space-y-6 animate-fade-in">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-3 border-b border-light-border dark:border-dark-border">
                    <div>
                      <h2 className="text-base font-bold text-primary dark:text-white flex items-center gap-2">
                        <Users size={18} className="text-secondary" />
                        Project Team Members
                      </h2>
                      <p className="text-xs text-light-muted dark:text-dark-muted mt-0.5">
                        Employees currently assigned to work on {selectedProject.name}.
                      </p>
                    </div>

                    <button
                      onClick={() => setIsTeamModalOpen(true)}
                      className="btn-primary text-xs py-2 px-3.5 flex items-center gap-1.5 shadow-sm"
                    >
                      <UserPlus size={15} /> Assign More Employees
                    </button>
                  </div>

                  {(!selectedProject.team || selectedProject.team.length === 0) ? (
                    <div className="p-8 text-center bg-gray-50 dark:bg-dark-bg rounded-xl border-2 border-dashed border-light-border dark:border-dark-border">
                      <div className="w-12 h-12 mx-auto rounded-full bg-blue-50 dark:bg-blue-900/30 text-secondary flex items-center justify-center mb-3">
                        <Users size={24} />
                      </div>
                      <h3 className="font-bold text-sm text-primary dark:text-white">No Employees Assigned Yet</h3>
                      <p className="text-xs text-light-muted dark:text-dark-muted max-w-sm mx-auto mt-1 mb-4">
                        Decide and allocate team members from the employee directory to deliver this project on schedule.
                      </p>
                      <button
                        onClick={() => setIsTeamModalOpen(true)}
                        className="btn-primary text-xs py-2 px-4 inline-flex items-center gap-1.5"
                      >
                        <UserPlus size={14} /> Assign Employees Now
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedProject.team.map((member, idx) => (
                        <div 
                          key={member.employeeId || idx}
                          className="p-4 bg-gray-50 dark:bg-dark-bg rounded-xl border border-light-border dark:border-dark-border flex items-center justify-between gap-3 hover:border-secondary/40 transition-colors"
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <div className="h-11 w-11 rounded-full bg-secondary/15 text-secondary font-bold flex items-center justify-center text-sm shrink-0 border border-secondary/20">
                              {member.name ? member.name.charAt(0).toUpperCase() : 'E'}
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <h4 className="font-bold text-sm text-primary dark:text-white truncate">
                                  {member.name}
                                </h4>
                                {member.employeeId && (
                                  <span className="text-[10px] font-mono bg-white dark:bg-dark-surface px-1.5 py-0.5 rounded border border-light-border dark:border-dark-border font-semibold text-secondary shrink-0">
                                    {member.employeeId}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-light-muted dark:text-dark-muted truncate mt-0.5">
                                {member.designation || 'Staff'} • <span className="font-medium">{member.department || 'General'}</span>
                              </p>
                            </div>
                          </div>

                          <button
                            onClick={() => handleRemoveTeamMember(member.employeeId)}
                            className="p-1.5 text-light-muted hover:text-danger hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors shrink-0"
                            title={`Unassign ${member.name} from project`}
                          >
                            <UserMinus size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* 3. TASKS TAB */}
              {activeTab === 'tasks' && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex justify-between items-center pb-3 border-b border-light-border dark:border-dark-border">
                    <h2 className="text-base font-bold text-primary dark:text-white flex items-center gap-2">
                      <CheckSquare size={18} className="text-secondary" />
                      Project Milestones & Deliverables
                    </h2>
                    <span className="text-xs text-light-muted">Linked to Task Board</span>
                  </div>

                  <div className="space-y-2.5">
                    {[
                      { code: 'TSK-101', title: 'System Architecture & Requirements Review', status: 'Completed', date: 'Jun 10' },
                      { code: 'TSK-102', title: 'Sprint 1 Core Backend Modules & API Specs', status: 'In Progress', date: 'Jun 18' },
                      { code: 'TSK-103', title: 'Component Library & UI Layout Assembly', status: 'In Progress', date: 'Jun 22' },
                      { code: 'TSK-104', title: 'Security Audit & End-to-End Regression Test', status: 'Pending', date: 'Jul 05' },
                    ].map(task => (
                      <div 
                        key={task.code}
                        className="p-3 bg-gray-50 dark:bg-dark-bg rounded-lg border border-light-border dark:border-dark-border flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono font-bold text-secondary bg-secondary/10 px-2 py-0.5 rounded text-[11px]">
                            {task.code}
                          </span>
                          <span className="font-semibold text-primary dark:text-white">{task.title}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-light-muted">{task.date}</span>
                          <span className={`px-2 py-0.5 rounded-full font-medium text-[10px] ${getStatusColor(task.status)}`}>
                            {task.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. FILES TAB */}
              {activeTab === 'files' && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex justify-between items-center pb-3 border-b border-light-border dark:border-dark-border">
                    <h2 className="text-base font-bold text-primary dark:text-white flex items-center gap-2">
                      <Paperclip size={18} className="text-secondary" />
                      Project Attachments & Documents
                    </h2>
                    <button className="btn-secondary text-xs py-1.5 px-3 flex items-center gap-1.5">
                      <Plus size={14} /> Upload File
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { name: 'Project_Scope_Statement.pdf', size: '2.4 MB', date: '2026-06-02' },
                      { name: 'Technical_Specification_v1.2.docx', size: '1.1 MB', date: '2026-06-05' },
                      { name: 'Database_Schema_Diagram.png', size: '840 KB', date: '2026-06-12' },
                      { name: 'Client_Signoff_Agreement.pdf', size: '520 KB', date: '2026-06-14' },
                    ].map((f, i) => (
                      <div 
                        key={i}
                        className="p-3 bg-gray-50 dark:bg-dark-bg rounded-lg border border-light-border dark:border-dark-border flex items-center justify-between text-xs hover:border-secondary/50 transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <FileText size={18} className="text-secondary shrink-0" />
                          <div className="truncate">
                            <p className="font-semibold text-primary dark:text-white truncate">{f.name}</p>
                            <p className="text-[10px] text-light-muted">{f.size} • {f.date}</p>
                          </div>
                        </div>
                        <button className="p-1 text-light-muted hover:text-secondary rounded">
                          <Download size={15} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-light-muted p-8 text-center">
            <Briefcase size={40} className="mb-3 opacity-30" />
            <p className="font-medium text-sm">Select a project from the left to view details</p>
            <p className="text-xs mt-1">Or click the + button to create a new project and assign employees.</p>
          </div>
        )}
      </div>

      {/* CREATE / EDIT PROJECT MODAL (WITH EMPLOYEE ASSIGNMENT DECISION) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="card max-w-xl w-full p-6 shadow-2xl relative max-h-[92vh] overflow-y-auto custom-scrollbar">
            <div className="flex justify-between items-center pb-3 border-b border-light-border dark:border-dark-border mb-4">
              <h2 className="text-lg font-bold text-primary dark:text-white flex items-center gap-2">
                <Briefcase size={20} className="text-secondary" />
                {editingProject ? 'Edit Project' : 'Create New Project'}
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)}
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

            {modalSuccess && (
              <div className="mb-4 p-3 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg flex items-center gap-2 text-success text-xs">
                <CheckCircle2 size={16} className="shrink-0" />
                <span>{modalSuccess}</span>
              </div>
            )}

            <form onSubmit={handleSubmitProject} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">Project Name *</label>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="e.g. AI Workflow Optimization"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="label">Client / Organization *</label>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="e.g. Acme Corp"
                    value={formData.client}
                    onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">Start Date *</label>
                  <input
                    type="date"
                    className="input-field"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="label">End Date *</label>
                  <input
                    type="date"
                    className="input-field"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">Status</label>
                  <select
                    className="input-field"
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Testing">Testing</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>

                <div>
                  <label className="label">Progress Completion ({formData.progress}%)</label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    className="w-full mt-2 accent-secondary"
                    value={formData.progress}
                    onChange={(e) => setFormData({ ...formData, progress: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="label">Project Scope & Description</label>
                <textarea
                  rows="3"
                  className="input-field"
                  placeholder="Define objectives, scope and key deliverables..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                ></textarea>
              </div>

              {/* DECIDE WHICH EMPLOYEES TO ASSIGN */}
              <div className="pt-2">
                <div className="flex justify-between items-center mb-2">
                  <label className="label mb-0 flex items-center gap-1.5 font-bold">
                    <Users size={15} className="text-secondary" />
                    Decide Assigned Employees ({formData.selectedEmployeeIds.length} Selected)
                  </label>
                  <span className="text-[11px] text-light-muted">
                    Total Directory: {employees.length}
                  </span>
                </div>

                <div className="p-3 bg-gray-50 dark:bg-dark-bg rounded-lg border border-light-border dark:border-dark-border max-h-44 overflow-y-auto custom-scrollbar space-y-1.5">
                  {employees.length === 0 ? (
                    <p className="text-xs text-light-muted text-center py-2">No employees available in Employee Management.</p>
                  ) : (
                    employees.map(emp => {
                      const empId = emp.employeeId || emp._id;
                      const isChecked = formData.selectedEmployeeIds.includes(empId);
                      const displayName = emp.name || `${emp.firstName || ''} ${emp.lastName || ''}`.trim() || 'Employee';

                      return (
                        <label 
                          key={empId}
                          className={`flex items-center justify-between p-2 rounded-md cursor-pointer transition-colors text-xs border ${
                            isChecked 
                              ? 'bg-blue-50/80 dark:bg-blue-900/30 border-secondary/40 text-primary dark:text-white font-medium' 
                              : 'border-transparent hover:bg-gray-100/70 dark:hover:bg-dark-surface text-light-muted dark:text-dark-muted'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => handleToggleEmployee(empId)}
                              className="rounded border-gray-300 text-secondary focus:ring-secondary h-4 w-4"
                            />
                            <div className="flex items-center gap-1.5">
                              <span className="font-mono text-[10px] bg-white dark:bg-dark-surface px-1.5 py-0.5 rounded border border-light-border dark:border-dark-border font-semibold text-secondary">
                                {emp.employeeId || 'EMP'}
                              </span>
                              <span className="text-primary dark:text-white font-semibold">{displayName}</span>
                              <span className="text-[11px] text-light-muted">({emp.department})</span>
                            </div>
                          </div>
                          <span className="text-[11px] text-light-muted">{emp.designation || 'Staff'}</span>
                        </label>
                      );
                    })
                  )}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-light-border dark:border-dark-border mt-6">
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
                  <Check size={16} /> {submitting ? 'Saving...' : editingProject ? 'Update Project' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* QUICK ASSIGN TEAM MODAL (FOR DIRECT ASSIGNMENT ON SELECTED PROJECT) */}
      {isTeamModalOpen && selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="card max-w-md w-full p-6 shadow-2xl relative max-h-[85vh] overflow-y-auto custom-scrollbar">
            <div className="flex justify-between items-center pb-3 border-b border-light-border dark:border-dark-border mb-4">
              <div>
                <h2 className="text-base font-bold text-primary dark:text-white flex items-center gap-2">
                  <UserPlus size={18} className="text-secondary" />
                  Assign Team Members
                </h2>
                <p className="text-xs text-light-muted dark:text-dark-muted mt-0.5">
                  Project: <strong className="text-primary dark:text-white">{selectedProject.name}</strong>
                </p>
              </div>
              <button 
                onClick={() => setIsTeamModalOpen(false)}
                className="p-1 rounded-full text-light-muted hover:text-primary dark:hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-light-muted uppercase tracking-wider mb-2">
                Click to assign / unassign employees:
              </p>

              {employees.map(emp => {
                const isAssigned = (selectedProject.team || []).some(m => m.employeeId === emp.employeeId);
                const displayName = emp.name || `${emp.firstName || ''} ${emp.lastName || ''}`.trim() || 'Employee';

                return (
                  <div 
                    key={emp.employeeId || emp._id}
                    className={`p-2.5 rounded-lg border flex items-center justify-between transition-colors ${
                      isAssigned 
                        ? 'bg-blue-50/70 dark:bg-blue-900/20 border-secondary/30' 
                        : 'bg-white dark:bg-dark-surface border-light-border dark:border-dark-border'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="h-8 w-8 rounded-full bg-secondary/10 text-secondary font-bold flex items-center justify-center text-xs shrink-0">
                        {displayName.charAt(0).toUpperCase()}
                      </div>
                      <div className="truncate">
                        <div className="flex items-center gap-1.5">
                          <span className="font-semibold text-xs text-primary dark:text-white truncate">{displayName}</span>
                          <span className="text-[10px] font-mono bg-gray-100 dark:bg-dark-bg px-1 rounded text-light-muted">
                            {emp.employeeId}
                          </span>
                        </div>
                        <p className="text-[10px] text-light-muted truncate">
                          {emp.designation || 'Staff'} • {emp.department}
                        </p>
                      </div>
                    </div>

                    {isAssigned ? (
                      <button
                        onClick={() => handleRemoveTeamMember(emp.employeeId)}
                        className="btn-danger text-[11px] py-1 px-2.5 flex items-center gap-1 shrink-0"
                      >
                        <UserMinus size={12} /> Remove
                      </button>
                    ) : (
                      <button
                        onClick={() => handleQuickAssignEmployee(emp)}
                        className="btn-primary text-[11px] py-1 px-2.5 flex items-center gap-1 shrink-0"
                      >
                        <UserPlus size={12} /> Assign
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 pt-3 border-t border-light-border dark:border-dark-border flex justify-end">
              <button
                onClick={() => setIsTeamModalOpen(false)}
                className="btn-primary text-xs py-2 px-4"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectList;
