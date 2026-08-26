import React, { useState, useEffect } from 'react';
import { 
  User, 
  HeartPulse, 
  Droplet, 
  ShieldAlert, 
  Pill, 
  Activity, 
  Phone, 
  QrCode, 
  FileText, 
  Edit3, 
  CheckCircle2, 
  AlertTriangle, 
  ExternalLink, 
  Copy, 
  Check, 
  Share2,
  Sparkles,
  Plus
} from 'lucide-react';
import { getActivePatient, getDocuments } from '../services/storageService';
import SafetyDisclaimerBanner from '../components/SafetyDisclaimerBanner';

export default function DashboardPage({ setActivePage, onOpenQRModal }) {
  const [patient, setPatient] = useState(getActivePatient());
  const [documents, setDocuments] = useState(getDocuments());
  const [copiedId, setCopiedId] = useState(false);

  useEffect(() => {
    const handleUpdate = () => {
      setPatient(getActivePatient());
      setDocuments(getDocuments());
    };
    window.addEventListener('medibridge_patient_changed', handleUpdate);
    window.addEventListener('medibridge_patient_updated', handleUpdate);
    window.addEventListener('medibridge_documents_updated', handleUpdate);
    window.addEventListener('medibridge_data_reset', handleUpdate);
    return () => {
      window.removeEventListener('medibridge_patient_changed', handleUpdate);
      window.removeEventListener('medibridge_patient_updated', handleUpdate);
      window.removeEventListener('medibridge_documents_updated', handleUpdate);
      window.removeEventListener('medibridge_data_reset', handleUpdate);
    };
  }, []);

  const handleCopyId = () => {
    navigator.clipboard.writeText(patient.id);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  const primaryContact = patient.emergencyContacts?.find(c => c.isPrimary) || patient.emergencyContacts?.[0];

  // Calculate Emergency Readiness Score
  const readinessChecklist = [
    { label: 'Blood Group Recorded', ready: !!patient.bloodGroup },
    { label: 'Severe Allergies Profiled', ready: patient.allergies?.length > 0 },
    { label: 'Active Medications Documented', ready: patient.medications?.length > 0 },
    { label: 'Emergency Contact Verified', ready: patient.emergencyContacts?.length > 0 },
    { label: 'Clinical Documents Uploaded', ready: documents.length > 0 },
  ];
  const completedChecks = readinessChecklist.filter(c => c.ready).length;
  const readinessScore = Math.round((completedChecks / readinessChecklist.length) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      
      {/* Top Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-cyan-950/60 border border-slate-700/80 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          
          <div className="flex items-start space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-cyan-600/30 shrink-0">
              {patient.name.charAt(0)}
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 uppercase">
                  Patient Health Dashboard
                </span>
                {patient.isSynthetic && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    Synthetic Demo Profile
                  </span>
                )}
              </div>

              <h1 className="font-display font-black text-2xl sm:text-3xl text-white">
                {patient.name}
              </h1>

              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
                <span>{patient.age} years old • {patient.gender}</span>
                <span>•</span>
                <span>ID: <strong className="font-mono text-cyan-400">{patient.id}</strong></span>
                <span>•</span>
                <span>Last Updated: {patient.lastUpdated || '2026-08-20'}</span>
              </div>
            </div>
          </div>

          {/* Quick Action Buttons on Top Card */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => onOpenQRModal(patient)}
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-lg shadow-cyan-600/20 transition-all"
            >
              <QrCode className="w-4 h-4" />
              <span>Digital QR Pass</span>
            </button>

            <button
              onClick={() => setActivePage('emergency')}
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 text-xs font-bold transition-all"
            >
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              <span>Simulate Triage View</span>
            </button>

            <button
              onClick={() => setActivePage('profile')}
              className="flex items-center space-x-2 px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors"
            >
              <Edit3 className="w-4 h-4 text-slate-400" />
              <span>Edit Profile</span>
            </button>
          </div>

        </div>
      </div>

      {/* Safety Notice Strip */}
      <SafetyDisclaimerBanner compact={true} />

      {/* Grid: Overview Cards & Emergency Readiness */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left 3 Columns: Core Patient Metric Cards */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          {/* Blood Group Card */}
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-slate-400 text-xs">
              <span className="font-semibold uppercase tracking-wider">Blood Group</span>
              <Droplet className="w-4 h-4 text-rose-400" />
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="font-mono font-black text-3xl sm:text-4xl text-rose-400">
                {patient.bloodGroup}
              </span>
              <span className="text-[11px] text-slate-400">Rh Positive</span>
            </div>
            <p className="text-[11px] text-slate-400 pt-1 border-t border-slate-800/80">
              {patient.bloodGroup === 'O-' ? 'Universal Red Blood Cell Donor' : 'Transfusion compatibility logged'}
            </p>
          </div>

          {/* Emergency ID Card */}
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-slate-400 text-xs">
              <span className="font-semibold uppercase tracking-wider">Emergency Pass ID</span>
              <QrCode className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="flex items-center justify-between">
              <span className="font-mono font-black text-2xl text-cyan-400">
                {patient.id}
              </span>
              <button
                onClick={handleCopyId}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs border border-slate-700"
                title="Copy Emergency ID"
              >
                {copiedId ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
            <p className="text-[11px] text-slate-400 pt-1 border-t border-slate-800/80">
              Publicly accessible by first responders
            </p>
          </div>

          {/* Primary ICE Contact Card */}
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-slate-400 text-xs">
              <span className="font-semibold uppercase tracking-wider">Primary ICE Contact</span>
              <Phone className="w-4 h-4 text-emerald-400" />
            </div>
            {primaryContact ? (
              <>
                <div className="font-bold text-white text-base truncate">
                  {primaryContact.name} ({primaryContact.relationship})
                </div>
                <a
                  href={`tel:${primaryContact.phone?.replace(/[^\d+]/g, '')}`}
                  className="text-xs font-semibold text-emerald-400 hover:underline block truncate"
                >
                  {primaryContact.phone}
                </a>
              </>
            ) : (
              <div className="text-xs text-slate-400">No contact registered</div>
            )}
            <p className="text-[11px] text-slate-400 pt-1 border-t border-slate-800/80">
              Direct dial emergency next-of-kin
            </p>
          </div>

        </div>

        {/* Right 1 Column: Emergency Readiness Score */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-display font-bold text-white text-sm">Emergency Readiness</h4>
            <span className="font-mono font-bold text-cyan-400 text-sm">{readinessScore}%</span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 rounded-full transition-all duration-500"
              style={{ width: `${readinessScore}%` }}
            ></div>
          </div>

          <div className="space-y-2 text-xs">
            {readinessChecklist.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-slate-300">
                <span className="text-[11px]">{item.label}</span>
                {item.ready ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-slate-600"></span>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Main 3 Panels: Allergies, Medications, Conditions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Allergies Card */}
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <div className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <h3 className="font-display font-bold text-white text-base">Known Allergies</h3>
            </div>
            <span className="px-2 py-0.5 rounded-full text-xs font-mono font-bold bg-rose-500/20 text-rose-300">
              {patient.allergies?.length || 0}
            </span>
          </div>

          <div className="space-y-2.5">
            {(!patient.allergies || patient.allergies.length === 0) ? (
              <div className="text-xs text-slate-400 py-4 text-center">No recorded allergies.</div>
            ) : (
              patient.allergies.map((allergy, aIdx) => (
                <div key={aIdx} className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-xs sm:text-sm">{allergy.substance}</span>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300">
                      {allergy.severity}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Reaction: {allergy.reaction || 'Anaphylactoid'}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Medications Card */}
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <div className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-400">
                <Pill className="w-4 h-4" />
              </div>
              <h3 className="font-display font-bold text-white text-base">Current Medications</h3>
            </div>
            <span className="px-2 py-0.5 rounded-full text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300">
              {patient.medications?.length || 0}
            </span>
          </div>

          <div className="space-y-2.5">
            {(!patient.medications || patient.medications.length === 0) ? (
              <div className="text-xs text-slate-400 py-4 text-center">No active medications.</div>
            ) : (
              patient.medications.map((med, mIdx) => (
                <div key={mIdx} className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-xs sm:text-sm">{med.name}</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                      {med.dosage}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    {med.frequency} • {med.purpose}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Conditions Card */}
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <div className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400">
                <Activity className="w-4 h-4" />
              </div>
              <h3 className="font-display font-bold text-white text-base">Medical Conditions</h3>
            </div>
            <span className="px-2 py-0.5 rounded-full text-xs font-mono font-bold bg-blue-500/20 text-blue-300">
              {patient.conditions?.length || 0}
            </span>
          </div>

          <div className="space-y-2.5">
            {(!patient.conditions || patient.conditions.length === 0) ? (
              <div className="text-xs text-slate-400 py-4 text-center">No recorded conditions.</div>
            ) : (
              patient.conditions.map((cond, cIdx) => (
                <div key={cIdx} className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-xs sm:text-sm">{cond.name}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300">
                      {cond.status || 'Managed'}
                    </span>
                  </div>
                  {cond.clinicalNote && (
                    <p className="text-[11px] text-slate-400 line-clamp-2">
                      {cond.clinicalNote}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* Clinical Documents Summary Strip */}
      <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <h3 className="font-display font-bold text-white text-base flex items-center space-x-2">
              <FileText className="w-5 h-5 text-cyan-400" />
              <span>Attached Medical Documents & Intelligence</span>
            </h3>
            <p className="text-xs text-slate-400">
              Extracted medical records available for responder triage.
            </p>
          </div>

          <button
            onClick={() => setActivePage('documents')}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-semibold border border-slate-700 transition-colors self-start sm:self-auto"
          >
            <span>Upload or Analyze Document</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {documents.slice(0, 3).map((doc) => (
            <div 
              key={doc.id}
              onClick={() => setActivePage('documents')}
              className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-cyan-500/40 cursor-pointer transition-all space-y-1.5"
            >
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-mono text-[10px]">{doc.id}</span>
                <span>{doc.date}</span>
              </div>
              <h4 className="font-bold text-white text-xs truncate">
                {doc.title}
              </h4>
              <p className="text-[11px] text-slate-400 truncate">
                {doc.hospital}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
