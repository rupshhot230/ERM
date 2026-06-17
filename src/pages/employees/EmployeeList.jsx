import React, { useState } from 'react';
import { Search, Plus, Filter, MoreVertical, Edit, Trash, Eye, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

const EmployeeList = () => {
  // Dummy data
  const [employees, setEmployees] = useState([
    { id: 'EMP001', name: 'John Doe', email: 'john@company.com', department: 'Engineering', branch: 'New York', status: 'Active' },
    { id: 'EMP002', name: 'Jane Smith', email: 'jane@company.com', department: 'Sales', branch: 'London', status: 'Active' },
    { id: 'EMP003', name: 'Michael Johnson', email: 'michael@company.com', department: 'HR', branch: 'New York', status: 'On Leave' },
    { id: 'EMP004', name: 'Emily Davis', email: 'emily@company.com', department: 'Marketing', branch: 'Sydney', status: 'Inactive' },
    { id: 'EMP005', name: 'David Wilson', email: 'david@company.com', department: 'Engineering', branch: 'London', status: 'Active' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">Employees</h1>
          <p className="text-light-muted dark:text-dark-muted text-sm mt-1">Manage your workforce here.</p>
        </div>
        
        <div className="flex gap-2">
          <button className="btn-secondary flex items-center gap-2">
            <Download size={16} /> Export
          </button>
          <Link to="/employees/add" className="btn-primary flex items-center gap-2">
            <Plus size={16} /> Add Employee
          </Link>
        </div>
      </div>

      <div className="card overflow-hidden">
        {/* Table Toolbar */}
        <div className="p-4 border-b border-light-border dark:border-dark-border flex flex-col sm:flex-row justify-between gap-4">
          <div className="relative w-full sm:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={16} className="text-gray-400" />
            </div>
            <input 
              type="text" 
              className="input-field pl-10 text-sm py-1.5"
              placeholder="Search employees..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <button className="btn-secondary flex items-center gap-2 text-sm py-1.5">
            <Filter size={16} /> Filter
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-light-muted dark:text-dark-muted uppercase bg-gray-50 dark:bg-dark-bg border-b dark:border-dark-border">
              <tr>
                <th className="px-6 py-4 font-medium">Employee</th>
                <th className="px-6 py-4 font-medium">ID</th>
                <th className="px-6 py-4 font-medium">Department</th>
                <th className="px-6 py-4 font-medium">Branch</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((emp) => (
                <tr key={emp.id} className="border-b dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-bg/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="h-8 w-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center font-bold mr-3">
                        {emp.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-primary dark:text-white">{emp.name}</div>
                        <div className="text-xs text-light-muted dark:text-dark-muted">{emp.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">{emp.id}</td>
                  <td className="px-6 py-4">{emp.department}</td>
                  <td className="px-6 py-4">{emp.branch}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full ${
                      emp.status === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                      emp.status === 'On Leave' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                      'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                    }`}>
                      {emp.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Link to={`/employees/${emp.id}`} className="text-light-muted hover:text-secondary transition-colors p-1">
                        <Eye size={18} />
                      </Link>
                      <button className="text-light-muted hover:text-blue-500 transition-colors p-1">
                        <Edit size={18} />
                      </button>
                      <button className="text-light-muted hover:text-danger transition-colors p-1">
                        <Trash size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-6 py-8 text-center text-light-muted dark:text-dark-muted">
                    No employees found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Dummy */}
        <div className="p-4 border-t border-light-border dark:border-dark-border flex items-center justify-between text-sm text-light-muted dark:text-dark-muted">
          <div>Showing 1 to {filteredEmployees.length} of {employees.length} entries</div>
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-light-border dark:border-dark-border rounded-md hover:bg-gray-50 dark:hover:bg-dark-bg disabled:opacity-50" disabled>Prev</button>
            <button className="px-3 py-1 border border-secondary bg-secondary text-white rounded-md">1</button>
            <button className="px-3 py-1 border border-light-border dark:border-dark-border rounded-md hover:bg-gray-50 dark:hover:bg-dark-bg disabled:opacity-50" disabled>Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeList;
