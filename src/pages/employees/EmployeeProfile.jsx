import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Edit, Mail, Phone, MapPin, Building, Briefcase } from 'lucide-react';
import api from '../../api/api';

const EmployeeProfile = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('personal');
  const [employee, setEmployee] = useState({
    id: id || 'EMP001',
    name: 'Loading...',
    email: '...',
    mobile: '...',
    department: '...',
    designation: '...',
    branch: '...',
    status: 'Active',
    joinDate: 'Recent',
  });

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await api.get(`/employees/${id}`);
        if (res.data.success && res.data.data) {
          const emp = res.data.data;
          setEmployee({
            id: emp.employeeId || emp._id,
            name: emp.name || `${emp.firstName || ''} ${emp.lastName || ''}`,
            email: emp.email,
            mobile: emp.mobile,
            department: emp.department,
            designation: emp.designation || 'Staff',
            branch: emp.branch,
            status: emp.status || 'Active',
            joinDate: emp.createdAt ? new Date(emp.createdAt).toLocaleDateString() : 'Recent'
          });
        }
      } catch (err) {
        console.error('Error fetching employee profile:', err);
      }
    };
    if (id) fetchEmployee();
  }, [id]);

  const tabs = [
    { id: 'personal', label: 'Personal Details' },
    { id: 'attendance', label: 'Attendance History' },
    { id: 'leave', label: 'Leave History' },
    { id: 'task', label: 'Task History' },
    { id: 'payroll', label: 'Payroll History' },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Link to="/employees" className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-border transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">Employee Profile</h1>
        </div>
        <button className="btn-primary flex items-center gap-2 text-sm py-1.5">
          <Edit size={16} /> Edit Profile
        </button>
      </div>

      <div className="card overflow-hidden mb-6">
        {/* Header Cover & Avatar */}
        <div className="h-32 bg-gradient-to-r from-primary to-secondary"></div>
        <div className="px-6 relative flex flex-col sm:flex-row gap-6 pb-6">
          <div className="-mt-12">
            <div className="h-24 w-24 rounded-full border-4 border-white dark:border-dark-surface bg-gray-200 flex items-center justify-center text-3xl font-bold text-gray-500 overflow-hidden shadow-sm">
              <img src={`https://ui-avatars.com/api/?name=${employee.name.replace(' ', '+')}&size=128&background=random`} alt="Profile" />
            </div>
          </div>
          
          <div className="pt-2 sm:pt-4 flex-1">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
              <div>
                <h2 className="text-xl font-bold text-primary dark:text-white">{employee.name}</h2>
                <p className="text-sm text-secondary font-medium">{employee.designation}</p>
              </div>
              <span className="mt-2 sm:mt-0 bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full dark:bg-green-900/30 dark:text-green-400 font-medium">
                {employee.status}
              </span>
            </div>
            
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-light-muted dark:text-dark-muted">
              <div className="flex items-center gap-1.5"><Mail size={16} /> {employee.email}</div>
              <div className="flex items-center gap-1.5"><Phone size={16} /> {employee.mobile}</div>
              <div className="flex items-center gap-1.5"><Building size={16} /> {employee.department}</div>
              <div className="flex items-center gap-1.5"><MapPin size={16} /> {employee.branch}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-light-border dark:border-dark-border mb-6 flex overflow-x-auto custom-scrollbar">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-3 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
              activeTab === tab.id 
                ? 'border-secondary text-secondary' 
                : 'border-transparent text-light-muted dark:text-dark-muted hover:text-primary dark:hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="card p-6 min-h-[300px]">
        {activeTab === 'personal' && (
          <div>
            <h3 className="text-lg font-semibold mb-4 text-primary dark:text-white">Basic Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-xs text-light-muted dark:text-dark-muted mb-1">Employee ID</p>
                <p className="font-medium">{employee.id}</p>
              </div>
              <div>
                <p className="text-xs text-light-muted dark:text-dark-muted mb-1">Date of Joining</p>
                <p className="font-medium">{employee.joinDate}</p>
              </div>
              <div className="md:col-span-2 border-t border-light-border dark:border-dark-border pt-4 mt-2">
                <p className="text-light-muted dark:text-dark-muted text-center italic text-sm">
                  Full personal details structure is implemented here...
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab !== 'personal' && (
          <div className="flex items-center justify-center h-full min-h-[200px]">
            <div className="text-center text-light-muted dark:text-dark-muted">
              <Briefcase size={40} className="mx-auto mb-3 opacity-20" />
              <p>The {tabs.find(t => t.id === activeTab)?.label} module will be integrated here.</p>
              <p className="text-xs mt-1">Check back in subsequent phases.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployeeProfile;
