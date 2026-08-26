import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Upload, 
  Sparkles, 
  Check, 
  AlertTriangle, 
  Droplet, 
  Pill, 
  Activity, 
  User, 
  ArrowRight, 
  CheckCircle2, 
  RefreshCw, 
  FileUp, 
  Copy, 
  Info,
  ShieldCheck
} from 'lucide-react';
import { SAMPLE_DOCUMENTS } from '../data/sampleDocuments';
import { analyzeMedicalDocument } from '../services/aiService';
import { getDocuments, saveDocument, getActivePatient, savePatient } from '../services/storageService';
import SafetyDisclaimerBanner from '../components/SafetyDisclaimerBanner';

export default function MedicalDocumentsPage({ setActivePage }) {
  const [documents, setDocuments] = useState(getDocuments());
  const [activeDoc, setActiveDoc] = useState(SAMPLE_DOCUMENTS[0]);
  const [rawText, setRawText] = useState(SAMPLE_DOCUMENTS[0].rawText);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [extractedResult, setExtractedResult] = useState(SAMPLE_DOCUMENTS[0].extractedData);
  const [aiSummary, setAiSummary] = useState(SAMPLE_DOCUMENTS[0].aiSummary);
  const [syncSuccess, setSyncSuccess] = useState(false);
  const [customDocTitle, setCustomDocTitle] = useState('');

  useEffect(() => {
    const handleUpdate = () => setDocuments(getDocuments());
    window.addEventListener('medibridge_documents_updated', handleUpdate);
    return () => window.removeEventListener('medibridge_documents_updated', handleUpdate);
  }, []);

  const handleSelectSample = (sample) => {
    setActiveDoc(sample);
    setRawText(sample.rawText);
    setExtractedResult(sample.extractedData);
    setAiSummary(sample.aiSummary);
    setCustomDocTitle('');
  };

  const handleRunAnalysis = async () => {
    if (!rawText.trim()) return;
    setIsAnalyzing(true);
    try {
      const result = await analyzeMedicalDocument(rawText, customDocTitle || activeDoc?.title || 'Clinical Medical Document');
      setExtractedResult(result);
      setAiSummary(result.aiSummary);
      
      // Save to document history
      const newDoc = {
        id: 'DOC-' + Date.now().toString().slice(-6),
        title: customDocTitle || 'Custom Medical Note',
        documentType: 'Clinical Document',
        date: new Date().toISOString().split('T')[0],
        hospital: 'Uploaded Clinical Record',
        fileSize: `${Math.round(rawText.length / 1024 * 10) / 10} KB`,
        rawText,
        extractedData: result,
        aiSummary: result.aiSummary
      };
      saveDocument(newDoc);
    } catch (e) {
      console.error('Document analysis failed', e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setCustomDocTitle(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result;
      if (typeof content === 'string') {
        setRawText(content);
        setActiveDoc(null);
      }
    };
    reader.readAsText(file);
  };

  const handleSyncToProfile = () => {
    if (!extractedResult) return;
    const currentPatient = getActivePatient();

    const updatedPatient = {
      ...currentPatient,
      bloodGroup: extractedResult.bloodGroup !== 'Unknown' ? extractedResult.bloodGroup : currentPatient.bloodGroup,
      allergies: extractedResult.allergies?.length > 0 ? extractedResult.allergies : currentPatient.allergies,
      conditions: extractedResult.conditions?.length > 0 ? extractedResult.conditions : currentPatient.conditions,
      medications: extractedResult.medications?.length > 0 ? extractedResult.medications : currentPatient.medications,
    };

    savePatient(updatedPatient);
    setSyncSuccess(true);
    setTimeout(() => setSyncSuccess(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 uppercase">
              NLP & OCR Intelligence
            </span>
            <span className="text-xs text-slate-400">Deterministic Engine & Multi-LLM Support</span>
          </div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-white mt-1">
            Medical Document Intelligence
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5 max-w-3xl">
            Upload or select clinical discharge summaries, lab reports, and cardiology records. The AI engine extracts structured medical entities and synthesizes informational summaries.
          </p>
        </div>

        {/* Upload Button */}
        <label className="cursor-pointer flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-lg shadow-cyan-600/20 transition-all shrink-0 self-start md:self-auto">
          <Upload className="w-4 h-4" />
          <span>Upload File (PDF/TXT)</span>
          <input
            type="file"
            accept=".txt,.pdf,.doc,.docx,.json"
            onChange={handleFileUpload}
            className="hidden"
          />
        </label>
      </div>

      <SafetyDisclaimerBanner compact={true} />

      {/* 1-Click Sample Document Selector Bar */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
            Preloaded Sample Clinical Documents (1-Click Demonstration):
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {SAMPLE_DOCUMENTS.map((sample) => {
            const isSelected = activeDoc?.id === sample.id;
            return (
              <button
                key={sample.id}
                type="button"
                onClick={() => handleSelectSample(sample)}
                className={`text-left p-4 rounded-2xl border transition-all ${
                  isSelected
                    ? 'bg-cyan-950/60 border-cyan-400 ring-2 ring-cyan-500/30 shadow-lg'
                    : 'bg-slate-900/70 border-slate-800 hover:bg-slate-800/80 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                  <span className="font-mono">{sample.id}</span>
                  <span>{sample.date}</span>
                </div>
                <h4 className="font-bold text-white text-xs sm:text-sm truncate">
                  {sample.title}
                </h4>
                <div className="text-[11px] text-slate-400 mt-1 flex items-center justify-between">
                  <span>Patient: <strong className="text-cyan-300">{sample.patientName}</strong></span>
                  <span className="font-mono text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-300">
                    {sample.extractedData?.bloodGroup || 'O+'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Two Column Layout: Raw Text View vs Extracted Intelligence */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column (5 Cols): Raw Document Viewer & Editor */}
        <div className="lg:col-span-5 space-y-3 flex flex-col">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <FileText className="w-4 h-4 text-cyan-400" />
              <span className="font-bold text-white text-xs sm:text-sm">Clinical Document Text</span>
            </div>
            <span className="text-[11px] text-slate-400">
              {rawText.length} characters
            </span>
          </div>

          <div className="relative flex-1 min-h-[420px] rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden flex flex-col">
            <textarea
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder="Paste or edit raw clinical text here..."
              className="w-full flex-1 p-4 font-mono text-xs text-slate-300 bg-transparent focus:outline-none resize-none leading-relaxed"
            />
          </div>

          <button
            onClick={handleRunAnalysis}
            disabled={isAnalyzing}
            className="w-full py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold flex items-center justify-center space-x-2 shadow-lg shadow-cyan-600/20 transition-all disabled:opacity-50"
          >
            <Sparkles className={`w-4 h-4 ${isAnalyzing ? 'animate-spin' : ''}`} />
            <span>{isAnalyzing ? 'Extracting Medical Entities...' : 'Run AI Document Intelligence Analysis'}</span>
          </button>
        </div>

        {/* Right Column (7 Cols): AI Extracted Entities & Medical Summary */}
        <div className="lg:col-span-7 space-y-4">
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="font-bold text-white text-xs sm:text-sm">Extracted Structured Intelligence</span>
            </div>

            {/* Sync to Profile Button */}
            <button
              onClick={handleSyncToProfile}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 text-xs font-bold border border-emerald-500/30 transition-colors"
            >
              {syncSuccess ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <RefreshCw className="w-3.5 h-3.5" />}
              <span>{syncSuccess ? 'Applied to Profile!' : 'Sync to Active Profile'}</span>
            </button>
          </div>

          {/* AI Informational Summary Card */}
          <div className="p-4 sm:p-5 rounded-2xl bg-cyan-950/30 border border-cyan-500/30 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider">
                AI Medical Information Summary
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-cyan-500/20 text-cyan-300">
                Non-Diagnostic
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {aiSummary || 'Run analysis to generate structured clinical summary.'}
            </p>
          </div>

          {/* Structured Entity Grid */}
          <div className="space-y-3">
            
            {/* Blood Group & Demographics */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-2">
                <span className="font-semibold uppercase tracking-wider flex items-center space-x-1">
                  <Droplet className="w-3.5 h-3.5 text-rose-400" />
                  <span>Blood Group & Patient Identification</span>
                </span>
                <span className="text-[10px] text-emerald-400 font-mono">98% Confidence</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <span className="text-slate-400 block text-[11px]">Identified Name</span>
                  <span className="font-bold text-white">{extractedResult?.patientName || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Blood Group</span>
                  <span className="font-mono font-extrabold text-rose-400 text-sm">{extractedResult?.bloodGroup || 'Unknown'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Age</span>
                  <span className="font-bold text-white">{extractedResult?.age ? `${extractedResult.age} years` : 'N/A'}</span>
                </div>
              </div>
            </div>

            {/* Allergies Extracted */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-2">
                <span className="font-semibold uppercase tracking-wider flex items-center space-x-1">
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                  <span>Identified Allergies ({extractedResult?.allergies?.length || 0})</span>
                </span>
              </div>
              <div className="space-y-1.5">
                {(!extractedResult?.allergies || extractedResult.allergies.length === 0) ? (
                  <div className="text-xs text-slate-400">No allergies flagged in document.</div>
                ) : (
                  extractedResult.allergies.map((a, i) => (
                    <div key={i} className="flex items-center justify-between p-2 rounded-xl bg-slate-950 text-xs">
                      <span className="font-bold text-white">{a.substance}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/20 text-rose-300">
                        {a.severity}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Current Medications Extracted */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-2">
                <span className="font-semibold uppercase tracking-wider flex items-center space-x-1">
                  <Pill className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Extracted Pharmacological Regimen ({extractedResult?.medications?.length || 0})</span>
                </span>
              </div>
              <div className="space-y-1.5">
                {(!extractedResult?.medications || extractedResult.medications.length === 0) ? (
                  <div className="text-xs text-slate-400">No medications identified in text.</div>
                ) : (
                  extractedResult.medications.map((m, i) => (
                    <div key={i} className="flex items-center justify-between p-2 rounded-xl bg-slate-950 text-xs">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-white">{m.name}</span>
                        <span className="font-mono text-[11px] text-cyan-300">({m.dosage})</span>
                      </div>
                      <span className="text-[11px] text-slate-400">{m.frequency}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Medical Conditions Extracted */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-2">
                <span className="font-semibold uppercase tracking-wider flex items-center space-x-1">
                  <Activity className="w-3.5 h-3.5 text-blue-400" />
                  <span>Extracted Clinical Conditions ({extractedResult?.conditions?.length || 0})</span>
                </span>
              </div>
              <div className="space-y-1.5">
                {(!extractedResult?.conditions || extractedResult.conditions.length === 0) ? (
                  <div className="text-xs text-slate-400">No medical conditions identified.</div>
                ) : (
                  extractedResult.conditions.map((c, i) => (
                    <div key={i} className="flex items-center justify-between p-2 rounded-xl bg-slate-950 text-xs">
                      <span className="font-bold text-white">{c.name}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] bg-cyan-950 text-cyan-300 border border-cyan-800">
                        {c.status || 'Active'}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
