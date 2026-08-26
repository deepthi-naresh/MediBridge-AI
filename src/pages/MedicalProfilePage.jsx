import React, { useState, useEffect } from 'react';
import { 
  User, 
  HeartPulse, 
  Droplet, 
  AlertTriangle, 
  Pill, 
  Activity, 
  Phone, 
  Plus, 
  Trash2, 
  Save, 
  Check, 
  RotateCcw, 
  Sparkles,
  ShieldCheck,
  Info
} from 'lucide-react';
import { getActivePatient, savePatient, resetDemoData } from '../services/storageService';
import SafetyDisclaimerBanner from '../components/SafetyDisclaimerBanner';

const BLOOD_GROUPS = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];
const SEVERITY_LEVELS = ['Severe (Anaphylaxis)', 'Severe', 'Moderate', 'Mild'];

export default function MedicalProfilePage({ setActivePage }) {
  const [patient, setPatient] = useState(getActivePatient());
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const handleUpdate = () => {
      setPatient(getActivePatient());
    };
    window.addEventListener('medibridge_patient_changed', handleUpdate);
    window.addEventListener('medibridge_patient_updated', handleUpdate);
    return () => {
      window.removeEventListener('medibridge_patient_changed', handleUpdate);
      window.removeEventListener('medibridge_patient_updated', handleUpdate);
    };
  }, []);

  // Validation
  const validate = () => {
    const newErrors = {};
    if (!patient.name?.trim()) newErrors.name = 'Patient name is required';
    if (!patient.age || patient.age <= 0 || patient.age > 125) newErrors.age = 'Enter a valid age (1-125)';
    if (!patient.bloodGroup) newErrors.bloodGroup = 'Select a blood group';
    if (!patient.emergencyContacts || patient.emergencyContacts.length === 0) {
      newErrors.contacts = 'At least one emergency contact is required';
    } else {
      const emptyContact = patient.emergencyContacts.find(c => !c.name?.trim() || !c.phone?.trim());
      if (emptyContact) newErrors.contacts = 'All emergency contact fields must be filled';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const success = savePatient(patient);
    if (success) {
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }
  };

  // Allergy handlers
  const handleAddAllergy = () => {
    const updated = [...(patient.allergies || []), { substance: '', severity: 'Severe (Anaphylaxis)', reaction: '', contraindicationAlert: '' }];
    setPatient({ ...patient, allergies: updated });
  };
  const handleRemoveAllergy = (idx) => {
    const updated = patient.allergies.filter((_, i) => i !== idx);
    setPatient({ ...patient, allergies: updated });
  };
  const handleAllergyChange = (idx, field, value) => {
    const updated = [...patient.allergies];
    updated[idx][field] = value;
    setPatient({ ...patient, allergies: updated });
  };

  // Medication handlers
  const handleAddMedication = () => {
    const updated = [...(patient.medications || []), { name: '', dosage: '', frequency: '', purpose: '', isHighRisk: false, riskNote: '' }];
    setPatient({ ...patient, medications: updated });
  };
  const handleRemoveMedication = (idx) => {
    const updated = patient.medications.filter((_, i) => i !== idx);
    setPatient({ ...patient, medications: updated });
  };
  const handleMedicationChange = (idx, field, value) => {
    const updated = [...patient.medications];
    updated[idx][field] = value;
    setPatient({ ...patient, medications: updated });
  };

  // Condition handlers
  const handleAddCondition = () => {
    const updated = [...(patient.conditions || []), { name: '', diagnosed: new Date().getFullYear().toString(), status: 'Active', clinicalNote: '' }];
    setPatient({ ...patient, conditions: updated });
  };
  const handleRemoveCondition = (idx) => {
    const updated = patient.conditions.filter((_, i) => i !== idx);
    setPatient({ ...patient, conditions: updated });
  };
  const handleConditionChange = (idx, field, value) => {
    const updated = [...patient.conditions];
    updated[idx][field] = value;
    setPatient({ ...patient, conditions: updated });
  };

  // Contact handlers
  const handleAddContact = () => {
    const updated = [...(patient.emergencyContacts || []), { name: '', relationship: 'Family', phone: '', isPrimary: false }];
    setPatient({ ...patient, emergencyContacts: updated });
  };
  const handleRemoveContact = (idx) => {
    const updated = patient.emergencyContacts.filter((_, i) => i !== idx);
    setPatient({ ...patient, emergencyContacts: updated });
  };
  const handleContactChange = (idx, field, value) => {
    const updated = [...patient.emergencyContacts];
    if (field === 'isPrimary' && value === true) {
      updated.forEach(c => c.isPrimary = false);
    }
    updated[idx][field] = value;
    setPatient({ ...patient, emergencyContacts: updated });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 uppercase">
              Profile Configuration
            </span>
            <span className="font-mono text-xs text-slate-400">ID: {patient.id}</span>
          </div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-white mt-1">
            Emergency Health Profile Editor
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Configure life-critical patient information for real-time emergency triage prioritization.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            type="button"
            onClick={handleSave}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-lg shadow-cyan-600/20 transition-all"
          >
            {saveSuccess ? <Check className="w-4 h-4 text-white" /> : <Save className="w-4 h-4" />}
            <span>{saveSuccess ? 'Changes Saved!' : 'Save Profile'}</span>
          </button>
        </div>
      </div>

      <SafetyDisclaimerBanner compact={true} />

      {saveSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/50 text-emerald-200 text-xs sm:text-sm flex items-center space-x-2 animate-fade-in">
          <Check className="w-5 h-5 text-emerald-400 shrink-0" />
          <span><strong>Profile Saved Successfully:</strong> All emergency triage systems and QR links are updated instantly.</span>
        </div>
      )}

      {/* Main Profile Form */}
      <form onSubmit={handleSave} className="space-y-8">
        
        {/* 1. Core Demographics & Blood Group */}
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-6">
          <div className="flex items-center space-x-2 text-slate-200 font-bold text-base border-b border-slate-800 pb-3">
            <User className="w-5 h-5 text-cyan-400" />
            <span>1. Core Demographics & Blood Group</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            {/* Full Name */}
            <div className="sm:col-span-2 space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">
                Full Legal Name <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                value={patient.name || ''}
                onChange={(e) => setPatient({ ...patient, name: e.target.value })}
                placeholder="e.g. Aarav Kumar"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400"
              />
              {errors.name && <p className="text-[11px] text-rose-400">{errors.name}</p>}
            </div>

            {/* Blood Group */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">
                Blood Group <span className="text-rose-400">*</span>
              </label>
              <select
                value={patient.bloodGroup || 'O+'}
                onChange={(e) => setPatient({ ...patient, bloodGroup: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm font-mono font-bold text-rose-400 focus:outline-none focus:border-cyan-400"
              >
                {BLOOD_GROUPS.map(bg => (
                  <option key={bg} value={bg}>{bg}</option>
                ))}
              </select>
              {errors.bloodGroup && <p className="text-[11px] text-rose-400">{errors.bloodGroup}</p>}
            </div>

            {/* Age */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">
                Age (Years) <span className="text-rose-400">*</span>
              </label>
              <input
                type="number"
                value={patient.age || ''}
                onChange={(e) => setPatient({ ...patient, age: parseInt(e.target.value, 10) || '' })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400"
              />
              {errors.age && <p className="text-[11px] text-rose-400">{errors.age}</p>}
            </div>

            {/* Gender */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Biological Sex / Gender</label>
              <select
                value={patient.gender || 'Male'}
                onChange={(e) => setPatient({ ...patient, gender: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Organ Donor Checkbox */}
            <div className="flex items-center space-x-3 pt-6">
              <label className="flex items-center space-x-2 cursor-pointer text-xs font-semibold text-slate-300">
                <input
                  type="checkbox"
                  checked={!!patient.organDonor}
                  onChange={(e) => setPatient({ ...patient, organDonor: e.target.checked })}
                  className="w-4 h-4 rounded bg-slate-950 border-slate-700 text-cyan-500 focus:ring-0"
                />
                <span>Registered Organ Donor</span>
              </label>
            </div>

          </div>
        </div>

        {/* 2. Known Allergies & Contraindications */}
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2 text-slate-200 font-bold text-base">
              <AlertTriangle className="w-5 h-5 text-rose-400" />
              <span>2. Critical Allergies & Adverse Drug Reactions</span>
            </div>
            <button
              type="button"
              onClick={handleAddAllergy}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-xs font-bold border border-rose-500/30 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Allergy</span>
            </button>
          </div>

          <div className="space-y-3">
            {(!patient.allergies || patient.allergies.length === 0) ? (
              <div className="text-xs text-slate-400 p-4 rounded-xl bg-slate-950 text-center">
                No allergies added. Click "Add Allergy" to add medication, food, or latex sensitivities.
              </div>
            ) : (
              patient.allergies.map((allergy, aIdx) => (
                <div key={aIdx} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                    
                    <div className="sm:col-span-5 space-y-1">
                      <label className="text-[11px] text-slate-400">Allergen / Substance</label>
                      <input
                        type="text"
                        placeholder="e.g. Penicillin, Latex, Morphine"
                        value={allergy.substance || ''}
                        onChange={(e) => handleAllergyChange(aIdx, 'substance', e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
                      />
                    </div>

                    <div className="sm:col-span-4 space-y-1">
                      <label className="text-[11px] text-slate-400">Severity Level</label>
                      <select
                        value={allergy.severity || 'Severe (Anaphylaxis)'}
                        onChange={(e) => handleAllergyChange(aIdx, 'severity', e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
                      >
                        {SEVERITY_LEVELS.map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-[11px] text-slate-400">Reaction</label>
                      <input
                        type="text"
                        placeholder="e.g. Anaphylaxis, Rash"
                        value={allergy.reaction || ''}
                        onChange={(e) => handleAllergyChange(aIdx, 'reaction', e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
                      />
                    </div>

                    <div className="sm:col-span-1 flex justify-end pt-5">
                      <button
                        type="button"
                        onClick={() => handleRemoveAllergy(aIdx)}
                        className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-900 transition-colors"
                        title="Remove Allergy"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 3. Current Medications */}
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2 text-slate-200 font-bold text-base">
              <Pill className="w-5 h-5 text-cyan-400" />
              <span>3. Current Medications & High-Alert Drugs</span>
            </div>
            <button
              type="button"
              onClick={handleAddMedication}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-xs font-bold border border-cyan-500/30 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Medication</span>
            </button>
          </div>

          <div className="space-y-3">
            {(!patient.medications || patient.medications.length === 0) ? (
              <div className="text-xs text-slate-400 p-4 rounded-xl bg-slate-950 text-center">
                No medications listed. Click "Add Medication" to document prescription or OTC therapies.
              </div>
            ) : (
              patient.medications.map((med, mIdx) => (
                <div key={mIdx} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                    
                    <div className="sm:col-span-4 space-y-1">
                      <label className="text-[11px] text-slate-400">Medication Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Metformin, Warfarin, Amlodipine"
                        value={med.name || ''}
                        onChange={(e) => handleMedicationChange(mIdx, 'name', e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
                      />
                    </div>

                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-[11px] text-slate-400">Dosage</label>
                      <input
                        type="text"
                        placeholder="e.g. 500 mg"
                        value={med.dosage || ''}
                        onChange={(e) => handleMedicationChange(mIdx, 'dosage', e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
                      />
                    </div>

                    <div className="sm:col-span-3 space-y-1">
                      <label className="text-[11px] text-slate-400">Frequency</label>
                      <input
                        type="text"
                        placeholder="e.g. Twice daily with meals"
                        value={med.frequency || ''}
                        onChange={(e) => handleMedicationChange(mIdx, 'frequency', e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
                      />
                    </div>

                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-[11px] text-slate-400">Purpose</label>
                      <input
                        type="text"
                        placeholder="e.g. Diabetes"
                        value={med.purpose || ''}
                        onChange={(e) => handleMedicationChange(mIdx, 'purpose', e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
                      />
                    </div>

                    <div className="sm:col-span-1 flex justify-end pt-5">
                      <button
                        type="button"
                        onClick={() => handleRemoveMedication(mIdx)}
                        className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-900 transition-colors"
                        title="Remove Medication"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 4. Medical Conditions */}
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2 text-slate-200 font-bold text-base">
              <Activity className="w-5 h-5 text-blue-400" />
              <span>4. Existing Medical Conditions</span>
            </div>
            <button
              type="button"
              onClick={handleAddCondition}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 text-xs font-bold border border-blue-500/30 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Condition</span>
            </button>
          </div>

          <div className="space-y-3">
            {(!patient.conditions || patient.conditions.length === 0) ? (
              <div className="text-xs text-slate-400 p-4 rounded-xl bg-slate-950 text-center">
                No medical conditions listed.
              </div>
            ) : (
              patient.conditions.map((cond, cIdx) => (
                <div key={cIdx} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                    <div className="sm:col-span-5 space-y-1">
                      <label className="text-[11px] text-slate-400">Condition Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Type 2 Diabetes, Hypertension"
                        value={cond.name || ''}
                        onChange={(e) => handleConditionChange(cIdx, 'name', e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
                      />
                    </div>
                    <div className="sm:col-span-3 space-y-1">
                      <label className="text-[11px] text-slate-400">Status</label>
                      <input
                        type="text"
                        placeholder="e.g. Managed, Controlled, Active"
                        value={cond.status || ''}
                        onChange={(e) => handleConditionChange(cIdx, 'status', e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
                      />
                    </div>
                    <div className="sm:col-span-3 space-y-1">
                      <label className="text-[11px] text-slate-400">Clinical Emergency Note</label>
                      <input
                        type="text"
                        placeholder="e.g. Risk of hypoglycemia"
                        value={cond.clinicalNote || ''}
                        onChange={(e) => handleConditionChange(cIdx, 'clinicalNote', e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
                      />
                    </div>
                    <div className="sm:col-span-1 flex justify-end pt-5">
                      <button
                        type="button"
                        onClick={() => handleRemoveCondition(cIdx)}
                        className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-900 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 5. Emergency Contacts */}
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2 text-slate-200 font-bold text-base">
              <Phone className="w-5 h-5 text-emerald-400" />
              <span>5. Emergency Contacts (Next of Kin / ICE)</span>
            </div>
            <button
              type="button"
              onClick={handleAddContact}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-bold border border-emerald-500/30 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Contact</span>
            </button>
          </div>

          <div className="space-y-3">
            {(!patient.emergencyContacts || patient.emergencyContacts.length === 0) ? (
              <div className="text-xs text-slate-400 p-4 rounded-xl bg-slate-950 text-center">
                No emergency contacts listed.
              </div>
            ) : (
              patient.emergencyContacts.map((contact, ctIdx) => (
                <div key={ctIdx} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                    <div className="sm:col-span-4 space-y-1">
                      <label className="text-[11px] text-slate-400">Contact Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Priya Kumar"
                        value={contact.name || ''}
                        onChange={(e) => handleContactChange(ctIdx, 'name', e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
                      />
                    </div>
                    <div className="sm:col-span-3 space-y-1">
                      <label className="text-[11px] text-slate-400">Relationship</label>
                      <input
                        type="text"
                        placeholder="e.g. Spouse, Mother, Doctor"
                        value={contact.relationship || ''}
                        onChange={(e) => handleContactChange(ctIdx, 'relationship', e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
                      />
                    </div>
                    <div className="sm:col-span-3 space-y-1">
                      <label className="text-[11px] text-slate-400">Phone Number</label>
                      <input
                        type="text"
                        placeholder="+91 90000 00000"
                        value={contact.phone || ''}
                        onChange={(e) => handleContactChange(ctIdx, 'phone', e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-white"
                      />
                    </div>
                    <div className="sm:col-span-1 flex items-center pt-5">
                      <label className="flex items-center space-x-1 cursor-pointer text-[11px] text-slate-300">
                        <input
                          type="checkbox"
                          checked={!!contact.isPrimary}
                          onChange={(e) => handleContactChange(ctIdx, 'isPrimary', e.target.checked)}
                          className="rounded text-emerald-500 focus:ring-0"
                        />
                        <span>ICE</span>
                      </label>
                    </div>
                    <div className="sm:col-span-1 flex justify-end pt-5">
                      <button
                        type="button"
                        onClick={() => handleRemoveContact(ctIdx)}
                        className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-900 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
          {errors.contacts && <p className="text-[11px] text-rose-400">{errors.contacts}</p>}
        </div>

        {/* 6. Emergency Directives & Free Notes */}
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <div className="flex items-center space-x-2 text-slate-200 font-bold text-base border-b border-slate-800 pb-3">
            <Info className="w-5 h-5 text-cyan-400" />
            <span>6. Critical Emergency Directives & EMS Notes</span>
          </div>
          <textarea
            rows={3}
            value={patient.emergencyNotes || ''}
            onChange={(e) => setPatient({ ...patient, emergencyNotes: e.target.value })}
            placeholder="e.g. Carries Medic-Alert bracelet for Penicillin allergy. If found unconscious, check capillary blood glucose immediately..."
            className="w-full p-3 rounded-2xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400"
          />
        </div>

        {/* Bottom Save Bar */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset this profile back to demo defaults?')) {
                resetDemoData();
                setPatient(getActivePatient());
              }
            }}
            className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium border border-slate-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo Patient</span>
          </button>

          <button
            type="submit"
            className="flex items-center space-x-2 px-7 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-cyan-600/20 transition-all"
          >
            {saveSuccess ? <Check className="w-4 h-4 text-white" /> : <Save className="w-4 h-4" />}
            <span>{saveSuccess ? 'Changes Saved' : 'Save Patient Profile'}</span>
          </button>
        </div>

      </form>

    </div>
  );
}
