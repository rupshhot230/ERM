import React, { useState } from 'react';
import { QrCode, MessageSquare, Send, CheckCircle2, Phone, Video, MoreVertical, Search, Paperclip, Smile } from 'lucide-react';

const WhatsApp = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(true); // Toggle to test QR screen
  const [activeChat, setActiveChat] = useState('1');

  const contacts = [
    { id: '1', name: 'John Doe', lastMsg: 'I will send the documents soon.', time: '10:45 AM', unread: 2 },
    { id: '2', name: 'Acme Corp', lastMsg: 'Thanks for the quick response.', time: 'Yesterday', unread: 0 },
    { id: '3', name: 'Jane Smith', lastMsg: 'When is the meeting?', time: 'Yesterday', unread: 0 },
  ];

  if (!isAuthenticated) {
    return (
      <div className="h-[calc(100vh-6rem)] flex items-center justify-center">
        <div className="card p-8 max-w-md w-full text-center">
          <div className="mb-6 flex justify-center">
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-full">
              <MessageSquare size={48} className="text-success" />
            </div>
          </div>
          <h2 className="text-2xl font-bold font-poppins text-primary dark:text-white mb-2">Connect WhatsApp</h2>
          <p className="text-light-muted dark:text-dark-muted text-sm mb-8">
            Scan the QR code below using your WhatsApp mobile app to link your account.
          </p>
          
          <div className="bg-white p-4 rounded-lg inline-block border-2 border-gray-200 shadow-sm mb-6">
            <QrCode size={200} className="text-gray-800" />
          </div>
          
          <div className="flex items-center justify-center gap-2 text-sm text-light-muted dark:text-dark-muted">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-warning opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-warning"></span>
            </span>
            Waiting for connection...
          </div>
          
          <button 
            className="mt-6 btn-primary w-full"
            onClick={() => setIsAuthenticated(true)}
          >
            Simulate Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-8rem)] flex card overflow-hidden border border-light-border dark:border-dark-border">
      {/* Sidebar - Contacts */}
      <div className="w-full sm:w-1/3 md:w-80 border-r border-light-border dark:border-dark-border flex flex-col bg-gray-50/50 dark:bg-dark-bg/50">
        <div className="p-4 border-b border-light-border dark:border-dark-border bg-gray-100 dark:bg-dark-surface flex justify-between items-center">
          <div className="flex items-center gap-2 text-success font-medium">
            <CheckCircle2 size={18} /> Connected
          </div>
          <button className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
            <MoreVertical size={20} />
          </button>
        </div>
        
        <div className="p-3">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={16} className="text-gray-400" />
            </div>
            <input 
              type="text" 
              className="w-full pl-10 pr-3 py-1.5 border border-light-border dark:border-dark-border rounded-full text-sm bg-white dark:bg-dark-surface focus:outline-none focus:border-success focus:ring-1 focus:ring-success"
              placeholder="Search or start new chat" 
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {contacts.map(contact => (
            <div 
              key={contact.id} 
              onClick={() => setActiveChat(contact.id)}
              className={`flex items-center p-3 cursor-pointer transition-colors border-b border-light-border dark:border-dark-border ${
                activeChat === contact.id ? 'bg-gray-200/50 dark:bg-dark-surface' : 'hover:bg-gray-100 dark:hover:bg-dark-surface/50'
              }`}
            >
              <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-green-400 to-green-600 flex items-center justify-center text-white font-bold text-lg mr-3 shrink-0">
                {contact.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-0.5">
                  <h3 className="font-semibold text-primary dark:text-white truncate">{contact.name}</h3>
                  <span className={`text-[10px] ${contact.unread ? 'text-success font-bold' : 'text-gray-500'}`}>{contact.time}</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-xs text-light-muted dark:text-dark-muted truncate">{contact.lastMsg}</p>
                  {contact.unread > 0 && (
                    <span className="bg-success text-white text-[10px] h-4 w-4 flex items-center justify-center rounded-full shrink-0">
                      {contact.unread}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="hidden sm:flex flex-1 flex-col bg-[#efeae2] dark:bg-[#0b141a]">
        {/* Chat Header */}
        <div className="h-16 px-4 bg-gray-100 dark:bg-dark-surface border-b border-light-border dark:border-dark-border flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-green-400 to-green-600 flex items-center justify-center text-white font-bold text-lg">
              {contacts.find(c => c.id === activeChat)?.name.charAt(0)}
            </div>
            <div>
              <h2 className="font-semibold text-primary dark:text-white leading-tight">
                {contacts.find(c => c.id === activeChat)?.name}
              </h2>
              <span className="text-xs text-light-muted dark:text-dark-muted">Online</span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-gray-500 dark:text-gray-400">
            <button className="hover:text-gray-700 dark:hover:text-gray-200"><Video size={20} /></button>
            <button className="hover:text-gray-700 dark:hover:text-gray-200"><Phone size={20} /></button>
            <button className="hover:text-gray-700 dark:hover:text-gray-200"><Search size={20} /></button>
            <button className="hover:text-gray-700 dark:hover:text-gray-200"><MoreVertical size={20} /></button>
          </div>
        </div>

        {/* Messages Space */}
        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar flex flex-col gap-3">
          <div className="self-center bg-[#ffeecd] dark:bg-[#1f2c34] text-[#54656f] dark:text-[#8696a0] text-xs px-3 py-1 rounded-lg my-2 shadow-sm">
            Today
          </div>
          
          <div className="self-start max-w-[75%] bg-white dark:bg-[#202c33] text-primary dark:text-white p-2 px-3 rounded-lg rounded-tl-none shadow-sm text-sm">
            Hello, we are interested in your services. Can we schedule a meeting?
            <span className="text-[10px] text-gray-400 float-right mt-2 ml-4">10:42 AM</span>
          </div>
          
          <div className="self-end max-w-[75%] bg-[#d9fdd3] dark:bg-[#005c4b] text-primary dark:text-white p-2 px-3 rounded-lg rounded-tr-none shadow-sm text-sm">
            Absolutely! I'll send over a calendar link right away.
            <span className="text-[10px] text-green-700 dark:text-green-300 float-right mt-2 ml-4">10:44 AM</span>
          </div>

          <div className="self-start max-w-[75%] bg-white dark:bg-[#202c33] text-primary dark:text-white p-2 px-3 rounded-lg rounded-tl-none shadow-sm text-sm">
            I will send the documents soon.
            <span className="text-[10px] text-gray-400 float-right mt-2 ml-4">10:45 AM</span>
          </div>
        </div>

        {/* Message Input Box */}
        <div className="p-3 bg-gray-100 dark:bg-dark-surface flex items-center gap-2 shrink-0">
          <button className="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"><Smile size={24} /></button>
          <button className="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"><Paperclip size={24} /></button>
          <input 
            type="text" 
            className="flex-1 bg-white dark:bg-[#2a3942] border-none rounded-lg px-4 py-2.5 text-sm focus:outline-none dark:text-white"
            placeholder="Type a message"
          />
          <button className="p-2 bg-success text-white rounded-full hover:bg-green-600 transition-colors ml-1">
            <Send size={18} className="ml-1" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default WhatsApp;
