import React from 'react';
import { Phone, PhoneCall, PhoneMissed, PhoneOutgoing } from 'lucide-react';
import { Link } from 'react-router-dom';

const CallDashboard = () => {
  const stats = [
    { title: 'Total Calls', value: '8,432', icon: <Phone size={24} className="text-primary" />, bg: 'bg-blue-100 dark:bg-blue-900/30' },
    { title: 'Incoming', value: '4,105', icon: <PhoneCall size={24} className="text-success" />, bg: 'bg-green-100 dark:bg-green-900/30' },
    { title: 'Outgoing', value: '3,890', icon: <PhoneOutgoing size={24} className="text-secondary" />, bg: 'bg-indigo-100 dark:bg-indigo-900/30' },
    { title: 'Missed Calls', value: '437', icon: <PhoneMissed size={24} className="text-danger" />, bg: 'bg-red-100 dark:bg-red-900/30' }
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">Call Dashboard</h1>
          <p className="text-light-muted dark:text-dark-muted text-sm mt-1">Overview of all communication activity.</p>
        </div>
        <Link to="/calls/recordings" className="btn-primary flex items-center gap-2">
          View Recordings
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="card p-5 flex items-center gap-4">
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6 min-h-[300px] flex flex-col items-center justify-center border-dashed">
          <PhoneOutgoing size={48} className="text-light-muted dark:text-dark-muted mb-4 opacity-50" />
          <h3 className="text-lg font-semibold text-primary dark:text-white">Call Volume Trend</h3>
          <p className="text-light-muted dark:text-dark-muted text-center text-sm mt-2">
            Detailed volume charts will be implemented here using Recharts.
          </p>
        </div>
        <div className="card p-6 min-h-[300px] flex flex-col items-center justify-center border-dashed">
          <PhoneCall size={48} className="text-light-muted dark:text-dark-muted mb-4 opacity-50" />
          <h3 className="text-lg font-semibold text-primary dark:text-white">Average Call Duration</h3>
          <p className="text-light-muted dark:text-dark-muted text-center text-sm mt-2">
            Detailed duration charts will be implemented here using Recharts.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CallDashboard;
