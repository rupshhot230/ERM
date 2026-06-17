import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, Users, MapPin, Building, Calendar, 
  CalendarOff, Target, Briefcase, CheckSquare, 
  MessageSquare, Phone, PlayCircle, DollarSign, 
  FileText, Settings
} from 'lucide-react';

const Sidebar = ({ isOpen }) => {
  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Employee Mgmt', path: '/employees', icon: Users },
    { name: 'Branch Mgmt', path: '/branches', icon: MapPin },
    { name: 'Department Mgmt', path: '/departments', icon: Building },
    { name: 'Attendance', path: '/attendance', icon: Calendar },
    { name: 'Leave Mgmt', path: '/leaves', icon: CalendarOff },
    { name: 'Lead Mgmt', path: '/leads', icon: Target },
    { name: 'Projects', path: '/projects', icon: Briefcase },
    { name: 'Tasks', path: '/tasks', icon: CheckSquare },
    { name: 'WhatsApp', path: '/whatsapp', icon: MessageSquare },
    { name: 'Call Logs', path: '/calls', icon: Phone },
    { name: 'Recordings', path: '/recordings', icon: PlayCircle },
    { name: 'Payroll', path: '/payroll', icon: DollarSign },
    { name: 'Reports', path: '/reports', icon: FileText },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <aside className={`
      fixed inset-y-0 left-0 z-50 w-64 bg-primary text-white transition-transform duration-300 ease-in-out
      lg:static lg:translate-x-0
      ${isOpen ? 'translate-x-0' : '-translate-x-full'}
    `}>
      <div className="flex items-center justify-center h-16 border-b border-gray-700">
        <h1 className="text-2xl font-bold font-poppins tracking-wider">ERM<span className="text-secondary-light">Pro</span></h1>
      </div>
      
      <div className="overflow-y-auto h-[calc(100vh-4rem)] custom-scrollbar pb-6">
        <nav className="mt-4 px-3 space-y-1">
          {menuItems.map((item, idx) => (
            <NavLink
              key={idx}
              to={item.path}
              className={({ isActive }) => `
                flex items-center px-3 py-2.5 rounded-md transition-colors duration-200 group
                ${isActive 
                  ? 'bg-secondary text-white' 
                  : 'text-gray-300 hover:bg-primary-light hover:text-white'}
              `}
            >
              <item.icon className="h-5 w-5 mr-3 flex-shrink-0" />
              <span className="text-sm font-medium">{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
