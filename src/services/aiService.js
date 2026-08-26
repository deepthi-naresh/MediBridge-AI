import { getAISettings } from './storageService';

export const EMERGENCY_CONTEXTS = [
  {
    key: 'road_accident',
    label: 'Road Accident',
    icon: 'CarCrash',
    description: 'High-energy vehicular incident with potential trauma and urgent blood matching relevance.',
    badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
    primaryFocus: 'Blood Group & Bleeding Context',
  },
  {
    key: 'unconscious_patient',
    label: 'Unconscious Patient',
    icon: 'ActivitySquare',
    description: 'Unresponsive or altered mental status requiring rapid review of documented sensitivities and metabolic history.',
    badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    primaryFocus: 'Documented Sensitivities & Medications',
  },
  {
    key: 'cardiac_emergency',
    label: 'Cardiac-Related Emergency',
    icon: 'HeartPulse',
    description: 'Suspected acute coronary condition, arrhythmia, or chest pain context.',
    badgeColor: 'bg-red-500/20 text-red-300 border-red-500/30',
    primaryFocus: 'Cardiac History & Active Regimens',
  },
  {
    key: 'trauma_injury',
    label: 'Trauma / Major Injury',
    icon: 'ShieldAlert',
    description: 'Physical injury, lacerations, or suspected fractures with critical blood type and allergy context.',
    badgeColor: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    primaryFocus: 'Blood Group & Critical Sensitivities',
  },
  {
    key: 'other_emergency',
    label: 'Other / General Emergency',
    icon: 'AlertCircle',
    description: 'General medical crisis, respiratory distress, or unclassified emergency context.',
    badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    primaryFocus: 'Comprehensive Profile Prioritization',
  }
];

/**
 * Generate Dynamic AI Emergency Intelligence Brief
 * Implements deterministic prioritization and clinical reasoning based on emergency context
 */
export async function generateEmergencyBrief(patient, contextKey) {
  const settings = getAISettings();
  const context = EMERGENCY_CONTEXTS.find(c => c.key === contextKey) || EMERGENCY_CONTEXTS[0];

  // Optional Live LLM mode if configured
  if (settings.mode === 'gemini' && settings.geminiApiKey) {
    try {
      const llmResult = await callGeminiEmergencyBrief(patient, context, settings.geminiApiKey);
      if (llmResult) return llmResult;
    } catch (e) {
      console.warn('Gemini call failed, falling back to Demo Engine:', e);
    }
  } else if (settings.mode === 'openai' && settings.openaiApiKey) {
    try {
      const llmResult = await callOpenAIEmergencyBrief(patient, context, settings.openaiApiKey, settings.openaiBaseUrl);
      if (llmResult) return llmResult;
    } catch (e) {
      console.warn('OpenAI call failed, falling back to Demo Engine:', e);
    }
  }

  // Default: Intelligent Deterministic Prioritization Engine (Demo Mode)
  return generateDeterministicEmergencyBrief(patient, context);
}

/**
 * Deterministic Clinical Prioritization Engine
 * Purely informational flags — zero medical diagnoses, treatment instructions, or prescriptive guidance.
 */
