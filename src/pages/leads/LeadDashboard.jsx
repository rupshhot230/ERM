import React from 'react';
import { Target, Users, ThumbsUp, ThumbsDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const LeadDashboard = () => {
  const stats = [
    { title: 'Total Leads', value: '1,245', icon: <Target size={24} className="text-primary" />, bg: 'bg-blue-100 dark:bg-blue-900/30' },
    { title: 'New Leads', value: '342', icon: <Users size={24} className="text-secondary" />, bg: 'bg-indigo-100 dark:bg-indigo-900/30' },
    { title: 'Won Leads', value: '156', icon: <ThumbsUp size={24} className="text-success" />, bg: 'bg-green-100 dark:bg-green-900/30' },
    { title: 'Lost Leads', value: '45', icon: <ThumbsDown size={24} className="text-danger" />, bg: 'bg-red-100 dark:bg-red-900/30' }
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">Lead Dashboard</h1>
          <p className="text-light-muted dark:text-dark-muted text-sm mt-1">Overview of your lead pipeline.</p>
        </div>
        <Link to="/leads/list" className="btn-primary">View All Leads</Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="card p-5 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className={`p-3 rounded-full ${stat.bg}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-sm font-medium text-light-muted dark:text-dark-muted">{stat.title}</p>
              <p className="text-2xl font-bold text-primary dark:text-white mt-1">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="card p-6 min-h-[300px] flex items-center justify-center border-dashed">
        <p className="text-light-muted dark:text-dark-muted text-center">
          Detailed Lead Funnel Charts and Analytics will appear here. <br />
          <span className="text-xs">Recharts integration planned for future iteration.</span>
        </p>
      </div>
    </div>
  );
};

export default LeadDashboard;
