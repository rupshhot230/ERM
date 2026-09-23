import React, { useState, useEffect } from 'react';
import { Plus, Check, X, Eye, Calendar, Clock, User, AlertCircle, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../api/api';

const LeaveList = () => {
  const [leaves, setLeaves] = useState([]);
  const [filterTab, setFilterTab] = useState('All');
  const [selectedLeave, setSelectedLeave] = useState(null);
  const [loading, setLoading] = useState(false);

  // Check logged-in user role
  const currentUser = JSON.parse(localStorage.getItem('erm-user') || '{}');
  const isEmployee = currentUser?.role === 'Employee';

  const fetchLeaves = async () => {
    try {
      setLoading(true);
      const res = await api.get('/leaves');
      if (res.data.success) {
        setLeaves(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching leaves:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await api.put(`/leaves/${id}/status`, { status });
      fetchLeaves();
    } catch (err) {
      console.error('Error updating leave status:', err);
    }
  };

  // If user is employee, filter to their own leaves; admins see all leaves
  const visibleLeaves = isEmployee
    ? leaves.filter(l => 
        (currentUser.name && l.employee?.toLowerCase() === currentUser.name.toLowerCase()) || 
        (currentUser.employeeId && l.employeeId === currentUser.employeeId)
      )
    : leaves;

  const filteredLeaves = visibleLeaves.filter(l => {
    if (filterTab === 'Pending') return l.status === 'Pending';
    if (filterTab === 'Approved') return l.status === 'Approved';
    if (filterTab === 'Rejected') return l.status === 'Rejected';
    return true;
  });

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">
            {isEmployee ? 'My Leave Applications' : 'Leave Management'}
          </h1>
          <p className="text-light-muted dark:text-dark-muted text-sm mt-1">
            {isEmployee 
              ? 'Track your submitted leave requests and approval status.' 
              : 'Review, approve, or reject employee leave requests.'}
          </p>
        </div>
        
        {/* ONLY EMPLOYEES CAN APPLY FOR LEAVES */}
        {isEmployee && (
          <Link to="/leaves/apply" className="btn-primary flex items-center gap-2">
            <Plus size={16} /> Apply Leave
          </Link>
        )}
      </div>

      <div className="card overflow-hidden">
        <div className="p-4 border-b border-light-border dark:border-dark-border flex gap-4 overflow-x-auto">
          {['All', 'Pending', 'Approved', 'Rejected'].map((tab) => (
            <button 
              key={tab}
              onClick={() => setFilterTab(tab)}
              className={`text-sm font-medium pb-1 whitespace-nowrap transition-colors ${
                filterTab === tab 
                  ? 'text-secondary border-b-2 border-secondary font-semibold' 
                  : 'text-light-muted dark:text-dark-muted hover:text-primary dark:hover:text-white'
              }`}
            >
              {tab === 'All' ? 'All Requests' : tab}
            </button>
          ))}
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
              {filteredLeaves.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-8 text-center text-light-muted dark:text-dark-muted">
                    {loading ? 'Loading leave requests...' : 'No leave requests found for this filter.'}
                  </td>
                </tr>
              ) : (
                filteredLeaves.map((leave) => {
                  const id = leave._id || leave.leaveId;
                  return (
                    <tr key={id} className="border-b dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-bg/50 transition-colors">
                      <td className="px-6 py-4 font-medium text-primary dark:text-white">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center font-bold text-xs shrink-0">
                            {leave.employee?.charAt(0) || 'E'}
                          </div>
                          <div>
                            <span className="font-semibold">{leave.employee}</span>
                            {leave.employeeId && (
                              <span className="ml-1.5 text-[10px] font-mono bg-gray-100 dark:bg-dark-bg px-1 rounded text-light-muted dark:text-dark-muted">
                                {leave.employeeId}
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">{leave.leaveType || leave.type}</td>
                      <td className="px-6 py-4">
                        {leave.startDate} <span className="text-light-muted">to</span> {leave.endDate}
                      </td>
                      <td className="px-6 py-4 font-semibold">{leave.days} {leave.days === 1 ? 'day' : 'days'}</td>
                      <td className="px-6 py-4">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                          leave.status === 'Approved' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                          leave.status === 'Pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                          'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                        }`}>
                          {leave.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          {/* Only Admin / Manager can Approve or Reject */}
                          {!isEmployee && leave.status === 'Pending' && (
                            <>
                              <button 
                                onClick={() => handleStatusChange(id, 'Approved')}
                                className="text-success hover:bg-green-50 dark:hover:bg-green-900/20 p-1.5 rounded transition-colors" 
                                title="Approve Request"
                              >
                                <Check size={18} />
                              </button>
                              <button 
                                onClick={() => handleStatusChange(id, 'Rejected')}
                                className="text-danger hover:bg-red-50 dark:hover:bg-red-900/20 p-1.5 rounded transition-colors" 
                                title="Reject Request"
                              >
                                <X size={18} />
                              </button>
                            </>
                          )}
                          <button 
                            onClick={() => setSelectedLeave(leave)}
                            className="text-light-muted hover:text-secondary p-1.5 rounded transition-colors" 
                            title="View Details"
                          >
                            <Eye size={18} />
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

      {/* Leave Details Modal */}
      {selectedLeave && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="card max-w-md w-full p-6 shadow-2xl relative">
            <div className="flex justify-between items-center pb-3 border-b border-light-border dark:border-dark-border mb-4">
              <h2 className="text-lg font-bold text-primary dark:text-white flex items-center gap-2">
                <FileText size={18} className="text-secondary" />
                Leave Request Details
              </h2>
              <button 
                onClick={() => setSelectedLeave(null)}
                className="p-1 rounded-full text-light-muted hover:text-primary dark:hover:text-white hover:bg-gray-100 dark:hover:bg-dark-border"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-3.5 text-sm">
              <div className="flex justify-between items-center py-1.5 border-b border-light-border dark:border-dark-border">
                <span className="text-light-muted dark:text-dark-muted">Employee:</span>
                <span className="font-semibold text-primary dark:text-white flex items-center gap-1.5">
                  {selectedLeave.employee}
                  {selectedLeave.employeeId && (
                    <span className="text-xs font-mono bg-gray-100 dark:bg-dark-bg px-1 rounded">
                      {selectedLeave.employeeId}
                    </span>
                  )}
                </span>
              </div>

              <div className="flex justify-between items-center py-1.5 border-b border-light-border dark:border-dark-border">
                <span className="text-light-muted dark:text-dark-muted">Leave Type:</span>
                <span className="font-medium text-primary dark:text-white">{selectedLeave.leaveType || selectedLeave.type}</span>
              </div>

              <div className="flex justify-between items-center py-1.5 border-b border-light-border dark:border-dark-border">
                <span className="text-light-muted dark:text-dark-muted">Duration:</span>
                <span className="font-medium text-primary dark:text-white">
                  {selectedLeave.startDate} to {selectedLeave.endDate} ({selectedLeave.days} days)
                </span>
              </div>

              <div className="flex justify-between items-center py-1.5 border-b border-light-border dark:border-dark-border">
                <span className="text-light-muted dark:text-dark-muted">Current Status:</span>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                  selectedLeave.status === 'Approved' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                  selectedLeave.status === 'Pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                  'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                }`}>
                  {selectedLeave.status}
                </span>
              </div>

              <div className="pt-2">
                <p className="text-xs font-medium text-light-muted dark:text-dark-muted mb-1">Reason for Leave:</p>
                <div className="p-3 bg-gray-50 dark:bg-dark-bg rounded-lg border border-light-border dark:border-dark-border text-xs text-primary dark:text-gray-200">
                  {selectedLeave.reason || 'No specific reason provided.'}
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              {!isEmployee && selectedLeave.status === 'Pending' && (
                <>
                  <button
                    onClick={() => {
                      handleStatusChange(selectedLeave._id || selectedLeave.leaveId, 'Approved');
                      setSelectedLeave(null);
                    }}
                    className="btn-success text-xs py-2 px-3 flex items-center gap-1.5"
                  >
                    <Check size={14} /> Approve
                  </button>
                  <button
                    onClick={() => {
                      handleStatusChange(selectedLeave._id || selectedLeave.leaveId, 'Rejected');
                      setSelectedLeave(null);
                    }}
                    className="btn-danger text-xs py-2 px-3 flex items-center gap-1.5"
                  >
                    <X size={14} /> Reject
                  </button>
                </>
              )}
              <button
                onClick={() => setSelectedLeave(null)}
                className="btn-secondary text-xs py-2 px-4"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeaveList;
