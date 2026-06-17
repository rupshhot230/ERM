import React, { useState } from 'react';
import { Search, Plus, MapPin, Edit, Trash } from 'lucide-react';

const Branches = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const branches = [
    { id: 'BR-001', name: 'New York HQ', location: '123 Wall St, NY', manager: 'John Doe', employees: 85, status: 'Active' },
    { id: 'BR-002', name: 'London Office', location: '45 Oxford St, UK', manager: 'Jane Smith', employees: 42, status: 'Active' },
    { id: 'BR-003', name: 'Sydney Branch', location: '88 George St, AU', manager: 'Mike Ross', employees: 29, status: 'Active' },
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">Branches</h1>
          <p className="text-light-muted dark:text-dark-muted text-sm mt-1">Manage corporate branch locations.</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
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
          {branches.filter(b => b.name.toLowerCase().includes(searchTerm.toLowerCase())).map((branch) => (
            <div key={branch.id} className="card p-5 hover:shadow-md transition-shadow bg-white dark:bg-dark-surface">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-secondary rounded-lg">
                  <MapPin size={24} />
                </div>
                <span className="bg-green-100 text-green-800 text-xs px-2.5 py-1 rounded-full dark:bg-green-900/30 dark:text-green-400 font-medium">
                  {branch.status}
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-primary dark:text-white mb-1">{branch.name}</h3>
              <p className="text-sm text-light-muted dark:text-dark-muted mb-4">{branch.location}</p>
              
              <div className="flex justify-between items-center text-sm border-t border-light-border dark:border-dark-border pt-4">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Manager</p>
                  <p className="font-medium text-primary dark:text-white">{branch.manager}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Employees</p>
                  <p className="font-medium text-primary dark:text-white">{branch.employees}</p>
                </div>
              </div>
              
              <div className="flex gap-2 mt-4 pt-4 border-t border-light-border dark:border-dark-border">
                <button className="flex-1 py-1.5 text-sm text-secondary border border-secondary rounded-md hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors flex justify-center items-center gap-1">
                  <Edit size={14} /> Edit
                </button>
                <button className="flex-1 py-1.5 text-sm text-danger border border-danger rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors flex justify-center items-center gap-1">
                  <Trash size={14} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Branches;
