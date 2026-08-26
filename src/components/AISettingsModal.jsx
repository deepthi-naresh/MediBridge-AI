import React, { useState } from 'react';
import { 
  X, 
  Settings, 
  Sparkles, 
  Key, 
  RefreshCw, 
  Check, 
  AlertCircle, 
  ShieldCheck, 
  Lock, 
  ExternalLink 
} from 'lucide-react';
import { getAISettings, saveAISettings, resetDemoData } from '../services/storageService';

export default function AISettingsModal({ isOpen, onClose }) {
  const [settings, setSettings] = useState(getAISettings());
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState(null);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    saveAISettings(settings);
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      onClose();
    }, 1200);
  };

  const handleTestApiKey = async () => {
    setIsTesting(true);
    setTestResult(null);

    if (settings.mode === 'demo') {
      setTimeout(() => {
        setTestResult({
          success: true,
          message: 'Demo NLP Engine is active and operating 100% offline with zero dependencies.'
        });
        setIsTesting(false);
      }, 500);
      return;
    }

    if (settings.mode === 'gemini') {
      if (!settings.geminiApiKey?.trim()) {
        setTestResult({ success: false, message: 'Please enter a valid Google Gemini API key.' });
        setIsTesting(false);
        return;
      }

      try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${settings.geminiApiKey.trim()}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: 'Hello, respond with {"status": "ok"} in JSON.' }] }],
            generationConfig: { responseMimeType: 'application/json' }
          })
        });

        if (res.ok) {
          setTestResult({ success: true, message: 'Gemini 1.5 Flash connected successfully!' });
        } else {
          const err = await res.json();
          setTestResult({ success: false, message: `Gemini Error: ${err.error?.message || res.statusText}` });
        }
      } catch (e) {
        setTestResult({ success: false, message: `Network Error: ${e.message}` });
      } finally {
        setIsTesting(false);
      }
    } else if (settings.mode === 'openai') {
      if (!settings.openaiApiKey?.trim()) {
        setTestResult({ success: false, message: 'Please enter an OpenAI API key.' });
        setIsTesting(false);
        return;
      }

      try {
        const res = await fetch(`${settings.openaiBaseUrl || 'https://api.openai.com/v1'}/chat/completions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${settings.openaiApiKey.trim()}`
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [{ role: 'user', content: 'Ping' }],
            max_tokens: 5
          })
        });

        if (res.ok) {
          setTestResult({ success: true, message: 'OpenAI API connected successfully!' });
        } else {
          setTestResult({ success: false, message: `OpenAI Error: HTTP ${res.status}` });
        }
      } catch (e) {
        setTestResult({ success: false, message: `Network Error: ${e.message}` });
      } finally {
        setIsTesting(false);
      }
    }
  };

  const handleResetData = () => {
    if (window.confirm('Reset all demo patients and documents back to original state?')) {
      resetDemoData();
      setResetSuccess(true);
      setTimeout(() => setResetSuccess(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-xl rounded-3xl bg-slate-900 border border-slate-700 shadow-2xl p-6 sm:p-8 overflow-y-auto max-h-[90vh] space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display font-bold text-white text-lg sm:text-xl">
              AI Engine & System Settings
            </h3>
            <p className="text-xs text-slate-400">
              Configure intelligence provider and reset demonstration data.
            </p>
          </div>
        </div>

        {/* Mode Selector */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
            AI Intelligence Mode
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            
            {/* Demo Mode */}
            <button
              type="button"
              onClick={() => setSettings({ ...settings, mode: 'demo' })}
              className={`p-3.5 rounded-xl border text-left transition-all ${
                settings.mode === 'demo'
                  ? 'bg-cyan-950/60 border-cyan-400 ring-1 ring-cyan-500/30 text-white'
                  : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:border-slate-600'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-xs">Demo Mode</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              </div>
              <p className="text-[11px] text-slate-400 leading-tight">
                Deterministic NLP. Zero API key needed. 100% offline.
              </p>
            </button>

            {/* Gemini Mode */}
            <button
              type="button"
              onClick={() => setSettings({ ...settings, mode: 'gemini' })}
              className={`p-3.5 rounded-xl border text-left transition-all ${
                settings.mode === 'gemini'
                  ? 'bg-cyan-950/60 border-cyan-400 ring-1 ring-cyan-500/30 text-white'
                  : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:border-slate-600'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-xs">Gemini AI</span>
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              </div>
              <p className="text-[11px] text-slate-400 leading-tight">
                Google Gemini 1.5 Flash live LLM summarization.
              </p>
            </button>

            {/* OpenAI Mode */}
            <button
              type="button"
              onClick={() => setSettings({ ...settings, mode: 'openai' })}
              className={`p-3.5 rounded-xl border text-left transition-all ${
                settings.mode === 'openai'
                  ? 'bg-cyan-950/60 border-cyan-400 ring-1 ring-cyan-500/30 text-white'
                  : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:border-slate-600'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-xs">OpenAI</span>
                <Key className="w-3.5 h-3.5 text-cyan-400" />
              </div>
              <p className="text-[11px] text-slate-400 leading-tight">
                GPT-4o mini or OpenAI compatible endpoint.
              </p>
            </button>

          </div>
        </div>

        {/* API Key Inputs (Conditional) */}
        {settings.mode === 'gemini' && (
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 animate-fade-in">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-300 flex items-center space-x-1.5">
                <Key className="w-3.5 h-3.5 text-cyan-400" />
                <span>Google Gemini API Key</span>
              </label>
              <a
                href="https://aistudio.google.com/app/apikey"
                target="_blank"
                rel="noreferrer"
                className="text-[11px] text-cyan-400 hover:underline flex items-center space-x-1"
              >
                <span>Get Free Key</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <input
              type="password"
              placeholder="AIzaSy..."
              value={settings.geminiApiKey || ''}
              onChange={(e) => setSettings({ ...settings, geminiApiKey: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
            />
            <p className="text-[11px] text-slate-400">
              Keys are stored strictly in your local browser sandbox and never transmitted to any third-party server.
            </p>
          </div>
        )}

        {settings.mode === 'openai' && (
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 animate-fade-in">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">OpenAI API Key</label>
              <input
                type="password"
                placeholder="sk-proj-..."
                value={settings.openaiApiKey || ''}
                onChange={(e) => setSettings({ ...settings, openaiApiKey: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">API Base URL (Optional)</label>
              <input
                type="text"
                placeholder="https://api.openai.com/v1"
                value={settings.openaiBaseUrl || ''}
                onChange={(e) => setSettings({ ...settings, openaiBaseUrl: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>
        )}

        {/* Test Result Message */}
        {testResult && (
          <div className={`p-3 rounded-xl border text-xs flex items-start space-x-2 ${
            testResult.success 
              ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200' 
              : 'bg-rose-950/40 border-rose-500/40 text-rose-200'
          }`}>
            {testResult.success ? <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" /> : <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />}
            <span>{testResult.message}</span>
          </div>
        )}

        {/* Demo Data Reset Box */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-300">Reset Demo Data</div>
            <div className="text-[11px] text-slate-400">Restore default synthetic patients and medical documents.</div>
          </div>
          <button
            type="button"
            onClick={handleResetData}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium border border-slate-700 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${resetSuccess ? 'animate-spin text-emerald-400' : ''}`} />
            <span>{resetSuccess ? 'Reset Done' : 'Reset Defaults'}</span>
          </button>
        </div>

        {/* Modal Actions */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleTestApiKey}
            disabled={isTesting}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors disabled:opacity-50"
          >
            {isTesting ? 'Testing Connection...' : 'Test Connection'}
          </button>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-slate-400 hover:text-white text-xs font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="flex items-center space-x-1.5 px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-lg shadow-cyan-600/20 transition-all"
            >
              {saveSuccess ? <Check className="w-4 h-4 text-white" /> : null}
              <span>{saveSuccess ? 'Settings Saved' : 'Save Settings'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
