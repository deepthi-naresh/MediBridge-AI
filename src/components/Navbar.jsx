import React, { useState, useEffect } from 'react';
import { 
  HeartPulse, 
  ShieldAlert, 
  User, 
  FileText, 
  Activity, 
  Settings, 
  Sparkles, 
  HelpCircle,
  Menu,
  X,
  ChevronDown,
  AlertTriangle
} from 'lucide-react';
import { getPatients, getActivePatientId, setActivePatientId, getAISettings } from '../services/storageService';

export default function Navbar({ activePage, setActivePage, onOpenSettings }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [patients, setPatients] = useState(getPatients());
  const [activePatientId, setActivePatientIdState] = useState(getActivePatientId());
  const [aiSettings, setAiSettings] = useState(getAISettings());
  const [patientDropdownOpen, setPatientDropdownOpen] = useState(false);

  useEffect(() => {
    const handleUpdate = () => {
      setPatients(getPatients());
      setActivePatientIdState(getActivePatientId());
      setAiSettings(getAISettings());
    };
    window.addEventListener('medibridge_patient_changed', handleUpdate);
    window.addEventListener('medibridge_patient_updated', handleUpdate);
    window.addEventListener('medibridge_ai_settings_updated', handleUpdate);
    window.addEventListener('medibridge_data_reset', handleUpdate);
    return () => {
      window.removeEventListener('medibridge_patient_changed', handleUpdate);
      window.removeEventListener('medibridge_patient_updated', handleUpdate);
      window.removeEventListener('medibridge_ai_settings_updated', handleUpdate);
      window.removeEventListener('medibridge_data_reset', handleUpdate);
    };
  }, []);

  const activePatient = patients.find(p => p.id === activePatientId) || patients[0];

  const navItems = [
    { id: 'landing', label: 'Home', icon: Activity },
    { id: 'dashboard', label: 'Dashboard', icon: User },
    { id: 'profile', label: 'Medical Profile', icon: HeartPulse },
    { id: 'documents', label: 'Document AI', icon: FileText },
    { id: 'emergency', label: 'Emergency Portal', icon: ShieldAlert, highlight: true },
    { id: 'about', label: 'How It Works', icon: HelpCircle },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-[#0a0f1d]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => setActivePage('landing')}
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform duration-300">
              <HeartPulse className="w-6 h-6 text-white animate-pulse" />
              <div className="absolute -inset-1 rounded-xl bg-cyan-400 opacity-20 blur group-hover:opacity-40 transition-opacity"></div>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-white">
                  MEDIBRIDGE <span className="text-cyan-400">AI</span>
                </span>
                <span className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-semibold tracking-wide uppercase rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  PROTOTYPE
                </span>
              </div>
              <p className="hidden md:block text-[11px] text-slate-400 -mt-0.5">
                Critical medical intelligence when every second matters
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              
              if (item.highlight) {
                return (
                  <button
                    key={item.id}
                    onClick={() => setActivePage(item.id)}
                    className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 border ${
                      isActive 
                        ? 'bg-rose-500 text-white border-rose-400 shadow-lg shadow-rose-500/30' 
                        : 'bg-rose-500/10 text-rose-300 border-rose-500/30 hover:bg-rose-500/20 hover:border-rose-500/50'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-rose-400 animate-pulse'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              }

              return (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                    isActive 
                      ? 'bg-slate-800 text-cyan-400 border border-slate-700' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Area: Demo Patient Switcher + AI Mode Badge */}
          <div className="hidden sm:flex items-center space-x-3">
            
            {/* Demo Patient Selector */}
            <div className="relative">
              <button
                onClick={() => setPatientDropdownOpen(!patientDropdownOpen)}
                className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 text-xs font-medium text-slate-200 hover:border-slate-600 transition-colors"
                title="Switch synthetic demo patient"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span className="text-slate-400">Demo Patient:</span>
                <span className="font-semibold text-white">{activePatient?.name}</span>
                <span className="px-1.5 py-0.2 rounded bg-cyan-900/60 text-cyan-300 border border-cyan-700/50 text-[10px]">
                  {activePatient?.bloodGroup}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {patientDropdownOpen && (
                <div 
                  className="absolute right-0 mt-2 w-64 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl p-2 z-50 animate-fade-in"
                  onClick={() => setPatientDropdownOpen(false)}
                >
                  <div className="px-2 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Synthetic Demo Profiles
                  </div>
                  {patients.map(p => (
                    <button
                      key={p.id}
                      onClick={() => {
                        setActivePatientId(p.id);
                        setPatientDropdownOpen(false);
                      }}
                      className={`w-full text-left flex items-center justify-between p-2 rounded-lg text-xs transition-colors ${
                        p.id === activePatientId 
                          ? 'bg-cyan-950 text-cyan-300 border border-cyan-800' 
                          : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <div>
                        <div className="font-semibold text-white">{p.name} ({p.age}y)</div>
                        <div className="text-[10px] text-slate-400">ID: {p.id} • {p.conditions[0]?.name || 'Standard'}</div>
                      </div>
                      <span className="font-mono font-bold text-[11px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-200 border border-slate-700">
                        {p.bloodGroup}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* AI Engine Status Badge */}
            <button
              onClick={onOpenSettings}
              className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 hover:border-cyan-500/40 text-xs font-medium text-slate-300 transition-all hover:bg-slate-800"
              title="Configure AI Engine / API Keys"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden md:inline">Engine:</span>
              <span className="font-semibold text-cyan-300 uppercase text-[11px]">
                {aiSettings.mode === 'gemini' ? 'Gemini 1.5' : (aiSettings.mode === 'openai' ? 'GPT-4o' : 'Demo NLP')}
              </span>
              <Settings className="w-3.5 h-3.5 text-slate-400 ml-1 hover:text-white" />
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={() => setActivePage('emergency')}
              className="px-3 py-1.5 rounded-lg bg-rose-500/20 text-rose-300 border border-rose-500/40 text-xs font-bold flex items-center space-x-1"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
              <span>Triage</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white border border-slate-700"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-slate-900/95 backdrop-blur-xl px-4 pt-3 pb-5 space-y-3 animate-slide-up">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActivePage(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center space-x-2 p-3 rounded-xl text-xs font-semibold ${
                    isActive 
                      ? 'bg-cyan-600 text-white' 
                      : item.highlight
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile Patient Switcher */}
          <div className="pt-2 border-t border-slate-800">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Select Demo Patient:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {patients.map(p => (
                <button
                  key={p.id}
                  onClick={() => {
                    setActivePatientId(p.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                    p.id === activePatientId 
                      ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50' 
                      : 'bg-slate-800 text-slate-300 border-slate-700'
                  }`}
                >
                  {p.name} ({p.bloodGroup})
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 flex justify-between items-center">
            <button
              onClick={() => {
                onOpenSettings();
                setMobileMenuOpen(false);
              }}
              className="flex items-center space-x-2 text-xs text-cyan-400 font-medium py-1"
            >
              <Settings className="w-4 h-4" />
              <span>AI Engine Settings ({aiSettings.mode.toUpperCase()})</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