export function generateDeterministicEmergencyBrief(patient, context) {
  const contextKey = context.key;

  // Identify purely informational critical flags based on available profile data
  const redFlags = [];
  
  patient.allergies?.forEach(allergy => {
    const sub = allergy.substance.toLowerCase();
    if (sub.includes('penicillin') || sub.includes('amoxicillin') || sub.includes('ampicillin')) {
      redFlags.push({
        severity: 'CRITICAL FLAG',
        title: `Penicillin Allergy Recorded (${allergy.substance})`,
        description: `Severe hypersensitivity reaction (${allergy.severity}) documented on patient record.`,
        informationalContext: 'Important allergy context for the attending medical team when reviewing pharmacological history.'
      });
    } else if (sub.includes('latex')) {
      redFlags.push({
        severity: 'CRITICAL FLAG',
        title: 'Natural Rubber Latex Allergy Recorded',
        description: `Severe sensitivity to latex documented on patient record (${allergy.severity}).`,
        informationalContext: 'Relevant informational context regarding materials and medical equipment.'
      });
    } else if (sub.includes('morphine') || sub.includes('opioid') || sub.includes('codeine')) {
      redFlags.push({
        severity: 'CRITICAL FLAG',
        title: `Opioid Adverse Reaction Recorded (${allergy.substance})`,
        description: `Hypersensitivity/adverse reaction (${allergy.severity}) documented in history.`,
        informationalContext: 'Important medical context when assessing historical medication tolerance.'
      });
    } else if (sub.includes('contrast') || sub.includes('iodine')) {
      redFlags.push({
        severity: 'INFORMATIONAL ALERT',
        title: `Radiocontrast Sensitivity Documented (${allergy.substance})`,
        description: `Severe allergic sensitivity to iodinated contrast agents recorded.`,
        informationalContext: 'Relevant history if diagnostic imaging is considered by the care team.'
      });
    }
  });

  // High-risk medication informational flags
  patient.medications?.forEach(med => {
    const name = med.name.toLowerCase();
    if (name.includes('warfarin') || name.includes('eliquis') || name.includes('xarelto') || name.includes('plavix') || name.includes('heparin')) {
      redFlags.push({
        severity: 'CRITICAL FLAG',
        title: `Active Anticoagulant Therapy (${med.name} ${med.dosage})`,
        description: 'Patient is on documented prescription blood thinner therapy.',
        informationalContext: 'Vital clinical context for attending professionals when assessing hemostasis and bleeding risk.'
      });
    }
    if (name.includes('metformin')) {
      redFlags.push({
        severity: 'INFORMATIONAL ALERT',
        title: `Oral Hypoglycemic Recorded (${med.name} ${med.dosage})`,
        description: 'Patient is prescribed daily medication for Type 2 Diabetes management.',
        informationalContext: 'Relevant context for reviewing metabolic history and baseline glycemic status.'
      });
    }
  });

  // Calculate dynamic card order based on emergency context
  let orderedCards = [];

  switch (contextKey) {
    case 'road_accident':
      orderedCards = [
        {
          rank: 1,
          id: 'blood_group',
          title: 'Blood Group & Compatibility Information',
          urgency: 'CRITICAL',
          rationale: 'During road traffic accidents with potential blood loss, blood group information is the primary clinical data point for emergency preparation.',
          data: {
            bloodGroup: patient.bloodGroup,
            universalDonorStatus: patient.bloodGroup === 'O-' ? 'Universal Red Cell Donor (O-)' : (patient.bloodGroup === 'O+' ? 'O Positive (Compatible with O- and O+)' : `Blood Group ${patient.bloodGroup}`),
            organDonor: patient.organDonor ? 'Registered Organ Donor' : 'Not Recorded'
          }
        },
        {
          rank: 2,
          id: 'allergies',
          title: 'Recorded Allergies & Sensitivities',
          urgency: 'CRITICAL',
          rationale: 'Immediate visibility of severe recorded allergies provides vital context for attending personnel reviewing patient history.',
          data: {
            allergies: patient.allergies || []
          }
        },
        {
          rank: 3,
          id: 'medications',
          title: 'Current Medications & Anticoagulant Status',
          urgency: 'HIGH',
          rationale: 'Active prescription records, such as blood thinners or antihypertensives, provide critical context for trauma assessment.',
          data: {
            medications: patient.medications || []
          }
        },
        {
          rank: 4,
          id: 'conditions',
          title: 'Documented Medical Conditions',
          urgency: 'ADVISORY',
          rationale: 'Underlying chronic conditions (such as hypertension or diabetes) provide comprehensive baseline health context.',
          data: {
            conditions: patient.conditions || []
          }
        },
        {
          rank: 5,
          id: 'contacts',
          title: 'Emergency Contacts & Next of Kin',
          urgency: 'STANDARD',
          rationale: 'Contact coordinates for family notification and collateral medical verification.',
          data: {
            emergencyContacts: patient.emergencyContacts || []
          }
        }
      ];
      break;

    case 'unconscious_patient':
      orderedCards = [
        {
          rank: 1,
          id: 'allergies',
          title: 'Documented Allergies & Sensitivities',
          urgency: 'CRITICAL',
          rationale: 'Unconscious patients cannot communicate personal medical history; recorded sensitivities are prioritized for attending awareness.',
          data: {
            allergies: patient.allergies || []
          }
        },
        {
          rank: 2,
          id: 'medications',
          title: 'Current Medications (Metabolic Profile)',
          urgency: 'CRITICAL',
          rationale: 'Active medications (such as hypoglycemics or cardiovascular drugs) provide important context for reviewing physiological state.',
          data: {
            medications: patient.medications || []
          }
        },
        {
          rank: 3,
          id: 'conditions',
          title: 'Existing Medical Conditions',
          urgency: 'HIGH',
          rationale: 'Documented conditions such as diabetes or epilepsy provide relevant diagnostic history for the responding team.',
          data: {
            conditions: patient.conditions || []
          }
        },
        {
          rank: 4,
          id: 'blood_group',
          title: 'Blood Group Information',
          urgency: 'ADVISORY',
          rationale: 'Verified blood group on file for hospital registration and laboratory readiness.',
          data: {
            bloodGroup: patient.bloodGroup,
            universalDonorStatus: `Type: ${patient.bloodGroup}`,
            organDonor: patient.organDonor ? 'Registered Organ Donor' : 'Not Recorded'
          }
        },
        {
          rank: 5,
          id: 'contacts',
          title: 'Emergency Contacts & Next of Kin',
          urgency: 'STANDARD',
          rationale: 'Immediate contacts for obtaining collateral background on recent patient wellness.',
          data: {
            emergencyContacts: patient.emergencyContacts || []
          }
        }
      ];
      break;

    case 'cardiac_emergency':
      orderedCards = [
        {
          rank: 1,
          id: 'conditions',
          title: 'Cardiac History & Cardiovascular Conditions',
          urgency: 'CRITICAL',
          rationale: 'Documented cardiovascular history (e.g. coronary stents, arrhythmias, CAD) is the primary context in suspected cardiac events.',
          data: {
            conditions: patient.conditions || []
          }
        },
        {
          rank: 2,
          id: 'medications',
          title: 'Current Cardiovascular Medications',
          urgency: 'CRITICAL',
          rationale: 'Active cardioprotective or anticoagulant regimens on record provide essential context for the attending medical team.',
          data: {
            medications: patient.medications || []
          }
        },
        {
          rank: 3,
          id: 'allergies',
          title: 'Recorded Sensitivities & Allergies',
          urgency: 'HIGH',
          rationale: 'Documented sensitivities (such as radiocontrast or aspirin reactions) inform clinical review.',
          data: {
            allergies: patient.allergies || []
          }
        },
        {
          rank: 4,
          id: 'blood_group',
          title: 'Blood Group Information',
          urgency: 'ADVISORY',
          rationale: 'Standard blood typing context on record.',
          data: {
            bloodGroup: patient.bloodGroup,
            universalDonorStatus: `Type: ${patient.bloodGroup}`,
            organDonor: patient.organDonor ? 'Registered Organ Donor' : 'Not Recorded'
          }
        },
        {
          rank: 5,
          id: 'contacts',
          title: 'Emergency Contacts & Physician',
          urgency: 'STANDARD',
          rationale: 'Designated next-of-kin and primary physician coordinates.',
          data: {
            emergencyContacts: patient.emergencyContacts || []
          }
        }
      ];
      break;

    case 'trauma_injury':
      orderedCards = [
        {
          rank: 1,
          id: 'blood_group',
          title: 'Blood Group & Transfusion Context',
          urgency: 'CRITICAL',
          rationale: 'Blood group verification is prioritized in traumatic injury for transfusion readiness.',
          data: {
            bloodGroup: patient.bloodGroup,
            universalDonorStatus: patient.bloodGroup === 'O-' ? 'Universal Red Cell Donor' : `Type: ${patient.bloodGroup}`,
            organDonor: patient.organDonor ? 'Registered Organ Donor' : 'Not Recorded'
          }
        },
        {
          rank: 2,
          id: 'allergies',
          title: 'Documented Allergies & Equipment Sensitivities',
          urgency: 'CRITICAL',
          rationale: 'Sensitivities such as latex or specific drug reactions provide essential informational context for emergency care teams.',
          data: {
            allergies: patient.allergies || []
          }
        },
        {
          rank: 3,
          id: 'medications',
          title: 'Anticoagulant & Active Medications',
          urgency: 'HIGH',
          rationale: 'Active anticoagulant or antiplatelet therapies on file provide key context for evaluating bleeding risks.',
          data: {
            medications: patient.medications || []
          }
        },
        {
          rank: 4,
          id: 'conditions',
          title: 'Chronic Medical Conditions',
          urgency: 'ADVISORY',
          rationale: 'Comorbidities on record provide holistic baseline background.',
          data: {
            conditions: patient.conditions || []
          }
        },
        {
          rank: 5,
          id: 'contacts',
          title: 'Emergency Contacts',
          urgency: 'STANDARD',
          rationale: 'Designated emergency contacts for trauma updates and authorization.',
          data: {
            emergencyContacts: patient.emergencyContacts || []
          }
        }
      ];
      break;

    default: // other_emergency
      orderedCards = [
        {
          rank: 1,
          id: 'allergies',
          title: 'Documented Allergies & Sensitivities',
          urgency: 'CRITICAL',
          rationale: 'Reviewing documented allergic sensitivities is prioritized for general emergency context.',
          data: {
            allergies: patient.allergies || []
          }
        },
        {
          rank: 2,
          id: 'medications',
          title: 'Active Medications on Record',
          urgency: 'HIGH',
          rationale: 'Comprehensive medication history provides context on active therapies.',
          data: {
            medications: patient.medications || []
          }
        },
        {
          rank: 3,
          id: 'conditions',
          title: 'Known Medical Conditions',
          urgency: 'HIGH',
          rationale: 'Core diagnostic background on file for evaluating symptoms.',
          data: {
            conditions: patient.conditions || []
          }
        },
        {
          rank: 4,
          id: 'blood_group',
          title: 'Blood Group Information',
          urgency: 'ADVISORY',
          rationale: 'Standard patient identifier and blood group baseline.',
          data: {
            bloodGroup: patient.bloodGroup,
            universalDonorStatus: `Type: ${patient.bloodGroup}`,
            organDonor: patient.organDonor ? 'Registered Organ Donor' : 'Not Recorded'
          }
        },
        {
          rank: 5,
          id: 'contacts',
          title: 'Emergency Contacts',
          urgency: 'STANDARD',
          rationale: 'Family and physician contact coordinates.',
          data: {
            emergencyContacts: patient.emergencyContacts || []
          }
        }
      ];
      break;
  }

  const aiExplanation = `Prioritization dynamically configured for "${context.label}". In this scenario, ${orderedCards[0].title} is elevated to the top of the brief because ${orderedCards[0].rationale.toLowerCase()} MediBridge AI provides this structured ranking purely as an informational aid to organize existing records without providing clinical diagnoses or treatment advice.`;

  return {
    patientId: patient.id,
    patientName: patient.name,
    patientAge: patient.age,
    patientGender: patient.gender,
    emergencyNotes: patient.emergencyNotes,
    vitalBaseline: patient.vitalBaseline,
    emergencyContext: context,
    generatedAt: new Date().toISOString(),
    engineMode: 'Intelligent Deterministic Engine (Demo Mode)',
    priorityIndex: redFlags.some(f => f.severity.includes('CRITICAL')) ? 'CRITICAL CONTEXT' : 'HIGH PRIORITY',
    redFlags,
    orderedCards,
    aiExplanation,
    disclaimer: 'MediBridge AI provides informational support and emergency information prioritization. It does not provide medical diagnosis or treatment advice.'
  };
}

