import React, { useState, useEffect } from 'react';
import { Settings as SettingsIcon, Bell, Lock, User, Palette } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import api from '../api/api';

const Settings = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [companyName, setCompanyName] = useState('ERM Solutions Inc.');
  const [supportEmail, setSupportEmail] = useState('support@erm.com');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await api.get('/settings');
        if (res.data.success && res.data.data) {
          setCompanyName(res.data.data.companyName || 'ERM Solutions Inc.');
          setSupportEmail(res.data.data.supportEmail || 'support@erm.com');
        }
      } catch (err) {
        console.error('Error fetching settings:', err);
      }
    };
    fetchSettings();
  }, []);

  const handleSave = async () => {
    setMessage('');
    try {
      const res = await api.put('/settings', { companyName, supportEmail, isDarkMode });
      if (res.data.success) {
        setMessage('Settings saved successfully!');
      }
    } catch (err) {
      console.error('Error saving settings:', err);
      setMessage('Failed to save settings.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">Settings</h1>
        <p className="text-light-muted dark:text-dark-muted text-sm mt-1">Manage your system preferences and configurations.</p>
      </div>

      {message && (
        <div className="mb-4 p-3 bg-green-100 dark:bg-green-900/30 text-success rounded-md text-sm">
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Settings Navigation */}
        <div className="card p-2 md:col-span-1 h-fit">
          <nav className="space-y-1">
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md bg-secondary text-white font-medium text-sm transition-colors">
              <SettingsIcon size={18} /> General
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-light-muted dark:text-dark-muted hover:bg-gray-50 dark:hover:bg-dark-surface font-medium text-sm transition-colors">
              <User size={18} /> Account
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-light-muted dark:text-dark-muted hover:bg-gray-50 dark:hover:bg-dark-surface font-medium text-sm transition-colors">
              <Lock size={18} /> Security
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-light-muted dark:text-dark-muted hover:bg-gray-50 dark:hover:bg-dark-surface font-medium text-sm transition-colors">
              <Bell size={18} /> Notifications
            </button>
          </nav>
        </div>

        {/* Settings Content */}
        <div className="md:col-span-2 space-y-6">
          <div className="card p-6">
            <h3 className="text-lg font-semibold border-b border-light-border dark:border-dark-border pb-3 mb-4 flex items-center gap-2">
              <Palette size={20} className="text-secondary" /> Appearance
            </h3>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-primary dark:text-white">Theme Mode</p>
                <p className="text-xs text-light-muted dark:text-dark-muted mt-1">Toggle between Light and Dark mode for the application.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" checked={isDarkMode} onChange={toggleTheme} />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-secondary"></div>
              </label>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-semibold border-b border-light-border dark:border-dark-border pb-3 mb-4 flex items-center gap-2">
              <SettingsIcon size={20} className="text-secondary" /> System Details
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="label">Company Name</label>
                <input 
                  type="text" 
                  className="input-field" 
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)} 
                />
              </div>
              <div>
                <label className="label">Support Email</label>
                <input 
                  type="email" 
                  className="input-field" 
                  value={supportEmail}
                  onChange={(e) => setSupportEmail(e.target.value)} 
                />
              </div>
              <div className="pt-2">
                <button onClick={handleSave} className="btn-primary">Save Changes</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
