import React, { useState, useEffect } from 'react';
import { Download, Search, Filter, Eye, DollarSign, Plus, X, Save, AlertCircle, CheckCircle2, FileText, Check, Users, Sparkles } from 'lucide-react';
import api from '../../api/api';

const PayrollList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [payrollData, setPayrollData] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState('All');

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPayslipOpen, setIsPayslipOpen] = useState(false);
  const [selectedPayslip, setSelectedPayslip] = useState(null);
  const [modalMode, setModalMode] = useState('bulk'); // 'bulk' or 'single'
  const [submitting, setSubmitting] = useState(false);
  const [modalError, setModalError] = useState('');
  const [modalSuccess, setModalSuccess] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    employee: '',
    month: 'July 2026',
    salary: '',
    bonus: '$0',
    net: '',
    status: 'Paid'
  });

  const months = ['All', 'June 2026', 'July 2026', 'August 2026', 'May 2026', 'April 2026'];

  const fetchPayroll = async () => {
    try {
      setLoading(true);
      const url = selectedMonth && selectedMonth !== 'All' 
        ? `/payroll?month=${encodeURIComponent(selectedMonth)}` 
        : '/payroll';
      const res = await api.get(url);
      if (res.data.success) {
        setPayrollData(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching payroll data:', err);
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
    fetchPayroll();
  }, [selectedMonth]);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const getEmployeeDisplayName = (emp) => {
    if (!emp) return '';
    return emp.name || `${emp.firstName || ''} ${emp.lastName || ''}`.trim() || 'Employee';
  };

  const handleOpenModal = () => {
    setModalError('');
    setModalSuccess('');
    const firstEmp = employees[0];
    const initialName = getEmployeeDisplayName(firstEmp);
    setFormData({
      employee: initialName,
      month: 'July 2026',
      salary: firstEmp?.salary ? `$${firstEmp.salary.toLocaleString()}` : '$5,000',
      bonus: '$0',
      net: '',
      status: 'Paid'
    });
    setIsModalOpen(true);
  };

  const handleEmployeeChange = (e) => {
    const empName = e.target.value;
    const empObj = employees.find(emp => getEmployeeDisplayName(emp) === empName);
    const salaryVal = empObj?.salary ? `$${empObj.salary.toLocaleString()}` : '$5,000';
    setFormData(prev => ({
      ...prev,
      employee: empName,
      salary: salaryVal
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setModalError('');
    setModalSuccess('');

    try {
      if (modalMode === 'bulk') {
        const payload = {
          generateAll: true,
          month: formData.month,
          status: formData.status,
          bonus: formData.bonus
        };
        const res = await api.post('/payroll', payload);
        if (res.data.success) {
          setModalSuccess(res.data.message);
          setTimeout(() => {
            setIsModalOpen(false);
            fetchPayroll();
          }, 1200);
        } else {
          setModalError(res.data.message || 'Failed to generate payroll');
        }
      } else {
        const res = await api.post('/payroll', formData);
        if (res.data.success) {
          setModalSuccess('Payroll created successfully!');
          setTimeout(() => {
            setIsModalOpen(false);
            fetchPayroll();
          }, 1200);
        } else {
          setModalError(res.data.message || 'Failed to create payroll');
        }
      }
    } catch (err) {
      setModalError(err.response?.data?.message || 'Error generating payroll');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusToggle = async (pay) => {
    const id = pay._id || pay.payrollId;
    const nextStatus = pay.status === 'Paid' ? 'Processing' : 'Paid';
    try {
      await api.put(`/payroll/${id}`, { status: nextStatus });
      fetchPayroll();
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this payroll record?')) {
      try {
        await api.delete(`/payroll/${id}`);
        fetchPayroll();
      } catch (err) {
        console.error('Error deleting payroll:', err);
      }
    }
  };

  const handleViewPayslip = (pay) => {
    setSelectedPayslip(pay);
    setIsPayslipOpen(true);
  };

  const filteredPayroll = payrollData.filter(p => 
    p.employee?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.month?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">Payroll</h1>
          <p className="text-light-muted dark:text-dark-muted text-sm mt-1">Generate and manage employee salaries, bonuses, and disbursements.</p>
        </div>
        
        <button 
          onClick={handleOpenModal}
          className="btn-primary flex items-center gap-2 shadow-sm"
        >
          <DollarSign size={16} /> Generate Payroll
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="card p-4 flex items-center gap-3">
          <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-secondary">
            <Users size={22} />
          </div>
          <div>
            <p className="text-xs text-light-muted dark:text-dark-muted font-medium">Employees in Directory</p>
            <p className="text-xl font-bold text-primary dark:text-white mt-0.5">{employees.length} Members</p>
          </div>
        </div>

        <div className="card p-4 flex items-center gap-3">
          <div className="p-3 rounded-lg bg-green-50 dark:bg-green-900/20 text-success">
            <FileText size={22} />
          </div>
          <div>
            <p className="text-xs text-light-muted dark:text-dark-muted font-medium">Payroll Records ({selectedMonth})</p>
            <p className="text-xl font-bold text-primary dark:text-white mt-0.5">{filteredPayroll.length} Disbursed</p>
          </div>
        </div>

        <div className="card p-4 flex items-center gap-3">
          <div className="p-3 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 text-secondary">
            <DollarSign size={22} />
          </div>
          <div>
            <p className="text-xs text-light-muted dark:text-dark-muted font-medium">Total Monthly Payout</p>
            <p className="text-xl font-bold text-primary dark:text-white mt-0.5">
              ${filteredPayroll.reduce((acc, p) => acc + (parseFloat(String(p.net || p.salary).replace(/[^0-9.]/g, '')) || 0), 0).toLocaleString()}
            </p>
          </div>
        </div>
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
          
          <div className="flex items-center gap-2">
            <label className="text-xs text-light-muted dark:text-dark-muted font-medium">Month:</label>
            <select 
              className="input-field text-sm py-1.5 w-auto"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
            >
              {months.map((m, idx) => (
                <option key={idx} value={m}>{m === 'All' ? 'All Months' : m}</option>
              ))}
            </select>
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
              {filteredPayroll.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-8 text-center text-light-muted dark:text-dark-muted">
                    No payroll records found. Click <strong>Generate Payroll</strong> above to create payroll entries for all employees.
                  </td>
                </tr>
              ) : (
                filteredPayroll.map((pay) => {
                  const id = pay._id || pay.payrollId;
                  return (
                    <tr key={id} className="border-b dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-bg/50 transition-colors">
                      <td className="px-6 py-4 font-medium text-primary dark:text-white">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center font-bold text-xs shrink-0">
                            {pay.employee?.charAt(0) || 'E'}
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-semibold">{pay.employee}</span>
                              {pay.employeeId && (
                                <span className="text-[10px] font-mono bg-gray-100 dark:bg-dark-bg px-1 rounded text-light-muted dark:text-dark-muted">
                                  {pay.employeeId}
                                </span>
                              )}
                            </div>
                            {pay.department && (
                              <p className="text-[11px] text-light-muted dark:text-dark-muted">{pay.department}</p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">{pay.month}</td>
                      <td className="px-6 py-4 text-light-muted dark:text-dark-muted">{pay.salary}</td>
                      <td className="px-6 py-4 text-light-muted dark:text-dark-muted">{pay.bonus || '$0'}</td>
                      <td className="px-6 py-4 font-bold text-primary dark:text-white">{pay.net}</td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleStatusToggle(pay)}
                          title="Click to toggle Paid/Processing status"
                          className={`text-xs px-2.5 py-1 rounded-full font-medium transition-all ${
                            pay.status === 'Paid' 
                              ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 hover:ring-2 hover:ring-green-400' 
                              : pay.status === 'Processing' 
                              ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 hover:ring-2 hover:ring-yellow-400' 
                              : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 hover:ring-2 hover:ring-red-400'
                          }`}
                        >
                          {pay.status}
                        </button>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button 
                            onClick={() => handleViewPayslip(pay)}
                            className="text-light-muted hover:text-secondary p-1 transition-colors" 
                            title="View Payslip"
                          >
                            <Eye size={18} />
                          </button>
                          <button 
                            onClick={() => handleDelete(id)}
                            className="text-light-muted hover:text-danger p-1 transition-colors" 
                            title="Delete"
                          >
                            <X size={18} />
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

      {/* Generate Payroll Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="card max-w-lg w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex justify-between items-center pb-3 border-b border-light-border dark:border-dark-border mb-4">
              <h2 className="text-lg font-bold text-primary dark:text-white flex items-center gap-2">
                <DollarSign size={20} className="text-secondary" />
                Generate Payroll
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-full text-light-muted hover:text-primary dark:hover:text-white hover:bg-gray-100 dark:hover:bg-dark-border"
              >
                <X size={18} />
              </button>
            </div>

            {/* Generation Mode Selector */}
            <div className="flex gap-2 p-1 bg-gray-100 dark:bg-dark-bg rounded-lg mb-4">
              <button
                type="button"
                onClick={() => setModalMode('bulk')}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors flex justify-center items-center gap-1.5 ${
                  modalMode === 'bulk' 
                    ? 'bg-white dark:bg-dark-surface text-secondary shadow-sm' 
                    : 'text-light-muted dark:text-dark-muted hover:text-primary'
                }`}
              >
                <Sparkles size={14} /> Auto-Generate for All Employees ({employees.length})
              </button>
              <button
                type="button"
                onClick={() => setModalMode('single')}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors flex justify-center items-center gap-1.5 ${
                  modalMode === 'single' 
                    ? 'bg-white dark:bg-dark-surface text-secondary shadow-sm' 
                    : 'text-light-muted dark:text-dark-muted hover:text-primary'
                }`}
              >
                <Users size={14} /> Individual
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

            <form onSubmit={handleSubmit} className="space-y-4">
              {modalMode === 'bulk' ? (
                <div className="space-y-4">
                  {/* Analysis Box */}
                  <div className="bg-gray-50 dark:bg-dark-bg p-3.5 rounded-lg border border-light-border dark:border-dark-border">
                    <div className="flex justify-between items-center mb-2 pb-2 border-b border-light-border dark:border-dark-border">
                      <span className="text-xs font-bold text-primary dark:text-white flex items-center gap-1.5">
                        <Users size={15} className="text-secondary" />
                        Analyzed Employees Directory ({employees.length})
                      </span>
                      <span className="text-[11px] font-semibold text-success bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded-full">
                        100% Covered
                      </span>
                    </div>

                    <div className="max-h-36 overflow-y-auto space-y-1.5 custom-scrollbar pr-1 text-xs">
                      {employees.map((emp, i) => (
                        <div key={emp._id || emp.employeeId || i} className="flex justify-between items-center py-1 border-b border-light-border/40 dark:border-dark-border/40 last:border-none">
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono text-[10px] bg-white dark:bg-dark-surface border border-light-border dark:border-dark-border px-1.5 py-0.5 rounded font-semibold text-secondary">
                              {emp.employeeId || `EMP${String(i+1).padStart(3, '0')}`}
                            </span>
                            <span className="font-medium text-primary dark:text-white">{getEmployeeDisplayName(emp)}</span>
                            <span className="text-[10px] text-light-muted">({emp.department})</span>
                          </div>
                          <span className="font-semibold text-primary dark:text-white">
                            ${(emp.salary || 5000).toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-light-border dark:border-dark-border flex justify-between items-center text-xs font-bold text-primary dark:text-white">
                      <span>Total Estimated Base Salary:</span>
                      <span className="text-secondary text-sm">
                        ${employees.reduce((sum, e) => sum + (e.salary || 5000), 0).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="label">Select Payroll Month *</label>
                    <select
                      className="input-field"
                      value={formData.month}
                      onChange={(e) => setFormData({ ...formData, month: e.target.value })}
                    >
                      <option value="July 2026">July 2026</option>
                      <option value="August 2026">August 2026</option>
                      <option value="September 2026">September 2026</option>
                      <option value="June 2026">June 2026</option>
                      <option value="May 2026">May 2026</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label">Disbursement Status</label>
                      <select
                        className="input-field"
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      >
                        <option value="Paid">Paid</option>
                        <option value="Processing">Processing</option>
                      </select>
                    </div>

                    <div>
                      <label className="label">Default Bonus (Per Employee)</label>
                      <input
                        type="text"
                        className="input-field"
                        placeholder="$0"
                        value={formData.bonus}
                        onChange={(e) => setFormData({ ...formData, bonus: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="label">Select Employee *</label>
                    <select
                      className="input-field"
                      value={formData.employee}
                      onChange={handleEmployeeChange}
                      required
                    >
                      {employees.map(emp => {
                        const dispName = getEmployeeDisplayName(emp);
                        return (
                          <option key={emp._id || emp.employeeId} value={dispName}>
                            {dispName} ({emp.employeeId || 'EMP'}) - {emp.department}
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label">Payroll Month *</label>
                      <select
                        className="input-field"
                        value={formData.month}
                        onChange={(e) => setFormData({ ...formData, month: e.target.value })}
                      >
                        <option value="July 2026">July 2026</option>
                        <option value="August 2026">August 2026</option>
                        <option value="September 2026">September 2026</option>
                        <option value="June 2026">June 2026</option>
                      </select>
                    </div>

                    <div>
                      <label className="label">Status</label>
                      <select
                        className="input-field"
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      >
                        <option value="Paid">Paid</option>
                        <option value="Processing">Processing</option>
                        <option value="Failed">Failed</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label">Base Salary *</label>
                      <input
                        type="text"
                        className="input-field"
                        placeholder="$5,000"
                        value={formData.salary}
                        onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                        required
                      />
                    </div>

                    <div>
                      <label className="label">Bonus</label>
                      <input
                        type="text"
                        className="input-field"
                        placeholder="$500"
                        value={formData.bonus}
                        onChange={(e) => setFormData({ ...formData, bonus: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-4 border-t border-light-border dark:border-dark-border">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary flex items-center gap-2"
                >
                  <DollarSign size={16} />
                  {submitting ? 'Generating...' : modalMode === 'bulk' ? 'Generate All' : 'Create Payroll'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Payslip Modal */}
      {isPayslipOpen && selectedPayslip && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="card max-w-md w-full p-6 shadow-2xl relative">
            <div className="flex justify-between items-center pb-3 border-b border-light-border dark:border-dark-border mb-4">
              <h2 className="text-lg font-bold text-primary dark:text-white flex items-center gap-2">
                <FileText size={20} className="text-secondary" />
                Employee Payslip
              </h2>
              <button 
                onClick={() => setIsPayslipOpen(false)}
                className="p-1 rounded-full text-light-muted hover:text-primary dark:hover:text-white hover:bg-gray-100 dark:hover:bg-dark-border"
              >
                <X size={18} />
              </button>
            </div>

            <div className="bg-gray-50 dark:bg-dark-bg p-4 rounded-lg mb-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-light-muted dark:text-dark-muted">Payslip ID:</span>
                <span className="font-mono font-bold text-primary dark:text-white">{selectedPayslip.payrollId || 'PAY-001'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-light-muted dark:text-dark-muted">Employee:</span>
                <span className="font-semibold text-primary dark:text-white">{selectedPayslip.employee}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-light-muted dark:text-dark-muted">Month:</span>
                <span className="font-medium text-primary dark:text-white">{selectedPayslip.month}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-light-muted dark:text-dark-muted">Payment Status:</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 font-semibold">{selectedPayslip.status}</span>
              </div>
            </div>

            <div className="space-y-3 mb-6 border-y border-light-border dark:border-dark-border py-4 text-sm">
              <div className="flex justify-between">
                <span className="text-light-muted dark:text-dark-muted">Basic Monthly Salary:</span>
                <span className="font-medium text-primary dark:text-white">{selectedPayslip.salary}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-light-muted dark:text-dark-muted">Performance Bonus:</span>
                <span className="font-medium text-primary dark:text-white">{selectedPayslip.bonus || '$0'}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-dashed border-light-border dark:border-dark-border text-base font-bold text-primary dark:text-white">
                <span>Net Total Disbursed:</span>
                <span className="text-success">{selectedPayslip.net}</span>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsPayslipOpen(false)}
                className="btn-secondary"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-primary flex items-center gap-2"
              >
                <Download size={16} /> Print Payslip
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PayrollList;
