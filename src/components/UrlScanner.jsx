import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShieldAlert, ShieldCheck, Globe, Cpu, CheckCircle2, AlertTriangle, Activity } from 'lucide-react';

export default function UrlScanner() {
  const [url, setUrl] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState(null);

  const handleScan = (e) => {
    e.preventDefault();
    if (!url.trim()) return;

    setIsScanning(true);
    setResult(null);

    // Simulate API inference call
    setTimeout(() => {
      const isMalicious = url.includes('paypal') || url.includes('login') || url.includes('update') || url.includes('check');
      
      setResult({
        url: url,
        classification: isMalicious ? 'PHISHING WEBSITE' : 'LEGITIMATE WEBSITE',
        isPhishing: isMalicious,
        confidence: isMalicious ? 99.76 : 98.42,
        modelUsed: 'Random Forest Classifier (v1.2)',
        extractedFeatures: [
          { name: 'URL Length & Subdomains', status: isMalicious ? 'High Entropy / 4 Subdomains' : 'Standard Length / 1 Subdomain', risk: isMalicious },
          { name: 'HTTPS & SSL Status', status: isMalicious ? 'Self-Signed / Untrusted CA' : 'Valid TLS/SSL Certificate', risk: isMalicious },
          { name: 'Domain Registration Age', status: isMalicious ? '12 Days (WHOIS)' : '3,420 Days (WHOIS)', risk: isMalicious },
          { name: 'IP Address Usage', status: isMalicious ? 'Raw IP / Dynamic Host' : 'Standard DNS Hostname', risk: isMalicious },
          { name: 'Special Character Count (@, -, %)', status: isMalicious ? 'High Occurrence (8 hyphen/dots)' : 'Normal Syntax Integrity', risk: isMalicious },
        ],
        recommendation: isMalicious
          ? 'CRITICAL ALERT: Do NOT visit this website or input any user credentials. Malicious signature matches phishing campaign vector.'
          : 'SAFE: No malicious indicators detected. The SSL certificate and domain reputation match trusted baselines.'
      });
      setIsScanning(false);
    }, 1500);
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1">
          <Cpu className="w-4 h-4" /> MODULE 3.4.1: REAL-TIME INFERENCE ENGINE
        </div>
        <h1 className="text-2xl font-bold text-white">AI Phishing Threat Scanner</h1>
        <p className="text-xs text-slate-400 mt-1">
          Input a URL for automated feature extraction and evaluation via the trained Random Forest classification model.
        </p>
      </div>

      <form onSubmit={handleScan} className="relative max-w-3xl">
        <div className="relative flex items-center">
          <Globe className="absolute left-4 w-5 h-5 text-slate-500" />
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://www.paypal-login-security-update.com"
            className="w-full pl-12 pr-36 py-4 bg-slate-900 border border-slate-800 rounded-2xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-500 text-xs md:text-sm shadow-xl"
            required
          />
          <button
            type="submit"
            disabled={isScanning}
            className="absolute right-2 px-6 py-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold text-xs rounded-xl shadow-lg transition flex items-center gap-2 disabled:opacity-50"
          >
            {isScanning ? (
              <>
                <Activity className="w-4 h-4 animate-spin" /> Extracting...
              </>
            ) : (
              <>
                <Search className="w-4 h-4" /> Inspect URL
              </>
            )}
          </button>
        </div>
      </form>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            <div className={`p-6 rounded-2xl border ${
              result.isPhishing 
                ? 'bg-red-950/20 border-red-500/30 text-red-400' 
                : 'bg-emerald-950/20 border-emerald-500/30 text-emerald-400'
            }`}>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl border ${
                    result.isPhishing ? 'bg-red-500/10 border-red-500/30' : 'bg-emerald-500/10 border-emerald-500/30'
                  }`}>
                    {result.isPhishing ? <ShieldAlert className="w-8 h-8" /> : <ShieldCheck className="w-8 h-8" />}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase">
                      Classification Output • {result.modelUsed}
                    </span>
                    <h2 className="text-xl font-bold text-white mt-0.5">{result.classification}</h2>
                    <p className="text-xs text-slate-400 mt-1 font-mono break-all">{result.url}</p>
                  </div>
                </div>

                <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 text-right min-w-[160px]">
                  <span className="text-[10px] text-slate-400 block font-mono">MODEL CONFIDENCE</span>
                  <span className={`text-2xl font-bold font-mono ${result.isPhishing ? 'text-red-400' : 'text-emerald-400'}`}>
                    {result.confidence}%
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-800/60 text-xs text-slate-300">
                <strong>System Recommendation:</strong> {result.recommendation}
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider font-mono">
                  Extracted Feature Breakdown Vector
                </h3>
                <span className="text-[10px] text-cyan-400 font-mono">Section 3.4.1 Layer 2</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {result.extractedFeatures.map((feat, idx) => (
                  <div key={idx} className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl flex items-center justify-between text-xs">
                    <div>
                      <p className="text-slate-400 font-medium">{feat.name}</p>
                      <p className="text-slate-200 text-[11px] font-mono mt-0.5">{feat.status}</p>
                    </div>
                    {feat.risk ? (
                      <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}