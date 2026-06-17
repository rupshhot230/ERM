import React, { useState } from 'react';
import { Search, Filter, Eye, Edit, Repeat, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const LeadList = () => {
  const [leads] = useState([
    { id: 'LD001', name: 'Acme Corp', contact: 'John Smith', mobile: '+1 555-0100', source: 'Website', assignedTo: 'Jane Doe', status: 'New' },
    { id: 'LD002', name: 'Globex Inc', contact: 'Mary Johnson', mobile: '+1 555-0101', source: 'Referral', assignedTo: 'Mike Ross', status: 'Contacted' },
    { id: 'LD003', name: 'Stark Ind', contact: 'Tony Stark', mobile: '+1 555-0102', source: 'LinkedIn', assignedTo: 'Jane Doe', status: 'Qualified' },
    { id: 'LD004', name: 'Wayne Ent', contact: 'Bruce Wayne', mobile: '+1 555-0103', source: 'Cold Call', assignedTo: 'Sarah Connor', status: 'Won' },
    { id: 'LD005', name: 'Cyberdyne', contact: 'Miles Dyson', mobile: '+1 555-0104', source: 'Website', assignedTo: 'John Connor', status: 'Lost' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  const getStatusColor = (status) => {
    switch(status) {
      case 'New': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Contacted': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      case 'Qualified': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'Won': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'Lost': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">Leads</h1>
          <p className="text-light-muted dark:text-dark-muted text-sm mt-1">Manage and track your leads.</p>
        </div>
        
        <Link to="/leads/add" className="btn-primary flex items-center gap-2">
          <Plus size={16} /> Add Lead
        </Link>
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
              placeholder="Search leads..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <button className="btn-secondary flex items-center gap-2 text-sm py-1.5">
            <Filter size={16} /> Filter
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-light-muted dark:text-dark-muted uppercase bg-gray-50 dark:bg-dark-bg border-b dark:border-dark-border">
              <tr>
                <th className="px-6 py-4 font-medium">Company / Name</th>
                <th className="px-6 py-4 font-medium">Contact Details</th>
                <th className="px-6 py-4 font-medium">Source</th>
                <th className="px-6 py-4 font-medium">Assigned To</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {leads.filter(l => l.name.toLowerCase().includes(searchTerm.toLowerCase())).map((lead) => (
                <tr key={lead.id} className="border-b dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-bg/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-primary dark:text-white">{lead.name}</div>
                    <div className="text-xs text-light-muted dark:text-dark-muted">{lead.contact}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-primary dark:text-white">{lead.mobile}</div>
                  </td>
                  <td className="px-6 py-4">{lead.source}</td>
                  <td className="px-6 py-4">{lead.assignedTo}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full ${getStatusColor(lead.status)}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="text-light-muted hover:text-secondary p-1" title="View">
                        <Eye size={18} />
                      </button>
                      <button className="text-light-muted hover:text-blue-500 p-1" title="Edit">
                        <Edit size={18} />
                      </button>
                      <button className="text-light-muted hover:text-success p-1" title="Convert">
                        <Repeat size={18} />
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

export default LeadList;
