/**
 * Synthetic Sample Medical Documents for Document Intelligence Demonstration
 */

export const SAMPLE_DOCUMENTS = [
  {
    id: "DOC-2026-081",
    title: "City General Hospital - ER Discharge Summary",
    patientName: "Aarav Kumar",
    patientId: "MB-89241",
    documentType: "Hospital Discharge Summary",
    date: "2026-07-14",
    hospital: "City General Hospital - Dept of Emergency Medicine",
    physician: "Dr. Vikram Sethi, MD (Emergency Medicine)",
    fileSize: "142 KB",
    rawText: `========================================================================
CITY GENERAL HOSPITAL - DEPARTMENT OF EMERGENCY MEDICINE
CLINICAL DISCHARGE SUMMARY & TRIAGE NOTE
========================================================================
PATIENT NAME: Aarav Kumar                 AGE: 32           SEX: Male
PATIENT ID: MB-89241                     DATE OF ADMISSION: 2026-07-14
BLOOD GROUP: O Rh Positive (O+)          DISCHARGE DATE: 2026-07-15

CHIEF COMPLAINT:
Acute diaphoresis, lightheadedness, and shakiness following missed afternoon meal.

PRIMARY DIAGNOSIS:
1. Symptomatic Hypoglycemia secondary to oral hypoglycemic agent (Metformin) and prolonged fasting.
2. Essential Hypertension (well-controlled).
3. Type 2 Diabetes Mellitus (HbA1c 6.8%).

CRITICAL ALLERGIES & ADVERSE DRUG REACTIONS:
- PENICILLIN (SEVERE - ANAPHYLAXIS): Patient developed laryngeal edema and severe urticaria after Amoxicillin in 2018. Strictly avoid Penicillin derivatives and beta-lactamase inhibitors.
- SULFA DRUGS (MODERATE): Maculopapular rash.

CURRENT DISCHARGE MEDICATIONS:
1. Metformin HCl 500 mg PO BID with meals (Morning & Evening).
2. Amlodipine Besylate 5 mg PO Once Daily (Morning).

EMERGENCY PROTOCOL / CLINICAL NOTES:
- In the event of altered mental status, first responders must immediately check capillary blood glucose via fingerstick.
- Strict avoidance of Penicillin-class antibiotics.
- Emergency Contact on File: Priya Kumar (Wife) - Tel: +91 90000 00000.

DISCHARGE DISPOSITION:
Discharged home in stable, alert condition. Patient educated on carrying rapid-acting glucose tablets and wearing Medic-Alert bracelet.

Attending Physician: Dr. Vikram Sethi, MD, FACEP
License No: MED-IN-98421
========================================================================`,
    extractedData: {
      patientName: "Aarav Kumar",
      age: 32,
      bloodGroup: "O+",
      allergies: [
        { substance: "Penicillin", severity: "Severe (Anaphylaxis)", reaction: "Laryngeal edema, urticaria" },
        { substance: "Sulfa Drugs", severity: "Moderate", reaction: "Maculopapular rash" }
      ],
      conditions: [
        { name: "Type 2 Diabetes Mellitus", status: "Managed" },
        { name: "Essential Hypertension", status: "Controlled" }
      ],
      medications: [
        { name: "Metformin", dosage: "500 mg", frequency: "Twice daily" },
        { name: "Amlodipine", dosage: "5 mg", frequency: "Once daily" }
      ],
      emergencyNotes: "Hypoglycemia risk during prolonged fasting or trauma. Check capillary blood glucose immediately in altered consciousness.",
      emergencyContact: "Priya Kumar (Wife) - +91 90000 00000",
      confidenceScore: 0.98
    },
    aiSummary: "The document is an Emergency Department Discharge Summary for Aarav Kumar (32M, Blood Group O+). Key findings indicate a confirmed severe Penicillin allergy (anaphylactic risk) and moderate Sulfa allergy. The patient manages Type 2 Diabetes on Metformin 500mg BID and Hypertension on Amlodipine 5mg QD. During any emergency with altered mental state, first responders are directed to prioritize immediate capillary glucose evaluation."
  },
  {
    id: "DOC-2026-044",
    title: "St. Jude Heart Institute - Cardiology Progress Note",
    patientName: "Sarah Jenkins",
    patientId: "MB-44109",
    documentType: "Cardiology Clinical Note",
    date: "2026-06-02",
    hospital: "St. Jude Cardiovascular Institute",
    physician: "Dr. Catherine Howard, MD, FACC",
    fileSize: "186 KB",
    rawText: `========================================================================
ST. JUDE CARDIOVASCULAR INSTITUTE
OUTPATIENT CARDIOLOGY PROGRESS & ANTICOAGULATION RECORD
========================================================================
PATIENT NAME: Sarah Jenkins               AGE: 58           SEX: Female
RECORD ID: MB-44109                      DATE OF VISIT: 2026-06-02
BLOOD TYPE: A Rh Negative (A-)           TARGET INR: 2.0 - 3.0 (Current: 2.4)

DIAGNOSES:
1. Paroxysmal Atrial Fibrillation (CHA2DS2-VASc Score: 3)
2. Coronary Artery Disease with prior Drug-Eluting Stent in LAD (2022)
3. Hyperlipidemia

ALLERGIC REACTIONS:
- IODINATED RADIOCONTRAST (SEVERE): Previous severe angioedema during CT coronarography. Requires oral steroid/antihistamine prophylaxis if contrast is mandated.
- ASPIRIN (MODERATE): Dyspepsia and wheezing at high doses.

CURRENT DRUG REGIMEN:
- Warfarin (Coumadin) 5 mg PO Once Daily at 18:00 (Anticoagulant)
- Metoprolol Succinate 25 mg PO Once Daily (Beta Blocker)
- Atorvastatin 40 mg PO QHS (Lipid Lowering)

EMERGENCY FIRST RESPONDER ADVISORY:
- PATIENT IS FULLY ANTICOAGULATED: Major trauma or closed head injury poses immediate risk of life-threatening hemorrhage.
- Notify trauma team for urgent reversal (4-factor PCC / Vitamin K) if intracranial or cavitary bleed is suspected.
- Has cardiac stent in LAD artery.

Emergency Contact: Robert Jenkins (Husband) - Tel: +1 (555) 019-2834
========================================================================`,
    extractedData: {
      patientName: "Sarah Jenkins",
      age: 58,
      bloodGroup: "A-",
      allergies: [
        { substance: "Iodinated Radiocontrast", severity: "Severe", reaction: "Severe angioedema" },
        { substance: "Aspirin", severity: "Moderate", reaction: "Dyspepsia, wheezing" }
      ],
      conditions: [
        { name: "Coronary Artery Disease (LAD Stent 2022)", status: "Active" },
        { name: "Atrial Fibrillation", status: "Anticoagulated" },
        { name: "Hyperlipidemia", status: "Managed" }
      ],
      medications: [
        { name: "Warfarin", dosage: "5 mg", frequency: "Once daily" },
        { name: "Metoprolol Succinate", dosage: "25 mg", frequency: "Once daily" },
        { name: "Atorvastatin", dosage: "40 mg", frequency: "Once daily at bedtime" }
      ],
      emergencyNotes: "CRITICAL: Patient on active Warfarin anticoagulant therapy. Severe hemorrhage risk in trauma.",
      emergencyContact: "Robert Jenkins (Husband) - +1 (555) 019-2834",
      confidenceScore: 0.97
    },
    aiSummary: "Cardiology progress note for Sarah Jenkins (58F, Blood Group A-). Highlights critical therapeutic anticoagulation on Warfarin 5mg daily for Atrial Fibrillation with a history of LAD coronary stenting. Severe allergy to iodinated contrast agents. In traumatic emergencies, priority action involves monitoring for internal bleeding and rapid consideration of anticoagulant reversal."
  },
  {
    id: "DOC-2026-012",
    title: "Metro Immunology - Diagnostic Allergy & Pulmonary Record",
    patientName: "David Chen",
    patientId: "MB-12093",
    documentType: "Immunology & Allergy Panel",
    date: "2026-05-18",
    hospital: "Metro Immunology & Respiratory Health Center",
    physician: "Dr. Alan Grant, MD (Allergy & Immunology)",
    fileSize: "160 KB",
    rawText: `========================================================================
METRO IMMUNOLOGY & RESPIRATORY HEALTH CENTER
COMPREHENSIVE ALLERGEN SENSITIVITY & ASTHMA ACTION PLAN
========================================================================
PATIENT NAME: David Chen                  AGE: 24           SEX: Male
PATIENT ID: MB-12093                     DATE OF ASSESSMENT: 2026-05-18
BLOOD GROUP: B Rh Positive (B+)          PEAK EXPIRATORY FLOW: 420 L/min

CRITICAL ALLERGEN PROFILE (IgE Confirmed):
1. NATURAL RUBBER LATEX (EXTREME - CLASS V): Strict Latex-Free environment required. Contact with latex medical gloves or catheters causes rapid anaphylaxis.
2. MORPHINE & CODEINE (SEVERE): Causes intense systemic histamine release, bronchoconstriction, and respiratory collapse.
3. PEANUTS & TREE NUTS (SEVERE): Anaphylaxis.

CHRONIC RESPIRATORY CONDITION:
- Severe Persistent Asthma with frequent nocturnal awakenings and exercise exacerbations.

CURRENT MEDICATIONS:
- EpiPen Auto-Injector 0.3 mg IM PRN Anaphylaxis (Patient carries 2 devices).
- Albuterol Sulfate Inhalation Aerosol 90 mcg (2 puffs Q4-6H PRN).
- Fluticasone/Salmeterol 250/50 mcg Diskus (1 puff BID).

FIRST RESPONDER DIRECTIVE:
- ALL RESCUE GEAR, GLOVES, BAG-VALVE MASKS, AND I.V. TUBING MUST BE 100% LATEX-FREE.
- DO NOT USE MORPHINE FOR ANALGESIA; USE NON-OPIOID OR FENTANYL AS DIRECTED.
- Emergency Contact: Mei Chen (Mother) - Tel: +1 (555) 014-9921.
========================================================================`,
    extractedData: {
      patientName: "David Chen",
      age: 24,
      bloodGroup: "B+",
      allergies: [
        { substance: "Latex (Natural Rubber)", severity: "Severe (Anaphylaxis)", reaction: "Rapid anaphylaxis, bronchospasm" },
        { substance: "Morphine & Codeine", severity: "Severe", reaction: "Respiratory collapse, histamine release" },
        { substance: "Peanuts & Tree Nuts", severity: "Severe", reaction: "Anaphylaxis" }
      ],
      conditions: [
        { name: "Severe Persistent Asthma", status: "Active" }
      ],
      medications: [
        { name: "EpiPen Auto-Injector", dosage: "0.3 mg", frequency: "PRN Anaphylaxis" },
        { name: "Albuterol Inhaler", dosage: "90 mcg", frequency: "PRN" },
        { name: "Fluticasone/Salmeterol", dosage: "250/50 mcg", frequency: "Twice daily" }
      ],
      emergencyNotes: "MANDATORY LATEX-FREE PROTOCOL. Strict avoidance of Morphine. Carries EpiPen for anaphylaxis.",
      emergencyContact: "Mei Chen (Mother) - +1 (555) 014-9921",
      confidenceScore: 0.99
    },
    aiSummary: "Immunology diagnostic record for David Chen (24M, Blood Group B+). Outlines life-threatening sensitivities to Latex and Morphine, alongside Severe Persistent Asthma. All medical procedures and emergency responder contact must utilize strict non-latex equipment and avoid Morphine-based analgesics."
  }
];