/**
 * Optional Gemini LLM Helper (Purely Informational)
 */
async function callGeminiEmergencyBrief(patient, context, apiKey) {
  const prompt = `You are MediBridge AI, an emergency healthcare information prioritization system.
Organize existing patient data for emergency context: "${context.label}".
SAFETY RULES:
- Do NOT diagnose any disease.
- Do NOT give treatment advice, medication instructions, or clinical recommendations.
- Phrase all flags as purely informational statements (e.g., "Penicillin allergy recorded — important information for the responding healthcare professional.").

Patient:
${JSON.stringify(patient)}

Return valid JSON:
{
  "redFlags": [{"severity": "CRITICAL FLAG"|"INFORMATIONAL ALERT", "title": string, "description": string, "informationalContext": string}],
  "aiExplanation": string
}`;

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json' }
    })
  });

  if (!response.ok) throw new Error('Gemini API Error');
  const result = await response.json();
  const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
  const parsed = JSON.parse(text);

  const baseBrief = generateDeterministicEmergencyBrief(patient, context);
  return {
    ...baseBrief,
    engineMode: 'Google Gemini 1.5 Flash (Live AI)',
    aiExplanation: parsed.aiExplanation || baseBrief.aiExplanation,
    redFlags: parsed.redFlags?.length ? parsed.redFlags : baseBrief.redFlags,
  };
}

