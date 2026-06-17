import React, { useState } from 'react';
import { Download, Search, Filter, Eye, DollarSign } from 'lucide-react';

const PayrollList = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const payrollData = [
    { id: 'PAY-001', employee: 'John Doe', month: 'June 2026', salary: '$5,000', bonus: '$500', net: '$5,500', status: 'Paid' },
    { id: 'PAY-002', employee: 'Jane Smith', month: 'June 2026', salary: '$6,000', bonus: '$1,000', net: '$7,000', status: 'Processing' },
    { id: 'PAY-003', employee: 'Michael Johnson', month: 'June 2026', salary: '$4,500', bonus: '$0', net: '$4,500', status: 'Paid' },
    { id: 'PAY-004', employee: 'Emily Davis', month: 'June 2026', salary: '$5,200', bonus: '$200', net: '$5,400', status: 'Failed' },
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">Payroll</h1>
          <p className="text-light-muted dark:text-dark-muted text-sm mt-1">Manage employee salaries and bonuses.</p>
        </div>
        
        <button className="btn-primary flex items-center gap-2">
          <DollarSign size={16} /> Generate Payroll
        </button>
      </div>

      <div className="card overflow-hidden">
        <div className="p-4 border-b border-light-border dark:border-dark-border flex flex-col sm:flex-row justify-between gap-4">
          <div className="relative w-full sm:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={16} className="text-gray-400" />
            </div>
            <input 
              type="text" 
              className="input-field pl-10 text-sm py-1.5"
              placeholder="Search employee..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex gap-2">
            <select className="input-field text-sm py-1.5 w-auto">
              <option>June 2026</option>
              <option>May 2026</option>
              <option>April 2026</option>
            </select>
            <button className="btn-secondary flex items-center gap-2 text-sm py-1.5">
              <Filter size={16} /> Filter
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-light-muted dark:text-dark-muted uppercase bg-gray-50 dark:bg-dark-bg border-b dark:border-dark-border">
              <tr>
                <th className="px-6 py-4 font-medium">Employee</th>
                <th className="px-6 py-4 font-medium">Month</th>
                <th className="px-6 py-4 font-medium">Base Salary</th>
                <th className="px-6 py-4 font-medium">Bonus</th>
                <th className="px-6 py-4 font-medium">Net Salary</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {payrollData.filter(p => p.employee.toLowerCase().includes(searchTerm.toLowerCase())).map((pay) => (
                <tr key={pay.id} className="border-b dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-bg/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-primary dark:text-white">{pay.employee}</td>
                  <td className="px-6 py-4">{pay.month}</td>
                  <td className="px-6 py-4 text-light-muted dark:text-dark-muted">{pay.salary}</td>
                  <td className="px-6 py-4 text-light-muted dark:text-dark-muted">{pay.bonus}</td>
                  <td className="px-6 py-4 font-medium text-primary dark:text-white">{pay.net}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full ${
                      pay.status === 'Paid' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                      pay.status === 'Processing' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                      'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                    }`}>
                      {pay.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="text-light-muted hover:text-secondary p-1" title="View Payslip">
                        <Eye size={18} />
                      </button>
                      <button className="text-light-muted hover:text-success p-1" title="Download PDF">
                        <Download size={18} />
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

export default PayrollList;
