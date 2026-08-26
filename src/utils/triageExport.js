/**
 * Utility for exporting and printing Emergency Triage Sheets
 */

export function printEmergencyTriageSheet(brief) {
  if (typeof window === 'undefined') return;
  window.print();
}

export function generateTriagePlainText(brief) {
  if (!brief) return '';

  return `
========================================================================
           MEDIBRIDGE AI - EMERGENCY INTELLIGENCE BRIEF
========================================================================
EMERGENCY CONTEXT: ${brief.emergencyContext?.label?.toUpperCase()}
PATIENT NAME:      ${brief.patientName}
PATIENT ID:        ${brief.patientId}
AGE / GENDER:      ${brief.patientAge} YRS / ${brief.patientGender}
GENERATED AT:      ${new Date(brief.generatedAt).toLocaleString()}
ENGINE MODE:       ${brief.engineMode}
PRIORITY INDEX:    ${brief.priorityIndex}
========================================================================

--- RED FLAG & CONTRAINDICATION WARNINGS ---
${brief.redFlags?.length > 0 
  ? brief.redFlags.map((r, i) => `[${r.severity}] ${r.title}\n  - Reason: ${r.description}\n  - EMS Action: ${r.action}`).join('\n\n')
  : 'No immediate critical drug contraindications flagged.'
}

--- DYNAMICALLY PRIORITIZED CLINICAL INFORMATION ---
${brief.orderedCards?.map(card => `
[PRIORITY ${card.rank}] ${card.title.toUpperCase()} (${card.urgency})
Clinical Reason: ${card.rationale}
Details:
${formatCardData(card.id, card.data)}
`).join('\n------------------------------------------------------------------------\n')}

--- AI CLINICAL REASONING ---
${brief.aiExplanation}

========================================================================
SAFETY DISCLAIMER:
MediBridge AI provides informational support and emergency information 
prioritization. It does not provide medical diagnosis or treatment advice.
========================================================================
`.trim();
}

function formatCardData(id, data) {
  if (!data) return 'No data available.';
  switch (id) {
    case 'blood_group':
      return `  - Blood Group: ${data.bloodGroup || 'Unknown'}\n  - Compatibility Status: ${data.universalDonorStatus || 'N/A'}\n  - Organ Donor: ${data.organDonor || 'N/A'}`;
    case 'allergies':
      if (!data.allergies?.length) return '  - No documented allergies.';
      return data.allergies.map(a => `  - ${a.substance} [${a.severity}]: ${a.reaction || 'Reaction not specified'}`).join('\n');
    case 'medications':
      if (!data.medications?.length) return '  - No active medications.';
      return data.medications.map(m => `  - ${m.name} ${m.dosage} (${m.frequency}) - Purpose: ${m.purpose}`).join('\n');
    case 'conditions':
      if (!data.conditions?.length) return '  - No recorded chronic conditions.';
      return data.conditions.map(c => `  - ${c.name} [Status: ${c.status || 'Active'}] ${c.clinicalNote ? `(${c.clinicalNote})` : ''}`).join('\n');
    case 'contacts':
      if (!data.emergencyContacts?.length) return '  - No emergency contacts registered.';
      return data.emergencyContacts.map(c => `  - ${c.name} (${c.relationship}): ${c.phone} ${c.isPrimary ? '[PRIMARY]' : ''}`).join('\n');
    default:
      return JSON.stringify(data, null, 2);
  }
}