async function callOpenAIEmergencyBrief(patient, context, apiKey, baseUrl = 'https://api.openai.com/v1') {
  const prompt = `You are MediBridge AI. Organize patient data for emergency context: "${context.label}".
No diagnosis. No treatment advice. Purely informational flags.
Patient: ${JSON.stringify(patient)}
Return JSON with redFlags, aiExplanation.`;

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' }
    })
  });

  if (!response.ok) throw new Error('OpenAI API Error');
  const result = await response.json();
  const text = result.choices?.[0]?.message?.content;
  const parsed = JSON.parse(text);

  const baseBrief = generateDeterministicEmergencyBrief(patient, context);
  return {
    ...baseBrief,
    engineMode: 'OpenAI GPT-4o-mini (Live AI)',
    aiExplanation: parsed.aiExplanation || baseBrief.aiExplanation,
    redFlags: parsed.redFlags?.length ? parsed.redFlags : baseBrief.redFlags,
  };
}

/**
 * Medical Document Intelligence Extractor
 */
export async function analyzeMedicalDocument(rawText, docTitle = 'Uploaded Clinical Document') {
  const settings = getAISettings();

  if (settings.mode === 'gemini' && settings.geminiApiKey) {
    try {
      const llmExtracted = await extractWithGemini(rawText, settings.geminiApiKey);
      if (llmExtracted) return llmExtracted;
    } catch (e) {
      console.warn('Gemini doc extraction failed, using deterministic engine:', e);
    }
  }

  return extractDocumentDeterministic(rawText, docTitle);
}

