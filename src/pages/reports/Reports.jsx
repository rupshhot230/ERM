import React from 'react';
import { FileText, Download, Users, Calendar, Target, Phone, DollarSign } from 'lucide-react';

const Reports = () => {
  const reportTypes = [
    { title: 'Employee Report', desc: 'Detailed employee data and demographics.', icon: <Users size={24} className="text-secondary" /> },
    { title: 'Attendance Report', desc: 'Monthly attendance, leaves, and working hours.', icon: <Calendar size={24} className="text-warning" /> },
    { title: 'Lead Report', desc: 'Lead conversion rates and pipeline status.', icon: <Target size={24} className="text-success" /> },
    { title: 'Call Report', desc: 'Call volumes, durations, and missed calls.', icon: <Phone size={24} className="text-indigo-500" /> },
    { title: 'Payroll Report', desc: 'Salary disbursement and financial summaries.', icon: <DollarSign size={24} className="text-danger" /> },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">Reports & Analytics</h1>
        <p className="text-light-muted dark:text-dark-muted text-sm mt-1">Generate and export comprehensive reports.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reportTypes.map((report, idx) => (
          <div key={idx} className="card p-6 flex flex-col h-full">
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-gray-100 dark:bg-dark-bg p-3 rounded-lg">
                {report.icon}
              </div>
              <div>
                <h3 className="font-semibold text-primary dark:text-white">{report.title}</h3>
                <p className="text-xs text-light-muted dark:text-dark-muted mt-1 leading-relaxed">
                  {report.desc}
                </p>
              </div>
            </div>
            
            <div className="mt-auto border-t border-light-border dark:border-dark-border pt-4">
              <p className="text-xs text-light-muted dark:text-dark-muted mb-2 font-medium">Export Format</p>
              <div className="flex gap-2">
                <button className="flex-1 btn-secondary text-xs py-1.5 flex justify-center items-center gap-1.5 hover:border-secondary hover:text-secondary">
                  <Download size={14} /> CSV
                </button>
                <button className="flex-1 btn-secondary text-xs py-1.5 flex justify-center items-center gap-1.5 hover:border-green-500 hover:text-green-500">
                  <Download size={14} /> Excel
                </button>
                <button className="flex-1 btn-secondary text-xs py-1.5 flex justify-center items-center gap-1.5 hover:border-red-500 hover:text-red-500">
                  <Download size={14} /> PDF
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reports;
