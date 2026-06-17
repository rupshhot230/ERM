import React, { useState } from 'react';
import { Search, Plus, Building2, Users, Edit, Trash } from 'lucide-react';

const Departments = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const departments = [
    { id: 'D01', name: 'Engineering', head: 'Alice Cooper', count: 45, budget: '$500K' },
    { id: 'D02', name: 'Sales', head: 'Bob Martin', count: 30, budget: '$250K' },
    { id: 'D03', name: 'Human Resources', head: 'Carol White', count: 12, budget: '$100K' },
    { id: 'D04', name: 'Marketing', head: 'Dave Clark', count: 25, budget: '$300K' },
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">Departments</h1>
          <p className="text-light-muted dark:text-dark-muted text-sm mt-1">Manage organizational departments.</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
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
              {departments.filter(d => d.name.toLowerCase().includes(searchTerm.toLowerCase())).map((dept) => (
                <tr key={dept.id} className="border-b dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-bg/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg dark:bg-indigo-900/30 dark:text-indigo-400">
                        <Building2 size={18} />
                      </div>
                      <span className="font-medium text-primary dark:text-white">{dept.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-primary dark:text-white">{dept.head}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      <Users size={16} className="text-gray-400" />
                      <span>{dept.count} Members</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-light-muted dark:text-dark-muted">{dept.budget}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="text-light-muted hover:text-blue-500 p-1" title="Edit">
                        <Edit size={18} />
                      </button>
                      <button className="text-light-muted hover:text-danger p-1" title="Delete">
                        <Trash size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Departments;
