import React, { useState } from 'react';
import { Search, Plus, Calendar, Paperclip, CheckSquare, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProjectList = () => {
  const [projects] = useState([
    { id: 'PRJ001', name: 'Website Redesign', client: 'Acme Corp', startDate: '2026-06-01', endDate: '2026-08-15', status: 'In Progress', progress: 45 },
    { id: 'PRJ002', name: 'Mobile App MVP', client: 'Globex Inc', startDate: '2026-05-15', endDate: '2026-07-30', status: 'Testing', progress: 80 },
    { id: 'PRJ003', name: 'Cloud Migration', client: 'Stark Ind', startDate: '2026-07-01', endDate: '2026-09-30', status: 'Pending', progress: 0 },
    { id: 'PRJ004', name: 'ERP Integration', client: 'Wayne Ent', startDate: '2026-01-10', endDate: '2026-05-20', status: 'Completed', progress: 100 },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProject, setSelectedProject] = useState(projects[0]);
  const [activeTab, setActiveTab] = useState('overview');

  const getStatusColor = (status) => {
    switch(status) {
      case 'Pending': return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400';
      case 'In Progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Testing': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'Completed': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      default: return '';
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-8rem)]">
      {/* Project List Sidebar */}
      <div className="w-full lg:w-1/3 flex flex-col h-full card overflow-hidden">
        <div className="p-4 border-b border-light-border dark:border-dark-border">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold font-poppins text-primary dark:text-white">Projects</h2>
            <button className="btn-primary p-1.5"><Plus size={18} /></button>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={16} className="text-gray-400" />
            </div>
            <input 
              type="text" 
              className="input-field pl-10 text-sm py-1.5"
              placeholder="Search projects..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar p-2">
          {projects.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase())).map((project) => (
            <div 
              key={project.id} 
              onClick={() => setSelectedProject(project)}
              className={`p-3 rounded-lg mb-2 cursor-pointer transition-colors border ${
                selectedProject.id === project.id 
                  ? 'bg-blue-50 border-secondary dark:bg-blue-900/20' 
                  : 'border-transparent hover:bg-gray-50 dark:hover:bg-dark-surface'
              }`}
            >
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-semibold text-primary dark:text-white truncate pr-2">{project.name}</h3>
                <span className={`text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap ${getStatusColor(project.status)}`}>
                  {project.status}
                </span>
              </div>
              <p className="text-xs text-light-muted dark:text-dark-muted mb-2">{project.client}</p>
              
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mb-1">
                <div className="bg-secondary h-1.5 rounded-full" style={{ width: `${project.progress}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Details */}
      <div className="w-full lg:w-2/3 flex flex-col h-full card overflow-hidden">
        {selectedProject ? (
          <>
            <div className="p-6 border-b border-light-border dark:border-dark-border">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">{selectedProject.name}</h1>
                  <p className="text-secondary font-medium mt-1">{selectedProject.client}</p>
                </div>
                <span className={`text-sm px-3 py-1 rounded-full font-medium ${getStatusColor(selectedProject.status)}`}>
                  {selectedProject.status}
                </span>
              </div>
            </div>
            
            <div className="flex border-b border-light-border dark:border-dark-border px-6">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'team', label: 'Team' },
                { id: 'tasks', label: 'Tasks' },
                { id: 'files', label: 'Files' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id 
                      ? 'border-secondary text-secondary' 
                      : 'border-transparent text-light-muted dark:text-dark-muted hover:text-primary dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-6 flex-1 overflow-y-auto custom-scrollbar">
              {activeTab === 'overview' && (
                <div>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="card bg-gray-50 dark:bg-dark-bg p-4 flex items-center gap-3">
                      <Calendar className="text-primary dark:text-white" />
                      <div>
                        <p className="text-xs text-light-muted dark:text-dark-muted">Start Date</p>
                        <p className="font-medium text-primary dark:text-white">{selectedProject.startDate}</p>
                      </div>
                    </div>
                    <div className="card bg-gray-50 dark:bg-dark-bg p-4 flex items-center gap-3">
                      <Calendar className="text-danger" />
                      <div>
                        <p className="text-xs text-light-muted dark:text-dark-muted">End Date</p>
                        <p className="font-medium text-primary dark:text-white">{selectedProject.endDate}</p>
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="font-semibold mb-2">Project Description</h3>
                  <p className="text-light-muted dark:text-dark-muted text-sm leading-relaxed mb-6">
                    This is a placeholder description for the {selectedProject.name} project. In a real application, this would contain the full scope, objectives, and specific deliverables required for successful completion.
                  </p>
                </div>
              )}

              {activeTab !== 'overview' && (
                <div className="flex flex-col items-center justify-center h-full text-light-muted dark:text-dark-muted opacity-60 min-h-[200px]">
                  {activeTab === 'team' && <Users size={48} className="mb-4" />}
                  {activeTab === 'tasks' && <CheckSquare size={48} className="mb-4" />}
                  {activeTab === 'files' && <Paperclip size={48} className="mb-4" />}
                  <p>Module integration for {activeTab} pending.</p>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-light-muted">Select a project to view details</div>
        )}
      </div>
    </div>
  );
};

export default ProjectList;
