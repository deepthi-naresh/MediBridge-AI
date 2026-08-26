/**
 * Synthetic Demo Patient Profiles for MediBridge AI
 * All data in this file is strictly synthetic and generated for demonstration purposes.
 * Informational support only - no medical advice or treatment instructions.
 */

export const MOCK_PATIENTS = [
  {
    id: "MB-89241",
    name: "Aarav Kumar",
    age: 32,
    gender: "Male",
    bloodGroup: "O+",
    isSynthetic: true,
    allergies: [
      {
        substance: "Penicillin",
        severity: "Severe (Anaphylaxis)",
        reaction: "Severe hypersensitivity with bronchospasm and facial edema",
        informationalFlag: "Penicillin allergy recorded on profile — vital informational context for the attending healthcare team."
      },
      {
        substance: "Sulfa Drugs",
        severity: "Moderate",
        reaction: "Maculopapular cutaneous rash",
        informationalFlag: "Sulfa sensitivity documented in patient history."
      }
    ],
    conditions: [
      {
        name: "Type 2 Diabetes Mellitus",
        diagnosed: "2021",
        status: "Managed",
        clinicalNote: "History of diabetes recorded. Context for evaluating metabolic baseline and blood glucose levels."
      },
      {
        name: "Essential Hypertension",
        diagnosed: "2023",
        status: "Controlled",
        clinicalNote: "Documented history of managed high blood pressure on record."
      }
    ],
    medications: [
      {
        name: "Metformin",
        dosage: "500 mg",
        frequency: "Twice daily with meals",
        purpose: "Glycemic management (Diabetes)",
        isHighRisk: true,
        riskNote: "Active oral hypoglycemic medication recorded in profile."
      },
      {
        name: "Amlodipine",
        dosage: "5 mg",
        frequency: "Once daily in morning",
        purpose: "Blood pressure management",
        isHighRisk: false,
        riskNote: "Calcium channel blocker recorded on daily regimen."
      }
    ],
    emergencyContacts: [
      {
        name: "Priya Kumar",
        relationship: "Spouse",
        phone: "+91 90000 00000",
        isPrimary: true
      },
      {
        name: "Dr. Rajesh Sharma",
        relationship: "Primary Care Physician",
        phone: "+91 98765 43210",
        isPrimary: false
      }
    ],
    emergencyNotes: "Carries Medic-Alert bracelet for recorded Penicillin allergy. History of Type 2 Diabetes on file for responder context. No prior surgical procedures recorded.",
    vitalBaseline: {
      bp: "128/82 mmHg",
      heartRate: "72 bpm",
      spO2: "99%",
      bloodSugarFasting: "108 mg/dL"
    },
    organDonor: true,
    weightKg: 74,
    heightCm: 176,
    lastUpdated: "2026-08-20"
  },
  {
    id: "MB-44109",
    name: "Sarah Jenkins",
    age: 58,
    gender: "Female",
    bloodGroup: "A-",
    isSynthetic: true,
    allergies: [
      {
        substance: "Iodinated Contrast Dye",
        severity: "Severe",
        reaction: "Angioedema and acute hypersensitivity",
        informationalFlag: "Radiocontrast hypersensitivity documented in clinical history."
      },
      {
        substance: "Aspirin (High dose)",
        severity: "Moderate",
        reaction: "Gastric irritation and bronchospasm",
        informationalFlag: "Aspirin sensitivity noted on record."
      }
    ],
    conditions: [
      {
        name: "Coronary Artery Disease (CAD)",
        diagnosed: "2022",
        status: "Active",
        clinicalNote: "Drug-eluting stent placed in Left Anterior Descending (LAD) artery in Nov 2022 recorded."
      },
      {
        name: "Atrial Fibrillation (Paroxysmal)",
        diagnosed: "2023",
        status: "Anticoagulated",
        clinicalNote: "Cardiac arrhythmia history documented."
      }
    ],
    medications: [
      {
        name: "Warfarin",
        dosage: "5 mg",
        frequency: "Once daily (evening)",
        purpose: "Anticoagulant (Blood Thinner)",
        isHighRisk: true,
        riskNote: "Active prescription anticoagulant therapy recorded on profile — relevant context for assessing bleeding risk."
      },
      {
        name: "Metoprolol Succinate",
        dosage: "25 mg",
        frequency: "Once daily",
        purpose: "Rate control & cardioprotection",
        isHighRisk: false,
        riskNote: "Beta-blocker recorded on daily regimen."
      },
      {
        name: "Atorvastatin",
        dosage: "40 mg",
        frequency: "Once daily at bedtime",
        purpose: "Lipid lowering",
        isHighRisk: false,
        riskNote: "Statin therapy recorded."
      }
    ],
    emergencyContacts: [
      {
        name: "Robert Jenkins",
        relationship: "Spouse",
        phone: "+1 (555) 019-2834",
        isPrimary: true
      },
      {
        name: "Dr. Catherine Howard",
        relationship: "Cardiologist (St. Jude Heart Inst.)",
        phone: "+1 (555) 019-7700",
        isPrimary: false
      }
    ],
    emergencyNotes: "Active Warfarin anticoagulation therapy recorded. Cardiac stent present in LAD artery (placed 2022).",
    vitalBaseline: {
      bp: "135/88 mmHg",
      heartRate: "68 bpm",
      spO2: "97%",
      bloodSugarFasting: "94 mg/dL"
    },
    organDonor: false,
    weightKg: 68,
    heightCm: 165,
    lastUpdated: "2026-08-15"
  },
  {
    id: "MB-12093",
    name: "David Chen",
    age: 24,
    gender: "Male",
    bloodGroup: "B+",
    isSynthetic: true,
    allergies: [
      {
        substance: "Natural Rubber Latex",
        severity: "Severe (Anaphylaxis)",
        reaction: "Rapid contact hypersensitivity and bronchospasm",
        informationalFlag: "Severe Latex allergy recorded — relevant context for medical equipment and material selection."
      },
      {
        substance: "Morphine & Opioid derivatives",
        severity: "Severe",
        reaction: "Profound respiratory depression and systemic histamine reaction",
        informationalFlag: "Morphine adverse reaction documented in medical history."
      },
      {
        substance: "Peanuts & Tree Nuts",
        severity: "Severe",
        reaction: "Anaphylaxis",
        informationalFlag: "Severe food allergy recorded. Patient carries prescribed EpiPen."
      }
    ],
    conditions: [
      {
        name: "Severe Persistent Asthma",
        diagnosed: "2010",
        status: "Active",
        clinicalNote: "Chronic respiratory condition recorded on profile."
      }
    ],
    medications: [
      {
        name: "Albuterol Inhaler",
        dosage: "90 mcg",
        frequency: "PRN as needed",
        purpose: "Rescue Bronchodilator",
        isHighRisk: false,
        riskNote: "Prescribed inhaler recorded on profile."
      },
      {
        name: "Fluticasone / Salmeterol",
        dosage: "250/50 mcg",
        frequency: "Twice daily",
        purpose: "Maintenance asthma management",
        isHighRisk: false,
        riskNote: "Inhaled maintenance therapy recorded."
      },
      {
        name: "EpiPen Auto-Injector",
        dosage: "0.3 mg",
        frequency: "PRN for Anaphylaxis",
        purpose: "Emergency Epinephrine",
        isHighRisk: true,
        riskNote: "Patient carries prescribed auto-injector for severe allergen exposure."
      }
    ],
    emergencyContacts: [
      {
        name: "Mei Chen",
        relationship: "Mother",
        phone: "+1 (555) 014-9921",
        isPrimary: true
      },
      {
        name: "Dr. Alan Grant",
        relationship: "Pulmonologist",
        phone: "+1 (555) 014-3320",
        isPrimary: false
      }
    ],
    emergencyNotes: "Severe Latex and Morphine sensitivities recorded on profile. Chronic asthma history documented. Patient carries prescribed EpiPen.",
    vitalBaseline: {
      bp: "120/78 mmHg",
      heartRate: "76 bpm",
      spO2: "96%",
      bloodSugarFasting: "88 mg/dL"
    },
    organDonor: true,
    weightKg: 70,
    heightCm: 180,
    lastUpdated: "2026-08-22"
  }
];

export const PRIMARY_DEMO_PATIENT = MOCK_PATIENTS[0]; // Aarav Kumar
