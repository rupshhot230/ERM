import React, { useState } from 'react';
import { Users, UserCheck, UserMinus, CalendarOff, Search, Download } from 'lucide-react';

const AttendanceDashboard = () => {
  // Dummy Data
  const stats = [
    { title: 'Total Employees', value: '156', icon: <Users size={24} className="text-primary" />, bg: 'bg-blue-100 dark:bg-blue-900/30' },
    { title: 'Present Today', value: '142', icon: <UserCheck size={24} className="text-success" />, bg: 'bg-green-100 dark:bg-green-900/30' },
    { title: 'Absent Today', value: '8', icon: <UserMinus size={24} className="text-danger" />, bg: 'bg-red-100 dark:bg-red-900/30' },
    { title: 'On Leave', value: '6', icon: <CalendarOff size={24} className="text-warning" />, bg: 'bg-yellow-100 dark:bg-yellow-900/30' }
  ];

  const attendanceData = [
    { id: 1, name: 'John Doe', department: 'Engineering', checkIn: '08:55 AM', checkOut: '06:10 PM', hours: '9h 15m', status: 'Present' },
    { id: 2, name: 'Jane Smith', department: 'Sales', checkIn: '09:05 AM', checkOut: '05:45 PM', hours: '8h 40m', status: 'Present' },
    { id: 3, name: 'Michael Johnson', department: 'HR', checkIn: '-', checkOut: '-', hours: '-', status: 'On Leave' },
    { id: 4, name: 'Emily Davis', department: 'Marketing', checkIn: '09:30 AM', checkOut: '-', hours: '-', status: 'Late' },
    { id: 5, name: 'David Wilson', department: 'Engineering', checkIn: '-', checkOut: '-', hours: '-', status: 'Absent' },
  ];

  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">Attendance Dashboard</h1>
          <p className="text-light-muted dark:text-dark-muted text-sm mt-1">Today's attendance overview and logs.</p>
        </div>
        
        <div className="flex gap-2">
          <input type="date" className="input-field py-1.5 text-sm w-auto" defaultValue={new Date().toISOString().split('T')[0]} />
          <button className="btn-secondary flex items-center gap-2">
            <Download size={16} /> Export
          </button>
        </div>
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

      <div className="card overflow-hidden">
        <div className="p-4 border-b border-light-border dark:border-dark-border flex justify-between items-center">
          <h2 className="text-lg font-semibold text-primary dark:text-white">Daily Log</h2>
          <div className="relative w-64">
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
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-light-muted dark:text-dark-muted uppercase bg-gray-50 dark:bg-dark-bg border-b dark:border-dark-border">
              <tr>
                <th className="px-6 py-4 font-medium">Employee Name</th>
                <th className="px-6 py-4 font-medium">Check In</th>
                <th className="px-6 py-4 font-medium">Check Out</th>
                <th className="px-6 py-4 font-medium">Working Hours</th>
                <th className="px-6 py-4 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody>
              {attendanceData
                .filter(record => record.name.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((record) => (
                <tr key={record.id} className="border-b dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-bg/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-primary dark:text-white">{record.name}</div>
                    <div className="text-xs text-light-muted dark:text-dark-muted">{record.department}</div>
                  </td>
                  <td className="px-6 py-4">{record.checkIn}</td>
                  <td className="px-6 py-4">{record.checkOut}</td>
                  <td className="px-6 py-4">{record.hours}</td>
                  <td className="px-6 py-4 text-right">
                    <span className={`text-xs px-2.5 py-1 rounded-full ${
                      record.status === 'Present' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                      record.status === 'Late' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                      record.status === 'On Leave' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' :
                      'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                    }`}>
                      {record.status}
                    </span>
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

export default AttendanceDashboard;
