import React, { useState } from 'react';
import { Shield, LayoutDashboard, Search, Database, Sliders, LogIn, LogOut, UserCheck } from 'lucide-react';
import UrlScanner from './components/UrlScanner';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import AuditLogs from './components/AuditLogs';
import SettingsAdmin from './components/SettingsAdmin';
import AdminLogin from './components/AdminLogin';

export default function App() {
  const [activeTab, setActiveTab] = useState('scanner');
  const [user, setUser] = useState(null); 
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const navItems = [
    { id: 'scanner', label: 'URL Scanner', icon: Search, adminOnly: false },
    { id: 'analytics', label: 'Analytics Dashboard', icon: LayoutDashboard, adminOnly: false },
    { id: 'logs', label: 'Prediction Logs', icon: Database, adminOnly: true },
    { id: 'settings', label: 'Model Settings', icon: Sliders, adminOnly: true },
  ];

  const handleTabClick = (item) => {
    if (item.adminOnly && !user) {
      setIsLoginOpen(true);
    } else {
      setActiveTab(item.id);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row">
      <AdminLogin
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={(userData) => {
          setUser(userData);
          setActiveTab('logs');
        }}
      />

      <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-slate-800/80 bg-slate-950 p-6 flex flex-col justify-between shrink-0">
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl shadow-lg shadow-cyan-500/20">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-sm tracking-wide text-white">PHISHGUARD</h2>
              <p className="text-[10px] text-cyan-400 font-mono">RANDOM FOREST AI</p>
            </div>
          </div>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              const isLocked = item.adminOnly && !user;

              return (
                <button
                  key={item.id}
                  onClick={() => handleTabClick(item)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                    isActive
                      ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                      : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </div>
                  {isLocked && <span className="text-[10px] text-slate-600 font-mono">ADMIN</span>}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-slate-900 space-y-3">
          {user ? (
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-emerald-400" />
                <div>
                  <p className="text-slate-200 font-medium">{user.username}</p>
                  <p className="text-[10px] text-slate-500">{user.role} (JWT Active)</p>
                </div>
              </div>
              <button 
                onClick={() => { setUser(null); setActiveTab('scanner'); }} 
                className="text-slate-500 hover:text-red-400 transition"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsLoginOpen(true)}
              className="w-full flex items-center justify-center gap-2 py-2 bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs text-slate-300 font-medium rounded-lg transition"
            >
              <LogIn className="w-3.5 h-3.5 text-cyan-400" /> Admin Portal
            </button>
          )}
          <div className="text-[10px] text-slate-600 text-center">
            Dept. of Cybersecurity Thesis
          </div>
        </div>
      </aside>

      <main className="flex-1 p-6 md:p-10 max-w-6xl mx-auto w-full">
        {activeTab === 'scanner' && <UrlScanner />}
        {activeTab === 'analytics' && <AnalyticsDashboard />}
        {activeTab === 'logs' && <AuditLogs />}
        {activeTab === 'settings' && <SettingsAdmin />}
      </main>
    </div>
  );
}