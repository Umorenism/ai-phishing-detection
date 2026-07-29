import React, { useState } from 'react';
import { Sliders, RefreshCw, Save } from 'lucide-react';

export default function SettingsAdmin() {
  const [threshold, setThreshold] = useState(0.85);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1">
          <Sliders className="w-4 h-4" /> SECTION 3.4.1 LAYER 5: ADMINISTRATOR PORTAL
        </div>
        <h1 className="text-2xl font-bold text-white">Model Settings & Retraining</h1>
        <p className="text-xs text-slate-400 mt-1">
          Adjust Random Forest classification threshold parameters and trigger automated dataset re-training.
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 max-w-2xl">
        <div className="space-y-3">
          <label className="text-xs font-semibold text-slate-200 block">
            Classification Threshold Sensitivity: <span className="text-cyan-400 font-mono">{threshold}</span>
          </label>
          <input
            type="range"
            min="0.50"
            max="0.99"
            step="0.01"
            value={threshold}
            onChange={(e) => setThreshold(parseFloat(e.target.value))}
            className="w-full accent-cyan-500 bg-slate-950 rounded-lg cursor-pointer"
          />
          <p className="text-[11px] text-slate-500">
            Higher thresholds reduce False Positives for standard domains but increase strictness on subtle phishing indicators.
          </p>
        </div>

        <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
          <button
            onClick={handleSave}
            className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs rounded-xl transition flex items-center gap-2"
          >
            <Save className="w-4 h-4" /> {saved ? 'Threshold Saved!' : 'Save Config'}
          </button>

          <button
            onClick={() => alert('Dataset re-training pipeline initiated for Random Forest model.')}
            className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium text-xs rounded-xl transition flex items-center gap-2 border border-slate-700"
          >
            <RefreshCw className="w-4 h-4 text-cyan-400" /> Trigger Model Retrain
          </button>
        </div>
      </div>
    </div>
  );
}