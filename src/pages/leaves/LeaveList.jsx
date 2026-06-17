import React, { useState } from 'react';
import { Plus, Check, X, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

const LeaveList = () => {
  // Dummy data
  const [leaves, setLeaves] = useState([
    { id: 'L001', employee: 'John Doe', type: 'Sick Leave', startDate: '2026-06-15', endDate: '2026-06-16', days: 2, status: 'Pending' },
    { id: 'L002', employee: 'Jane Smith', type: 'Annual Leave', startDate: '2026-06-20', endDate: '2026-06-25', days: 5, status: 'Approved' },
    { id: 'L003', employee: 'Michael Johnson', type: 'Casual Leave', startDate: '2026-06-12', endDate: '2026-06-12', days: 1, status: 'Rejected' },
    { id: 'L004', employee: 'Emily Davis', type: 'Sick Leave', startDate: '2026-06-18', endDate: '2026-06-18', days: 1, status: 'Pending' },
  ]);

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">Leave Management</h1>
          <p className="text-light-muted dark:text-dark-muted text-sm mt-1">View and manage employee leave requests.</p>
        </div>
        
        <Link to="/leaves/apply" className="btn-primary flex items-center gap-2">
          <Plus size={16} /> Apply Leave
        </Link>
      </div>

      <div className="card overflow-hidden">
        <div className="p-4 border-b border-light-border dark:border-dark-border flex gap-4">
          <button className="text-sm font-medium text-secondary border-b-2 border-secondary pb-1">All Requests</button>
          <button className="text-sm font-medium text-light-muted dark:text-dark-muted hover:text-primary dark:hover:text-white pb-1">Pending</button>
          <button className="text-sm font-medium text-light-muted dark:text-dark-muted hover:text-primary dark:hover:text-white pb-1">Approved</button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-light-muted dark:text-dark-muted uppercase bg-gray-50 dark:bg-dark-bg border-b dark:border-dark-border">
              <tr>
                <th className="px-6 py-4 font-medium">Employee</th>
                <th className="px-6 py-4 font-medium">Leave Type</th>
                <th className="px-6 py-4 font-medium">Date Range</th>
                <th className="px-6 py-4 font-medium">Days</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {leaves.map((leave) => (
                <tr key={leave.id} className="border-b dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-bg/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-primary dark:text-white">{leave.employee}</td>
                  <td className="px-6 py-4">{leave.type}</td>
                  <td className="px-6 py-4">
                    {leave.startDate} <span className="text-light-muted">to</span> {leave.endDate}
                  </td>
                  <td className="px-6 py-4">{leave.days}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full ${
                      leave.status === 'Approved' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                      leave.status === 'Pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                      'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                    }`}>
                      {leave.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      {leave.status === 'Pending' && (
                        <>
                          <button className="text-success hover:bg-green-50 dark:hover:bg-green-900/20 p-1.5 rounded transition-colors" title="Approve">
                            <Check size={18} />
                          </button>
                          <button className="text-danger hover:bg-red-50 dark:hover:bg-red-900/20 p-1.5 rounded transition-colors" title="Reject">
                            <X size={18} />
                          </button>
                        </>
                      )}
                      <button className="text-light-muted hover:text-secondary p-1.5 rounded transition-colors" title="View Details">
                        <Eye size={18} />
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

export default LeaveList;
