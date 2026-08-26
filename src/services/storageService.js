import { MOCK_PATIENTS, PRIMARY_DEMO_PATIENT } from '../data/mockPatients';
import { SAMPLE_DOCUMENTS } from '../data/sampleDocuments';

const STORAGE_KEYS = {
  PATIENTS: 'medibridge_patients_v1',
  ACTIVE_PATIENT_ID: 'medibridge_active_patient_id_v1',
  DOCUMENTS: 'medibridge_documents_v1',
  AI_SETTINGS: 'medibridge_ai_settings_v1',
  EMERGENCY_ACCESS_LOG: 'medibridge_access_log_v1',
};

// Initialize localStorage with synthetic defaults if not yet populated
export function initStorage() {
  if (typeof window === 'undefined') return;

  if (!localStorage.getItem(STORAGE_KEYS.PATIENTS)) {
    localStorage.setItem(STORAGE_KEYS.PATIENTS, JSON.stringify(MOCK_PATIENTS));
  }

  if (!localStorage.getItem(STORAGE_KEYS.ACTIVE_PATIENT_ID)) {
    localStorage.setItem(STORAGE_KEYS.ACTIVE_PATIENT_ID, PRIMARY_DEMO_PATIENT.id);
  }

  if (!localStorage.getItem(STORAGE_KEYS.DOCUMENTS)) {
    localStorage.setItem(STORAGE_KEYS.DOCUMENTS, JSON.stringify(SAMPLE_DOCUMENTS));
  }

  if (!localStorage.getItem(STORAGE_KEYS.AI_SETTINGS)) {
    const defaultSettings = {
      mode: 'demo', // 'demo' | 'gemini' | 'openai'
      geminiApiKey: import.meta.env.VITE_GEMINI_API_KEY || '',
      openaiApiKey: import.meta.env.VITE_OPENAI_API_KEY || '',
      openaiBaseUrl: import.meta.env.VITE_OPENAI_BASE_URL || 'https://api.openai.com/v1',
      modelName: 'gemini-1.5-flash',
    };
    localStorage.setItem(STORAGE_KEYS.AI_SETTINGS, JSON.stringify(defaultSettings));
  }
}

// Patient Management
export function getPatients() {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.PATIENTS);
    return data ? JSON.parse(data) : MOCK_PATIENTS;
  } catch {
    return MOCK_PATIENTS;
  }
}

export function getActivePatientId() {
  try {
    return localStorage.getItem(STORAGE_KEYS.ACTIVE_PATIENT_ID) || PRIMARY_DEMO_PATIENT.id;
  } catch {
    return PRIMARY_DEMO_PATIENT.id;
  }
}

export function setActivePatientId(id) {
  try {
    localStorage.setItem(STORAGE_KEYS.ACTIVE_PATIENT_ID, id);
    window.dispatchEvent(new Event('medibridge_patient_changed'));
  } catch (e) {
    console.error('Failed to set active patient', e);
  }
}

export function getPatientById(id) {
  if (!id) return null;
  const patients = getPatients();
  const cleanId = id.trim().toUpperCase();
  return patients.find(p => p.id.toUpperCase() === cleanId) || null;
}

export function getActivePatient() {
  const activeId = getActivePatientId();
  const patient = getPatientById(activeId);
  return patient || PRIMARY_DEMO_PATIENT;
}

export function savePatient(updatedPatient) {
  try {
    const patients = getPatients();
    const index = patients.findIndex(p => p.id === updatedPatient.id);
    
    let newPatientsList;
    if (index >= 0) {
      newPatientsList = [...patients];
      newPatientsList[index] = { ...updatedPatient, lastUpdated: new Date().toISOString().split('T')[0] };
    } else {
      newPatientsList = [
        ...patients,
        { ...updatedPatient, lastUpdated: new Date().toISOString().split('T')[0] }
      ];
    }
    
    localStorage.setItem(STORAGE_KEYS.PATIENTS, JSON.stringify(newPatientsList));
    window.dispatchEvent(new Event('medibridge_patient_updated'));
    return true;
  } catch (e) {
    console.error('Failed to save patient', e);
    return false;
  }
}

// Reset data back to synthetic defaults
export function resetDemoData() {
  try {
    localStorage.setItem(STORAGE_KEYS.PATIENTS, JSON.stringify(MOCK_PATIENTS));
    localStorage.setItem(STORAGE_KEYS.ACTIVE_PATIENT_ID, PRIMARY_DEMO_PATIENT.id);
    localStorage.setItem(STORAGE_KEYS.DOCUMENTS, JSON.stringify(SAMPLE_DOCUMENTS));
    window.dispatchEvent(new Event('medibridge_data_reset'));
    return true;
  } catch {
    return false;
  }
}

// Documents Management
export function getDocuments() {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.DOCUMENTS);
    return data ? JSON.parse(data) : SAMPLE_DOCUMENTS;
  } catch {
    return SAMPLE_DOCUMENTS;
  }
}

export function saveDocument(newDoc) {
  try {
    const docs = getDocuments();
    const updated = [newDoc, ...docs.filter(d => d.id !== newDoc.id)];
    localStorage.setItem(STORAGE_KEYS.DOCUMENTS, JSON.stringify(updated));
    window.dispatchEvent(new Event('medibridge_documents_updated'));
    return true;
  } catch (e) {
    console.error('Failed to save document', e);
    return false;
  }
}

// AI Settings Management
export function getAISettings() {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.AI_SETTINGS);
    if (!data) return { mode: 'demo' };
    return JSON.parse(data);
  } catch {
    return { mode: 'demo' };
  }
}

export function saveAISettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEYS.AI_SETTINGS, JSON.stringify(settings));
    window.dispatchEvent(new Event('medibridge_ai_settings_updated'));
    return true;
  } catch {
    return false;
  }
}

// Access Log for Emergency Triage Auditing
export function logEmergencyAccess(patientId, contextKey, responderNotes = '') {
  try {
    const logs = JSON.parse(localStorage.getItem(STORAGE_KEYS.EMERGENCY_ACCESS_LOG) || '[]');
    const newEntry = {
      id: 'LOG-' + Date.now(),
      patientId,
      contextKey,
      timestamp: new Date().toISOString(),
      responderNotes
    };
    logs.unshift(newEntry);
    localStorage.setItem(STORAGE_KEYS.EMERGENCY_ACCESS_LOG, JSON.stringify(logs.slice(0, 50)));
  } catch (e) {
    console.warn('Logging error', e);
  }
}