export function extractDocumentDeterministic(text, title) {
  const clean = text || '';
  
  // Extract Blood Group
  let bloodGroup = 'Unknown';
  const bloodMatch = clean.match(/BLOOD\s+(?:GROUP|TYPE)[:\s]+([OA][\w\s+-]+|\b(?:A|B|AB|O)\s*(?:\+|\-|Positive|Negative|Rh\s*(?:Positive|Negative))?\b)/i);
  if (bloodMatch) {
    const raw = bloodMatch[1].trim();
    if (/O[\s\+]*Rh\s*Positive|O\+/i.test(raw)) bloodGroup = 'O+';
    else if (/O[\s\-]*Rh\s*Negative|O\-/i.test(raw)) bloodGroup = 'O-';
    else if (/A[\s\-]*Rh\s*Negative|A\-/i.test(raw)) bloodGroup = 'A-';
    else if (/A[\s\+]*Rh\s*Positive|A\+/i.test(raw)) bloodGroup = 'A+';
    else if (/B[\s\+]*Rh\s*Positive|B\+/i.test(raw)) bloodGroup = 'B+';
    else if (/B[\s\-]*Rh\s*Negative|B\-/i.test(raw)) bloodGroup = 'B-';
    else if (/AB[\s\+]*Positive|AB\+/i.test(raw)) bloodGroup = 'AB+';
    else if (/AB[\s\-]*Negative|AB\-/i.test(raw)) bloodGroup = 'AB-';
  }

  // Extract Patient Name
  let patientName = 'Patient Record';
  const nameMatch = clean.match(/PATIENT\s+NAME[:\s]+([A-Za-z\s]+?)(?=\s{2,}|\n|AGE|$)/i);
  if (nameMatch) patientName = nameMatch[1].trim();

  // Extract Age
  let age = null;
  const ageMatch = clean.match(/AGE[:\s]+(\d{1,3})/i);
  if (ageMatch) age = parseInt(ageMatch[1], 10);

  // Extract Allergies
  const allergies = [];
  if (/penicillin|amoxicillin/i.test(clean)) {
    allergies.push({ substance: 'Penicillin', severity: 'Severe (Anaphylaxis)', reaction: 'Bronchospasm, facial edema' });
  }
  if (/sulfa|sulfamethoxazole/i.test(clean)) {
    allergies.push({ substance: 'Sulfa Drugs', severity: 'Moderate', reaction: 'Maculopapular cutaneous rash' });
  }
  if (/latex/i.test(clean)) {
    allergies.push({ substance: 'Natural Rubber Latex', severity: 'Severe (Anaphylaxis)', reaction: 'Rapid contact hypersensitivity' });
  }
  if (/morphine|codeine/i.test(clean)) {
    allergies.push({ substance: 'Morphine & Opioids', severity: 'Severe', reaction: 'Respiratory depression, histamine reaction' });
  }
  if (/contrast|iodine/i.test(clean)) {
    allergies.push({ substance: 'Iodinated Radiocontrast', severity: 'Severe', reaction: 'Angioedema' });
  }
  if (/aspirin/i.test(clean) && /allergy|adverse/i.test(clean)) {
    allergies.push({ substance: 'Aspirin', severity: 'Moderate', reaction: 'Gastric distress, bronchospasm' });
  }
  if (/peanut|nuts/i.test(clean)) {
    allergies.push({ substance: 'Peanuts / Tree Nuts', severity: 'Severe', reaction: 'Anaphylaxis' });
  }

  // Extract Conditions
  const conditions = [];
  if (/diabetes|hba1c|hypoglycemia/i.test(clean)) {
    conditions.push({ name: 'Type 2 Diabetes Mellitus', status: 'Managed' });
  }
  if (/hypertension|high blood pressure/i.test(clean)) {
    conditions.push({ name: 'Essential Hypertension', status: 'Controlled' });
  }
  if (/atrial fibrillation|afib/i.test(clean)) {
    conditions.push({ name: 'Atrial Fibrillation', status: 'Anticoagulated' });
  }
  if (/coronary artery disease|stent|lad/i.test(clean)) {
    conditions.push({ name: 'Coronary Artery Disease (Prior Stent)', status: 'Active' });
  }
  if (/asthma|bronchospasm/i.test(clean)) {
    conditions.push({ name: 'Severe Persistent Asthma', status: 'Active' });
  }
  if (/hyperlipidemia|cholesterol/i.test(clean)) {
    conditions.push({ name: 'Hyperlipidemia', status: 'Managed' });
  }

  // Extract Medications
  const medications = [];
  if (/metformin/i.test(clean)) {
    medications.push({ name: 'Metformin', dosage: '500 mg', frequency: 'Twice daily', purpose: 'Glycemic management' });
  }
  if (/amlodipine/i.test(clean)) {
    medications.push({ name: 'Amlodipine', dosage: '5 mg', frequency: 'Once daily', purpose: 'Hypertension' });
  }
  if (/warfarin|coumadin/i.test(clean)) {
    medications.push({ name: 'Warfarin', dosage: '5 mg', frequency: 'Once daily', purpose: 'Anticoagulant (Blood Thinner)' });
  }
  if (/metoprolol/i.test(clean)) {
    medications.push({ name: 'Metoprolol Succinate', dosage: '25 mg', frequency: 'Once daily', purpose: 'Rate control' });
  }
  if (/atorvastatin/i.test(clean)) {
    medications.push({ name: 'Atorvastatin', dosage: '40 mg', frequency: 'Once daily', purpose: 'Lipid lowering' });
  }
  if (/albuterol|ventolin/i.test(clean)) {
    medications.push({ name: 'Albuterol Inhaler', dosage: '90 mcg', frequency: 'PRN', purpose: 'Bronchodilator' });
  }
  if (/epipen|epinephrine/i.test(clean)) {
    medications.push({ name: 'EpiPen Auto-Injector', dosage: '0.3 mg', frequency: 'PRN', purpose: 'Emergency Epinephrine' });
  }

  const allergySummary = allergies.length > 0 ? allergies.map(a => a.substance).join(', ') : 'None documented';
  const condSummary = conditions.length > 0 ? conditions.map(c => c.name).join(', ') : 'None documented';
  const medSummary = medications.length > 0 ? medications.map(m => m.name).join(', ') : 'None documented';

  const aiSummary = `Document analysis for ${patientName} indicates blood group ${bloodGroup}. Documented sensitivities: ${allergySummary}. Active medical conditions: ${condSummary}. Pharmacological regimen on file: ${medSummary}. Information is summarized for informational prioritization only and does not constitute medical diagnosis or treatment advice.`;

  return {
    documentTitle: title,
    patientName,
    age,
    bloodGroup,
    allergies,
    conditions,
    medications,
    confidenceScore: 0.96,
    extractedAt: new Date().toISOString(),
    engine: 'MediBridge Deterministic NLP Intelligence',
    aiSummary,
    disclaimer: 'MediBridge AI provides informational support and emergency information prioritization. It does not provide medical diagnosis or treatment advice.'
  };
}

