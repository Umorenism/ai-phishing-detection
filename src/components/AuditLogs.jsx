import React from 'react';
import { Database, Filter, ShieldAlert, ShieldCheck } from 'lucide-react';

export default function AuditLogs() {
  const logs = [
    { id: '65f01a91e4b', url: 'http://paypal-login-security-check.xyz', model: 'Random Forest v1.2', prediction: 'Phishing', prob: 99.76, date: '2026-03-29 10:14:02' },
    { id: '65f01a91e4c', url: 'https://www.example.com', model: 'Random Forest v1.2', prediction: 'Legitimate', prob: 98.42, date: '2026-03-29 09:55:18' },
    { id: '65f01a91e4d', url: 'http://account-update-bankofamerica.net', model: 'Random Forest v1.2', prediction: 'Phishing', prob: 97.10, date: '2026-03-29 08:30:45' },
    { id: '65f01a91e4e', url: 'https://github.com/repository', model: 'Random Forest v1.2', prediction: 'Legitimate', prob: 99.10, date: '2026-03-28 18:22:10' },
    { id: '65f01a91e4f', url: 'http://secure-verify-appleid.com', model: 'Random Forest v1.2', prediction: 'Phishing', prob: 99.85, date: '2026-03-28 14:10:05' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1">
          <Database className="w-4 h-4" /> SECTION 3.5.1: MONGODB PREDICTION_LOGS COLLECTION
        </div>
        <h1 className="text-2xl font-bold text-white">Database Analysis Audit Logs</h1>
        <p className="text-xs text-slate-400 mt-1">
          Filtered prediction history logs persisted in the MongoDB `phishing_detection_db` cluster.
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
            <Filter className="w-3.5 h-3.5 text-cyan-400" /> Filter by MongoDB collection schema
          </div>
          <span className="text-[10px] text-slate-500 font-mono">DB: phishing_detection_db</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/50 text-slate-400 font-mono">
                <th className="p-3.5 font-medium">ObjectID (_id)</th>
                <th className="p-3.5 font-medium">Target URL</th>
                <th className="p-3.5 font-medium">Model Used</th>
                <th className="p-3.5 font-medium">Prediction</th>
                <th className="p-3.5 font-medium">Probability</th>
                <th className="p-3.5 font-medium">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300 font-mono text-[11px]">
              {logs.map((log) => {
                const isPhish = log.prediction === 'Phishing';
                return (
                  <tr key={log.id} className="hover:bg-slate-800/30 transition">
                    <td className="p-3.5 text-slate-500">{log.id}</td>
                    <td className="p-3.5 text-slate-200 font-sans font-medium max-w-xs truncate">
                      {log.url}
                    </td>
                    <td className="p-3.5 text-slate-400">{log.model}</td>
                    <td className="p-3.5">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-sans font-semibold flex items-center gap-1 w-fit ${
                        isPhish 
                          ? 'bg-red-500/10 text-red-400 border border-red-500/30' 
                          : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                      }`}>
                        {isPhish ? <ShieldAlert className="w-3 h-3" /> : <ShieldCheck className="w-3 h-3" />}
                        {log.prediction}
                      </span>
                    </td>
                    <td className="p-3.5 text-slate-200">{log.prob}%</td>
                    <td className="p-3.5 text-slate-500">{log.date}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}