import React from 'react';
import { BarChart3, Cpu } from 'lucide-react';

export default function AnalyticsDashboard() {
  const metrics = [
    { label: 'Total URLs Analyzed', value: '1,429', change: '+12% this week', color: 'text-cyan-400' },
    { label: 'Phishing Identified', value: '384', change: '26.8% detection rate', color: 'text-red-400' },
    { label: 'Legitimate Approved', value: '1,045', change: '73.2% clean domains', color: 'text-emerald-400' },
    { label: 'Random Forest Accuracy', value: '98.6%', change: 'F1-Score: 0.982', color: 'text-purple-400' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1">
          <BarChart3 className="w-4 h-4" /> MODULE 3.4.3: HIGH-LEVEL OUTPUT REPORTS
        </div>
        <h1 className="text-2xl font-bold text-white">System Analytics & Model Metrics</h1>
        <p className="text-xs text-slate-400 mt-1">
          Aggregated evaluation statistics, accuracy metrics, and threat origin distribution.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, idx) => (
          <div key={idx} className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-2">
            <span className="text-xs text-slate-400 font-medium">{m.label}</span>
            <div className={`text-2xl font-bold font-mono ${m.color}`}>{m.value}</div>
            <p className="text-[10px] text-slate-500">{m.change}</p>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider font-mono">
            Model Evaluation Metrics (Section 3.4.1 Layer 3)
          </h3>
          <span className="text-[10px] text-emerald-400 font-mono">Selected Model: Random Forest</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-mono">
                <th className="pb-3 font-medium">Algorithm Name</th>
                <th className="pb-3 font-medium">Accuracy</th>
                <th className="pb-3 font-medium">Precision</th>
                <th className="pb-3 font-medium">Recall</th>
                <th className="pb-3 font-medium">F1-Score</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              <tr className="bg-cyan-500/5 text-cyan-300 font-semibold">
                <td className="py-3 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-cyan-400" /> Random Forest (RF)
                </td>
                <td className="py-3 font-mono">98.6%</td>
                <td className="py-3 font-mono">0.984</td>
                <td className="py-3 font-mono">0.981</td>
                <td className="py-3 font-mono">0.982</td>
                <td className="py-3"><span className="px-2 py-0.5 bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 text-[10px] rounded-full">Deployed</span></td>
              </tr>
              <tr>
                <td className="py-3 text-slate-400">Decision Tree (DT)</td>
                <td className="py-3 font-mono">92.1%</td>
                <td className="py-3 font-mono">0.910</td>
                <td className="py-3 font-mono">0.915</td>
                <td className="py-3 font-mono">0.912</td>
                <td className="py-3 text-slate-600 text-[10px]">Evaluated</td>
              </tr>
              <tr>
                <td className="py-3 text-slate-400">Support Vector Machine (SVM)</td>
                <td className="py-3 font-mono">94.3%</td>
                <td className="py-3 font-mono">0.938</td>
                <td className="py-3 font-mono">0.929</td>
                <td className="py-3 font-mono">0.933</td>
                <td className="py-3 text-slate-600 text-[10px]">Evaluated</td>
              </tr>
              <tr>
                <td className="py-3 text-slate-400">Artificial Neural Network (ANN)</td>
                <td className="py-3 font-mono">96.8%</td>
                <td className="py-3 font-mono">0.962</td>
                <td className="py-3 font-mono">0.959</td>
                <td className="py-3 font-mono">0.960</td>
                <td className="py-3 text-slate-600 text-[10px]">Evaluated</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}