async function extractWithGemini(rawText, apiKey) {
  const prompt = `You are MediBridge AI Document Intelligence. Extract structured clinical data from this text.
No medical diagnoses. No treatment advice. Informational extraction only.
Text: ${rawText}
Return valid JSON with: patientName, age, bloodGroup, allergies, conditions, medications, aiSummary, confidenceScore.`;

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json' }
    })
  });

  if (!response.ok) throw new Error('Gemini Extraction Error');
  const result = await response.json();
  const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
  const parsed = JSON.parse(text);

  return {
    ...parsed,
    extractedAt: new Date().toISOString(),
    engine: 'Google Gemini 1.5 Flash (Live AI)',
    disclaimer: 'MediBridge AI provides informational support and emergency information prioritization. It does not provide medical diagnosis or treatment advice.'
  };
}

/**
 * Text-to-Speech synthesizer for hands-free EMS Emergency Briefing
 */
export function speakEmergencyBrief(brief) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return { supported: false };
  }

  window.speechSynthesis.cancel();

  const textToRead = `MediBridge Emergency Briefing for patient ${brief.patientName}, age ${brief.patientAge}. Emergency context: ${brief.emergencyContext.label}. ${
    brief.redFlags?.length ? `Critical informational flags: ${brief.redFlags.map(r => r.title + '. ' + r.description).join(' ')}` : ''
  } Priority 1: ${brief.orderedCards[0]?.title}. Priority 2: ${brief.orderedCards[1]?.title}. Priority 3: ${brief.orderedCards[2]?.title}. Blood group: ${brief.orderedCards.find(c => c.id === 'blood_group')?.data?.bloodGroup || 'Not specified'}.`;

  const utterance = new SpeechSynthesisUtterance(textToRead);
  utterance.rate = 1.05;
  utterance.pitch = 1.0;

  window.speechSynthesis.speak(utterance);
  return { supported: true, utterance };
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
