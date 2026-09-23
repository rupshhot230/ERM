import React, { useState, useEffect } from 'react';
import { Search, Play, Download, Trash, Pause, Calendar, Clock } from 'lucide-react';
import api from '../../api/api';

const Recordings = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [playingId, setPlayingId] = useState(null);
  const [recordings, setRecordings] = useState([]);

  useEffect(() => {
    const fetchRecordings = async () => {
      try {
        const res = await api.get('/recordings');
        if (res.data.success) {
          setRecordings(res.data.data);
        }
      } catch (err) {
        console.error('Error fetching recordings:', err);
      }
    };
    fetchRecordings();
  }, []);

  const handlePlayToggle = (id) => {
    if (playingId === id) setPlayingId(null);
    else setPlayingId(id);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">Call Recordings</h1>
          <p className="text-light-muted dark:text-dark-muted text-sm mt-1">Listen to and manage call recordings.</p>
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
              placeholder="Search by customer or phone..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-light-muted dark:text-dark-muted uppercase bg-gray-50 dark:bg-dark-bg border-b dark:border-dark-border">
              <tr>
                <th className="px-6 py-4 font-medium">Customer</th>
                <th className="px-6 py-4 font-medium">Phone Number</th>
                <th className="px-6 py-4 font-medium">Employee</th>
                <th className="px-6 py-4 font-medium">Duration & Date</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {recordings.map((rec) => (
                <tr key={rec.id} className={`border-b dark:border-dark-border transition-colors ${playingId === rec.id ? 'bg-blue-50 dark:bg-blue-900/10' : 'hover:bg-gray-50 dark:hover:bg-dark-bg/50'}`}>
                  <td className="px-6 py-4 font-medium text-primary dark:text-white">{rec.customer}</td>
                  <td className="px-6 py-4">{rec.phone}</td>
                  <td className="px-6 py-4">{rec.employee}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 text-xs"><Clock size={14}/> {rec.duration}</span>
                      <span className="flex items-center gap-1 text-xs text-light-muted dark:text-dark-muted"><Calendar size={14}/> {rec.date}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end items-center gap-2">
                      {playingId === rec.id ? (
                        <div className="flex items-center gap-2 bg-white dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-full pr-3 py-1 shadow-sm">
                           <button 
                            onClick={() => handlePlayToggle(rec.id)}
                            className="bg-secondary text-white p-1.5 rounded-full hover:bg-secondary-dark transition-colors"
                          >
                            <Pause size={14} />
                          </button>
                          <div className="w-24 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                            <div className="bg-secondary h-full w-1/3 animate-pulse"></div>
                          </div>
                          <span className="text-xs text-secondary font-medium mr-1">01:12</span>
                        </div>
                      ) : (
                        <button 
                          onClick={() => handlePlayToggle(rec.id)}
                          className="text-secondary hover:bg-blue-50 dark:hover:bg-blue-900/20 p-2 rounded-full transition-colors" 
                          title="Play"
                        >
                          <Play size={18} className="fill-current" />
                        </button>
                      )}
                      <button className="text-light-muted hover:text-success p-2 rounded-full transition-colors" title="Download">
                        <Download size={18} />
                      </button>
                      <button className="text-light-muted hover:text-danger p-2 rounded-full transition-colors" title="Delete">
                        <Trash size={18} />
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

export default Recordings;
