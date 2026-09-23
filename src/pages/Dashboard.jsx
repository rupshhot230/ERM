import React, { useEffect, useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { Users, Building, Target, Phone, Briefcase, DollarSign } from 'lucide-react';
import api from '../api/api';

const Dashboard = () => {
  const [statsData, setStatsData] = useState({
    stats: {
      totalEmployees: '156',
      totalBranches: '12',
      activeProjects: '45',
      totalLeads: '1,245',
      totalCalls: '8,432',
      revenue: '$245K'
    },
    charts: {
      employeeGrowth: [
        { name: 'Jan', employees: 120 }, { name: 'Feb', employees: 132 },
        { name: 'Mar', employees: 145 }, { name: 'Apr', employees: 148 },
        { name: 'May', employees: 156 }
      ],
      leadConversion: [
        { name: 'New', value: 400 }, { name: 'Contacted', value: 300 },
        { name: 'Qualified', value: 200 }, { name: 'Won', value: 100 }
      ]
    },
    recentEmployees: [],
    recentLeads: []
  });

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get('/dashboard/stats');
        if (res.data.success) {
          setStatsData(res.data.data);
        }
      } catch (err) {
        console.error('Error fetching dashboard stats:', err);
      }
    };
    fetchDashboard();
  }, []);

  const { stats, charts, recentEmployees, recentLeads } = statsData;
  const leadConversion = charts?.leadConversion || [
    { name: 'New', value: 400 }, { name: 'Contacted', value: 300 },
    { name: 'Qualified', value: 200 }, { name: 'Won', value: 100 }
  ];
  const COLORS = ['#FA820A', '#F59E0B', '#22C55E', '#1C1C1C'];

  const salesPerformance = [
    { name: 'Week 1', sales: 4000 }, { name: 'Week 2', sales: 3000 },
    { name: 'Week 3', sales: 5000 }, { name: 'Week 4', sales: 7000 }
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">Super Admin Dashboard</h1>
        <p className="text-light-muted dark:text-dark-muted">Overview of your entire ERM system metrics.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
        <StatCard title="Total Employees" value={stats?.totalEmployees || 0} icon={<Users size={20} />} trend="+12%" />
        <StatCard title="Total Branches" value={stats?.totalBranches || 0} icon={<Building size={20} />} trend="+1%" />
        <StatCard title="Active Projects" value={stats?.activeProjects || 0} icon={<Briefcase size={20} />} trend="+5%" />
        <StatCard title="Total Leads" value={stats?.totalLeads || 0} icon={<Target size={20} />} trend="+18%" />
        <StatCard title="Total Calls" value={stats?.totalCalls || 0} icon={<Phone size={20} />} trend="+24%" />
        <StatCard title="Revenue" value={stats?.revenue || '$245K'} icon={<DollarSign size={20} />} trend="+15%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Employee Growth Chart */}
        <div className="card p-5">
          <h3 className="text-lg font-semibold mb-4 text-primary dark:text-white">Employee Growth</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={charts?.employeeGrowth || []}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EADBBE" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1C1C1C', color: '#fff', border: 'none', borderRadius: '8px' }}
                />
                <Area type="monotone" dataKey="employees" stroke="#FA820A" fill="#FA820A" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Lead Conversion Chart */}
        <div className="card p-5">
          <h3 className="text-lg font-semibold mb-4 text-primary dark:text-white">Lead Pipeline</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={leadConversion}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {leadConversion.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2">
            {leadConversion.map((entry, index) => (
              <div key={index} className="flex items-center text-sm">
                <span className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                <span className="text-light-muted dark:text-dark-muted">{entry.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sales Performance */}
        <div className="card p-5 lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4 text-primary dark:text-white">Sales Performance (This Month)</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesPerformance}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `$${value}`} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '8px' }} />
                <Bar dataKey="sales" fill="#22C55E" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* Recent Activity Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5 overflow-hidden">
          <h3 className="text-lg font-semibold mb-4 text-primary dark:text-white">Recent Employees</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-light-muted dark:text-dark-muted uppercase bg-gray-50 dark:bg-dark-bg border-b dark:border-dark-border">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Department</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {(recentEmployees && recentEmployees.length > 0 ? recentEmployees : [
                  { _id: '1', name: 'John Doe', department: 'Engineering', status: 'Active' },
                  { _id: '2', name: 'Jane Smith', department: 'Sales', status: 'Active' }
                ]).map((emp) => (
                  <tr key={emp._id || emp.name} className="border-b dark:border-dark-border">
                    <td className="px-4 py-3 font-medium">{emp.name || `${emp.firstName || ''} ${emp.lastName || ''}`}</td>
                    <td className="px-4 py-3">{emp.department}</td>
                    <td className="px-4 py-3"><span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full dark:bg-green-900/30 dark:text-green-400">{emp.status || 'Active'}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card p-5 overflow-hidden">
          <h3 className="text-lg font-semibold mb-4 text-primary dark:text-white">Recent Leads</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-light-muted dark:text-dark-muted uppercase bg-gray-50 dark:bg-dark-bg border-b dark:border-dark-border">
                <tr>
                  <th className="px-4 py-3">Lead Name</th>
                  <th className="px-4 py-3">Source</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {(recentLeads && recentLeads.length > 0 ? recentLeads : [
                  { _id: '1', name: 'Acme Corp', source: 'Website', status: 'New' },
                  { _id: '2', name: 'Globex Inc', source: 'Referral', status: 'Contacted' }
                ]).map((lead) => (
                  <tr key={lead._id || lead.name} className="border-b dark:border-dark-border">
                    <td className="px-4 py-3 font-medium">{lead.name}</td>
                    <td className="px-4 py-3">{lead.source}</td>
                    <td className="px-4 py-3"><span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full dark:bg-blue-900/30 dark:text-blue-400">{lead.status || 'New'}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

// Extracted StatCard Component for cleanliness
const StatCard = ({ title, value, icon, trend }) => (
  <div className="card p-4 flex flex-col hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-2">
      <div className="p-2 rounded-lg bg-secondary/10 dark:bg-secondary/20 text-secondary">
        {icon}
      </div>
      <span className="text-xs font-semibold text-success bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-full">
        {trend}
      </span>
    </div>
    <h3 className="text-sm font-medium text-light-muted dark:text-dark-muted mt-2">{title}</h3>
    <h2 className="text-2xl font-bold text-primary dark:text-white mt-1">{value}</h2>
  </div>
);

export default Dashboard;
