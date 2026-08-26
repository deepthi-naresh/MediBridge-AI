# 🏥 MediBridge AI

<div align="center">

<h3><strong>Critical medical information, intelligently available when every second matters.</strong></h3>

<p>
  <strong>An AI-powered emergency healthcare information prioritization and medical document intelligence prototype.</strong>
</p>

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4.21-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald?style=for-the-badge)](LICENSE)
[![Zero-Key Demo Active](https://img.shields.io/badge/Demo_Engine-100%25_Offline_Ready-cyan?style=for-the-badge)](#-dual-engine-architecture)

<br/>

<a href="#-hackathon-judge-quick-demo-2-minute-guide">Judge Quick Demo</a> •
<a href="#-project-at-a-glance">At a Glance</a> •
<a href="#-adaptive-emergency-intelligence-engine">Prioritization Engine</a> •
<a href="#-quick-start--local-installation">Run Locally</a> •
<a href="#-system-architecture">Architecture</a>

</div>

---

## ⚠️ Important Medical Safety & Prototype Positioning

> [!IMPORTANT]
> **MediBridge AI provides informational support and emergency information prioritization. It does not provide medical diagnosis or treatment advice.**
>
> - **Informational Prioritization Prototype:** MediBridge AI is designed to help organize and prioritize existing medical information for emergency responders and clinicians during acute triage.
> - **Non-Diagnostic Scope:** It does **not** diagnose medical conditions, prescribe pharmaceuticals, recommend clinical dosages, or replace licensed healthcare practitioners.
> - **Informational Flags Only:** All alerts and highlights produced by the application are structured strictly as informational flags based on available records.
> - **Synthetic Demonstration Data:** All patient records, physician names, identification codes, clinical discharge summaries, and medical scenarios are **100% synthetic**.
> - **Regulatory Status:** This software is a hackathon prototype. It has **not** undergone clinical trials, is **not** cleared as a medical device, and is **not** deployed within any hospital or emergency medical services (EMS) system.
> - **Privacy Notice:** Real Protected Health Information (PHI) must **never** be entered into this demonstration prototype.

---

## 📑 Table of Contents

- [Project at a Glance](#-project-at-a-glance)
- [Hackathon Judge Quick Demo (2-Minute Guide)](#-hackathon-judge-quick-demo-2-minute-guide)
- [Problem Statement](#-problem-statement)
- [The MediBridge AI Solution](#-the-medibridge-ai-solution)
- [Key Innovations](#-key-innovations)
- [Core Features](#-core-features)
- [Complete User Workflow](#-complete-user-workflow)
- [Adaptive Emergency Intelligence Engine](#-adaptive-emergency-intelligence-engine)
- [Emergency Contexts Supported](#-emergency-contexts-supported)
- [Medical Document Intelligence](#-medical-document-intelligence)
- [Emergency ID & Dynamic QR System](#-emergency-id--dynamic-qr-system)
- [Dual-Engine Architecture](#-dual-engine-architecture)
- [Technology Stack](#-technology-stack)
- [System Architecture](#-system-architecture)
- [Project Folder Structure](#-project-folder-structure)
- [How the Application Works](#-how-the-application-works)
- [Quick Start & Local Installation](#-quick-start--local-installation)
- [Production Build & Verification](#-production-build--verification)
- [Deploying to Vercel](#-deploying-to-vercel)
- [Connecting to GitHub](#-connecting-to-github)
- [Demo Walkthrough](#-demo-walkthrough)
- [Synthetic Demo Patients](#-synthetic-demo-patients)
- [Why It Matters / Hackathon Impact](#-why-it-matters--hackathon-impact)
- [Safety, Ethics & Privacy](#-safety-ethics--privacy)
- [Limitations](#-limitations)
- [Future Scope](#-future-scope)
- [Hackathon Submission Summary](#-hackathon-submission-summary)
- [License](#-license)

---

## ⚡ Project at a Glance

| Attribute | Details |
|---|---|
| **Project Name** | **MediBridge AI** |
| **Tagline** | *“Critical medical information, intelligently available when every second matters.”* |
| **Category** | Healthcare AI, Emergency Medical Informatics, Document Intelligence |
| **Core Problem** | Critical patient context is inaccessible or buried in lengthy clinical records during the "Golden Hour" of emergency triage. |
| **Solution** | Context-driven prioritization engine that dynamically re-ranks vital health records for first responders based on the crisis scenario. |
| **Target Users** | Paramedics, EMTs, Emergency Department clinicians, trauma teams, and patients managing chronic conditions. |
| **Key Innovation** | Adaptive Contextual Ranking (5 emergency scenarios), Red-Flag Informational Alerts, Document NLP Extraction, and Hands-Free Audio Briefings. |
| **Prototype Status** | Fully functional frontend prototype with zero-key offline demo engine, local persistence, and optional live LLM mode. |

---

## ⏱️ Hackathon Judge Quick Demo (2-Minute Guide)

If you are evaluating this project under tight time constraints, follow these steps to see the core innovations in under 2 minutes:

1. **Launch the Prototype:** Open `http://localhost:5173` (or the deployed Vercel link).
2. **Test Live Triage Simulator (Landing Page):** On the hero section, click the emergency scenario pills (**Road Accident**, **Unconscious Patient**, **Cardiac Emergency**, **Trauma**) to observe dynamic category re-ranking and clinical rationales in real time.
3. **Open Responder Portal:** Click the red **"Launch Responder Triage Portal"** button in the navbar.
4. **Search Demo Patient:** Select **"Aarav Kumar (MB-89241)"** and click **"Lookup Patient"**.
5. **Switch Emergency Contexts:**
   - Select **"Road Accident"** → Note that **Blood Group & Transfusion (#1)** and **Severe Allergies (#2)** are elevated.
   - Switch to **"Unconscious Patient"** → Note that **Documented Allergies (#1)** and **Metformin Medication Profile (#2)** are elevated to screen for anaphylaxis and metabolic hypoglycemia.
   - Switch to **"Cardiac Emergency"** → Note that **Cardiac History (#1)** and **Cardiovascular Regimens (#2)** are elevated.
6. **Test Hands-Free Audio Briefing:** Click **"Audio Brief"** in the action bar to hear the browser's native Web Speech API verbally synthesize the emergency summary.
7. **Test Document Intelligence:** Navigate to **"Document AI"** in the navbar, select the preloaded **"City General Hospital ER Discharge"**, click **"Run AI Document Intelligence Analysis"**, and click **"Sync to Active Profile"**.
8. **View Dynamic QR Pass:** Click the **"Digital QR Pass"** button on the Patient Dashboard to inspect the printable medical wallet card and live emergency URL link.

---

## 🚨 Problem Statement

During emergency medical events (vehicular trauma, acute coronary syndrome, severe allergic reactions, or unexpected loss of consciousness), first responders and emergency room personnel must make time-sensitive decisions within the first few minutes—often referred to as the **"Golden Hour"** of emergency care.

Emergency care teams consistently encounter four critical information bottlenecks:
1. **Unresponsive or Traumatized Patients:** Patients in altered mental states cannot communicate life-threatening drug sensitivities, active prescriptions, blood types, or emergency contacts.
2. **Dense, Unstructured Clinical Documentation:** Even when patient history exists, it is frequently stored in lengthy discharge summaries, multi-page PDFs, or fragmented records that cannot be scanned in seconds.
3. **Static Medical Tags Lack Context:** Traditional emergency cards or medical bracelets present static, alphabetical lists. They do not adapt based on whether the crisis is a high-velocity road collision or an acute myocardial infarction.
4. **Information Overload in High-Stress Environments:** In an emergency, search time leads to cognitive overload. First responders need the most scenario-relevant facts highlighted immediately.

---

## 💡 The MediBridge AI Solution

**MediBridge AI** transforms dense, fragmented health records into an immediate, context-prioritized clinical dossier tailored to the specific emergency scenario at hand.

The application functions as an intelligent triage information bridge:
- **Structures Core Medical Records:** Aggregates blood type, verified allergies, active prescriptions, comorbidities, baseline vitals, and next-of-kin contacts.
- **Processes Clinical Documents:** Employs client-side natural language processing (NLP) to extract structured clinical entities from medical discharge summaries and clinic consultation notes.
- **Dynamically Adapts to Emergency Contexts:** Evaluates the patient profile against 5 distinct crisis scenarios, automatically ranking the most critical data points at the top of the brief.
- **Highlights Critical Informational Flags:** Identifies documented sensitivities (e.g., Penicillin anaphylaxis, Latex allergies) and high-alert medications (e.g., Warfarin anticoagulants) as prominent warnings.
- **Enables Zero-Login First Responder Access:** Allows EMTs and emergency clinicians to scan a dynamic QR pass or search a unique Emergency ID without requiring patient login credentials.
- **Provides Multi-Modal Triage Tools:** Features audible speech synthesis for hands-free listening and formatted printable triage sheets for hospital handover.

---

## 🚀 Key Innovations

1. **Context-Aware Emergency Prioritization:** Dynamically reorganizes clinical information based on the active emergency scenario rather than presenting a static list.
2. **Medical Document Intelligence:** Client-side NLP pipeline extracts structured entities (blood type, allergies, medications, conditions) from clinical notes with 1-click profile synchronization.
3. **Critical Informational Flags:** Automatically surfaces documented high-risk sensitivities and anticoagulant therapies at the very top of the dossier.
4. **Zero-Login Emergency Access:** Dynamic QR codes and standardized Emergency IDs enable instant responder access while keeping general patient profile settings protected.
5. **Hands-Free Audio Triage:** Web Speech API integration speaks critical patient parameters aloud for paramedics in moving ambulances or active trauma bays.
6. **Zero-Dependency Offline Demo Engine:** Fully deterministic clinical intelligence engine that runs 100% offline with zero external API dependencies, guaranteeing predictable demonstration performance.

---

## ✨ Core Features

### 1. 🏥 Patient Health Dashboard
- Comprehensive overview card displaying patient demographics, blood group with Rh factor, and unique Emergency ID.
- **Emergency Readiness Score:** Real-time completion checklist evaluating profile completeness (blood group, allergies, medications, contacts, and attached records).
- Quick action shortcuts for profile editing, document analysis, QR card generation, and live triage simulation.

### 2. ✏️ Editable Medical Health Profile
- Reactive, validated form for managing patient legal name, age, biological sex, blood group (`O+`, `O-`, `A+`, `A-`, `B+`, `B-`, `AB+`, `AB-`), organ donor status, and baseline vitals.
- **Dynamic Item Managers:** Add, edit, or remove Allergies (with severity tagging: Mild, Moderate, Severe/Anaphylaxis), Medications (dosage, frequency, purpose, high-alert flags), Chronic Conditions (status and clinical notes), and Emergency Contacts (ICE designation).
- Instant local persistence with visual confirmation toasts.

### 3. 📄 Clinical Document Intelligence
- Upload text files or select from 3 preloaded realistic hospital discharge summaries.
- Automated entity extraction identifying blood type, allergies, medications, and conditions with confidence scores.
- Generates a structured, non-diagnostic AI medical summary.
- **1-Click Profile Synchronization:** Merge extracted clinical data directly into the active patient profile.

### 4. 📲 Emergency ID & Dynamic QR Pass
- Generates unique Emergency IDs for demo patients (`MB-89241`, `MB-44109`, `MB-12093`).
- Generates high-density SVG/Canvas QR codes pointing to live emergency triage dossiers (`/?page=emergency&id=MB-89241`) without hardcoded localhost URLs.
- **Printable Physical Wallet Pass:** Realistic emergency medical card preview with patient vitals, ICE contacts, and scannable QR.
- Downloadable high-res PNG QR codes and 1-click clipboard URL copying.

### 5. 🚨 First Responder Triage Portal
- Dedicated zero-login emergency interface for paramedics, EMTs, and ER clinicians.
- Lookup by Emergency ID or 1-click load preconfigured synthetic demonstration patients.
- Context selector supporting 5 crisis categories.
- Generates the **AI Emergency Intelligence Brief**.

### 6. 📊 AI Emergency Intelligence Brief
- **Priority Urgency Badges:** Clear visual hierarchy (`CRITICAL CONTEXT`, `HIGH PRIORITY`, `ADVISORY`, `STANDARD`).
- **Critical Profile Alerts:** Informational flags highlighting documented sensitivities (e.g., Penicillin, Latex, Morphine) and active blood thinners (e.g., Warfarin).
- **Dynamically Ordered Clinical Cards (Ranked 1 to 5):** Cards re-order in real time based on the active emergency scenario.
- **AI Prioritization Explanation:** Clear rationale explaining *why* information was ranked in that specific order for the scenario.
- **1-Tap Emergency Contact Dialing:** Direct `tel:` calling shortcuts for designated next of kin and primary physicians.

### 7. 🔊 Hands-Free EMS Audio Briefing
- Integrated with the native browser Web Speech API (`SpeechSynthesis`).
- Verbally synthesizes the emergency briefing (patient identity, critical flags, Priority 1-3 categories, and blood group) for paramedics operating in noisy EMS vehicles or active trauma bays.

### 8. 🖨️ Printable Emergency Triage Sheet
- Formatted clean print stylesheet and plain-text export designed for emergency medical paperwork and clinician handover.

---

## 🔄 Complete User Workflow

```mermaid
flowchart TD
    A["1. Landing Page & Live Simulator"] --> B["2. Patient Health Dashboard"]
    B --> C["3. Medical Profile Editor"]
    B --> D["4. Document Intelligence (Extract & Sync)"]
    B --> E["5. Emergency ID & Dynamic QR Pass"]
    E --> F["6. First Responder Portal"]
    F --> G["7. Emergency Context Selection"]
    G --> H["8. AI Emergency Intelligence Brief (Ranked 1 to 5)"]
    H --> I["9. Hands-Free Audio Briefing"]
    H --> J["10. Printable Triage Sheet"]
```

---

## 🧠 Adaptive Emergency Intelligence Engine

The core algorithmic component of MediBridge AI is its **Adaptive Context Prioritization Engine**. When an emergency context is selected, the engine evaluates available patient records through a clinical relevance matrix:

```
[ First Responder Selects Emergency Scenario (e.g. Road Accident) ]
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│ 1. Red-Flag Evaluation:                                     │
│    Scans documented allergies (Penicillin, Latex, Morphine) │
│    and high-alert therapies (Warfarin, Metformin).          │
│                                                             │
│ 2. Contextual Urgency Calculation:                          │
│    Applies clinical relevance weights to patient records.   │
│                                                             │
│ 3. Dynamic Dossier Ranking:                                 │
│    Re-orders categories into Priority 1 → 2 → 3 → 4 → 5.    │
│                                                             │
│ 4. Plain-English Prioritization Rationale:                  │
│    Generates an informational explanation of the ranking.   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
[ Output: AI Emergency Intelligence Brief ]
```

> **Note on Non-Diagnostic Positioning:** The prioritization engine organizes existing patient data for informational clarity. It does not provide diagnoses, predict clinical outcomes, or suggest clinical interventions.

---

## 🚦 Emergency Contexts Supported

| Emergency Context | Primary Clinical Focus | Priority #1 Category | Priority #2 Category | Priority #3 Category | Priority #4 & #5 Categories |
|---|---|---|---|---|---|
| **🚗 Road Accident** | Hemorrhage & Transfusion Readiness | **Blood Group & Compatibility** | Recorded Allergies & Sensitivities | Active Medications & Anticoagulants | Chronic Conditions & ICE Contacts |
| **⚡ Unconscious Patient** | Sensitivities & Metabolic Causes | **Documented Allergies (Anaphylaxis)** | Current Medications (Hypoglycemics) | Chronic Comorbidities (Diabetes/Epilepsy) | Blood Group & ICE Contacts |
| **❤️ Cardiac Emergency** | Cardiac History & Active Regimens | **Cardiac History, Stents & CAD** | Cardiovascular Medications | Recorded Sensitivities (Contrast/Aspirin) | Blood Group & Physician/ICE |
| **🛡️ Trauma / Major Injury** | Blood Typing & Material Safety | **Blood Group & Compatibility** | Allergies & Equipment Sensitivities (Latex) | Anticoagulants & Bleeding Profile | Chronic Conditions & ICE Contacts |
| **🌐 Other Emergency** | General Medical Crisis Triage | **Documented Allergies** | Active Medications | Known Medical Conditions | Blood Group & Emergency Contacts |

---

## 📑 Medical Document Intelligence

The document intelligence pipeline ingests unstructured clinical text and converts it into structured records:

```
┌───────────────────────────┐
│ Raw Clinical Document /   │
│ Sample Discharge Note     │
└─────────────┬─────────────┘
              ▼
┌───────────────────────────┐
│ Client-Side Text Parsing  │
│ (Regex & Keyword Matcher) │
└─────────────┬─────────────┘
              ▼
┌─────────────────────────────────────────────────────────┐
│ Structured Clinical Entity Extraction:                  │
│ • Blood Group (ABO & Rh Factor)                         │
│ • Allergies & Hypersensitivities with Severity Grading │
│ • Active Medications (Name, Dosage, Frequency, Purpose) │
│ • Documented Comorbidities & Status                     │
└─────────────┬───────────────────────────────────────────┘
              ▼
┌───────────────────────────┐
│ Non-Diagnostic Informational│
│ Clinical Summary          │
└─────────────┬─────────────┘
              ▼
┌───────────────────────────┐
│ 1-Click Profile           │
│ Synchronization           │
└───────────────────────────┘
```

- **Extraction Parameters:** Accurately extracts Blood Group (`O+`, `A-`, `B+`), drug sensitivities (`Penicillin`, `Sulfa`, `Morphine`, `Latex`), medication dosages (`Metformin 500mg`, `Warfarin 5mg`), and chronic conditions (`Diabetes`, `Hypertension`, `Atrial Fibrillation`).
- **Profile Synchronization:** Updates the active patient profile in `localStorage` with a single click.

---

## 📲 Emergency ID & Dynamic QR System

- **Zero-Login URL Parameterization:** The emergency route (`/?page=emergency&id=MB-89241`) allows emergency responders to access prioritized dossiers directly without patient credentials.
- **Client-Side QR Code Generation:** Generated dynamically using `qrcode.react` with high error correction (`Level H`).
- **Standardized Demo IDs:**
  - `MB-89241` (Aarav Kumar)
  - `MB-44109` (Sarah Jenkins)
  - `MB-12093` (David Chen)
- **Printable Medical Wallet Pass:** Provides a clean, printable wallet card format displaying patient identifiers, critical flags, emergency contacts, and the QR code.
- **Asset Export:** Responders or users can download high-resolution 400x400 PNG images of the QR pass.

---

## 🔌 Dual-Engine Architecture

To ensure zero downtime during hackathon evaluations while allowing optional exploration of generative AI, MediBridge AI implements a **Dual-Engine Architecture**:

```
                              ┌───────────────────────────────────┐
                              │       MediBridge AI Service       │
                              └─────────────────┬─────────────────┘
                                                │
                     ┌──────────────────────────┴──────────────────────────┐
                     ▼                                                     ▼
        ┌─────────────────────────┐                           ┌─────────────────────────┐
        │   MODE 1: DEMO ENGINE   │                           │   MODE 2: LIVE AI LLM   │
        │ (Deterministic Rules)   │                           │ (Google Gemini/OpenAI)  │
        ├─────────────────────────┤                           ├─────────────────────────┤
        │ • 100% Offline & Free   │                           │ • Optional Live API Key │
        │ • Zero API Keys Needed  │                           │ • Gemini 1.5 Flash REST │
        │ • Instant <5ms Response │                           │ • GPT-4o-mini REST      │
        │ • Zero Rate-Limit Risk  │                           │ • Client-Side Prototype │
        └─────────────────────────┘                           └─────────────────────────┘
```

1. **Mode 1: Demo Engine (Default - Recommended for Judges):**
   - Runs 100% client-side with zero external API calls.
   - Employs deterministic clinical NLP rules and structured priority matrices.
   - Requires **no API keys**, no backend, and no configuration.
2. **Mode 2: Live AI Mode (Optional Integration):**
   - Configurable via the in-app **AI Settings Modal** or environment variables (`VITE_GEMINI_API_KEY`, `VITE_OPENAI_API_KEY`).
   - Sends document text and patient data to Google Gemini or OpenAI endpoints for dynamic summarization.
   - **Frontend Security Note:** API keys entered in client-side prototypes are exposed to browser inspection. In production systems, all third-party AI keys must be stored in secure backend environments.

---

## 🛠️ Technology Stack

| Layer / Component | Technology | Purpose |
|---|---|---|
| **Core Framework** | React 18 (`react`, `react-dom`) | Component-based UI and reactive state management |
| **Build Tooling** | Vite 5 (`vite`, `@vitejs/plugin-react`) | Fast ES-module development and production bundling |
| **Language** | JavaScript (ES2022+) | Application logic, service layers, and NLP rules |
| **Styling & CSS** | Tailwind CSS 3, PostCSS, Autoprefixer | Custom medical tokens, responsive layouts, and glassmorphism |
| **Icons** | Lucide React (`lucide-react`) | Clean, accessible medical and interface iconography |
| **QR Code Engine** | `qrcode.react` | Client-side SVG and Canvas QR code generation |
| **Audio Synthesizer** | Browser Web Speech API | Native text-to-speech audio emergency briefings |
| **State Persistence** | Browser `localStorage` | Client-side data storage with custom event dispatching |
| **NLP Engine** | Client-Side Deterministic Parser | Regex and clinical taxonomy entity extraction |

---

## 🏛️ System Architecture

```mermaid
graph TD
    subgraph UI_Layer ["User Interface Layer"]
        LP["Landing Page & Live Simulator"]
        DB["Patient Dashboard & Readiness"]
        MP["Medical Profile Editor"]
        DP["Document Intelligence Page"]
        EA["Emergency Responder Portal"]
        AB["About & Prioritization Matrix"]
    end

    subgraph Service_Layer ["Service & Intelligence Core"]
        SS["Storage Service (LocalStorage)"]
        QR["QR Code & Wallet Pass Generator"]
        AI["Adaptive Intelligence Engine"]
        TTS["Web Speech Audio Synthesizer"]
        PE["Print & Triage Exporter"]
    end

    subgraph Data_Layer ["Synthetic Data Layer"]
        MOCK["Synthetic Demo Patients (3 Profiles)"]
        DOCS["Sample Clinical Discharge Summaries"]
    end

    LP --> AI
    DB --> SS
    MP --> SS
    DP --> AI
    AI --> SS
    EA --> AI
    EA --> TTS
    EA --> PE
    DB --> QR
    SS --> MOCK
    SS --> DOCS
```

---

## 📁 Project Folder Structure

```
medibridge-ai/
├── public/
│   └── favicon.svg                             # Medical heart-pulse vector favicon
├── src/
│   ├── components/
│   │   ├── AISettingsModal.jsx                 # AI engine configuration modal (Demo/Gemini/OpenAI)
│   │   ├── EmergencyContextSelector.jsx        # 5 Crisis scenario selector cards
│   │   ├── EmergencyIntelligenceBrief.jsx      # Prioritized cards, alerts, audio & print triggers
│   │   ├── Footer.jsx                          # Safety disclaimers & synthetic data attribution
│   │   ├── Navbar.jsx                          # Responsive nav, patient switcher & engine badge
│   │   ├── QRGeneratorModal.jsx                # Live QR pass & printable emergency wallet card
│   │   └── SafetyDisclaimerBanner.jsx          # Medical safety disclaimer banner
│   ├── data/
│   │   ├── mockPatients.js                     # Synthetic profiles: Aarav Kumar, Sarah Jenkins, David Chen
│   │   └── sampleDocuments.js                  # Synthetic clinical discharge and cardiology reports
│   ├── pages/
│   │   ├── AboutPage.jsx                       # Clinical prioritization matrix & architecture
│   │   ├── DashboardPage.jsx                   # Overview, blood group, readiness score & actions
│   │   ├── EmergencyAccessPage.jsx             # First responder triage portal & dynamic brief
│   │   ├── LandingPage.jsx                     # Hero, problem vs solution & live triage simulator
│   │   ├── MedicalDocumentsPage.jsx            # Document intelligence extraction & profile sync
│   │   └── MedicalProfilePage.jsx              # Reactive profile form with validation
│   ├── services/
│   │   ├── aiService.js                        # Context prioritization engine & document NLP
│   │   └── storageService.js                   # LocalStorage persistence & access logger
│   ├── utils/
│   │   └── triageExport.js                     # Printable emergency sheet & text formatter
│   ├── App.jsx                                 # Root application view router & modal coordinator
│   ├── index.css                               # Tailwind directives, custom scrollbars & print CSS
│   └── main.jsx                                # React application entrypoint
├── .env.example                                # Optional API key environment template
├── .gitignore                                  # Production git exclusion patterns
├── index.html                                  # HTML shell with Google Fonts
├── LICENSE                                     # MIT License
├── package.json                                # Project dependencies and build scripts
├── postcss.config.js                           # PostCSS configuration
├── tailwind.config.js                          # Custom medical and emergency theme tokens
├── vite.config.js                              # Vite build configuration
└── README.md                                   # Comprehensive Hackathon Documentation
```

---

## ⚡ How the Application Works

1. **Initialization:** On first load, `storageService.js` initializes `localStorage` with the synthetic demo patient dataset and sample clinical documents.
2. **Context Selection:** When an emergency context is selected in `EmergencyAccessPage.jsx`, `aiService.js` evaluates the patient profile against the clinical matrix.
3. **Critical Flag Generation:** The engine scans recorded allergies (Penicillin, Latex, Morphine) and medications (Warfarin, Metformin) to generate purely informational alert cards.
4. **Dynamic Card Re-Ranking:** Categories (`blood_group`, `allergies`, `medications`, `conditions`, `contacts`) are ordered from Priority 1 to 5 with corresponding plain-English rationales.
5. **Speech Synthesis:** Clicking *Audio Brief* triggers the browser's `SpeechSynthesis` engine to speak the summary aloud.
6. **Profile Synchronization:** When a user uploads a document in `MedicalDocumentsPage.jsx`, the deterministic parser extracts entities, and clicking *Sync to Active Profile* updates the patient in `localStorage`.

---

## 🚀 Quick Start & Local Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (Version 18 or higher)
- [npm](https://www.npmjs.com/) (Version 9 or higher)

### Steps to Run

1. **Clone the repository:**
   ```bash
   git clone https://github.com/<YOUR_GITHUB_USERNAME>/medibridge-ai.git
   cd medibridge-ai
   ```

2. **Install project dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```

4. **Open in Browser:**
   Navigate to `http://localhost:5173`.

---

## 📦 Production Build & Verification

To verify that the application compiles cleanly for production:

```bash
# Build production bundle
npm run build

# Preview production build locally
npm run preview
```

### Verified Build Output:
```
✓ 1611 modules transformed.
dist/index.html                   1.18 kB │ gzip:  0.62 kB
dist/assets/index-DPsSnmot.css   40.78 kB │ gzip:  7.29 kB
dist/assets/index-DAct639Q.js   343.61 kB │ gzip: 92.71 kB
✓ built in 5.38s
```

---

## 🌐 Deploying to Vercel

MediBridge AI is designed as a standalone client-side React + Vite web application that deploys to Vercel in seconds:

### Method 1: Deploy with Vercel CLI
```bash
npm install -g vercel
vercel
```

### Method 2: Deploy via Vercel Web Dashboard
1. Push your code to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your `medibridge-ai` repository.
4. Vercel automatically detects the **Vite** framework preset (`npm run build` → `dist`).
5. Click **"Deploy"**. Your application will be live immediately on your `.vercel.app` domain.

---

## 🐙 Connecting to GitHub

```bash
# 1. Initialize git repository (if not already initialized)
git init
git add .
git commit -m "feat: complete MediBridge AI emergency prioritization prototype"

# 2. Add remote repository and push to main
git branch -M main
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/medibridge-ai.git
git push -u origin main
```

---

## 🎬 Demo Walkthrough

Follow this step-by-step walkthrough to experience the complete MediBridge AI user journey:

1. **Open the Application:** Navigate to the home page to view the problem statement and design system.
2. **Interact with the Live Simulator:** Click on different emergency context tabs on the landing page to preview dynamic card re-ranking.
3. **Inspect the Patient Dashboard:** Click **"Dashboard"** in the navigation bar to review Aarav Kumar's health summary, blood group badge, and emergency readiness checklist.
4. **Switch Demo Patients:** Use the top navbar dropdown to switch to **Sarah Jenkins** (Cardiac case) or **David Chen** (Trauma/Latex allergy case).
5. **Edit the Health Profile:** Navigate to **"Medical Profile"** to test reactive form validation, add a new allergy or medication, and click **"Save Profile"**.
6. **Analyze Medical Documents:** Navigate to **"Document AI"**, select the **"St. Jude Cardiology Progress Note"**, click **"Run AI Document Intelligence Analysis"**, and review the extracted entities and non-diagnostic summary.
7. **Sync to Profile:** Click **"Sync to Active Profile"** to observe instant local persistence.
8. **Open First Responder Portal:** Click **"Emergency Portal"** in the navbar (or use the red top button).
9. **Select an Emergency Context:** Choose **"Cardiac Emergency"** and observe how Cardiac History (#1) and Cardioprotective Medications (#2) are prioritized.
10. **Test Audio Briefing:** Click **"Audio Brief"** to listen to the speech synthesizer.
11. **Test Print Triage Sheet:** Click **"Print Sheet"** to preview the formatted emergency triage sheet.
12. **Generate QR Access Pass:** Click **"Digital QR Pass"** on the dashboard to test download and copy actions.

---

## 👥 Synthetic Demo Patients

All clinical records included in this prototype are **100% synthetic demonstration profiles**:

| Demo Profile | Emergency ID | Age / Sex | Blood Group | Documented Sensitivities | Active Comorbidities | Active Pharmacological Regimen | Primary ICE Contact | Scenario Role |
|---|---|---|---|---|---|---|---|---|
| **Aarav Kumar** | `MB-89241` | 32 / M | **O+** | Penicillin (Severe Anaphylaxis), Sulfa | Type 2 Diabetes, Hypertension | Metformin 500mg BID, Amlodipine 5mg QD | Priya Kumar (`+91 90000 00000`) | Unconscious & Metabolic Triage |
| **Sarah Jenkins** | `MB-44109` | 58 / F | **A-** | Iodinated Contrast (Severe), Aspirin | Atrial Fibrillation, LAD Stent (2022) | Warfarin 5mg QD (Blood Thinner), Metoprolol | Robert Jenkins (`+1 555-019-2834`) | Cardiac & Anticoagulation Triage |
| **David Chen** | `MB-12093` | 24 / M | **B+** | Natural Rubber Latex (Extreme), Morphine | Severe Persistent Asthma | Albuterol Inhaler, EpiPen Auto-Injector | Mei Chen (`+1 555-014-9921`) | Trauma & Material Safety Triage |

---

## 🌍 Why It Matters / Hackathon Impact

In emergency healthcare, delay in obtaining critical patient context is a primary contributor to preventable complications.

MediBridge AI delivers impact by:
- **Reducing Information Retrieval Latency:** Replaces multi-minute document searches with instant, context-prioritized intelligence.
- **Improving Visibility of Documented High-Risk Context:** Surfaces life-threatening drug sensitivities and active anticoagulants at the very top of the briefing.
- **Adapting to the Crisis Scenario:** Filters out irrelevant comorbidities to focus strictly on what matters for the specific emergency.
- **Enhancing Operational Accessibility:** Provides hands-free audio briefings for EMTs in active transport and zero-login QR passes for rapid responder access.

*(Note: MediBridge AI is a software prototype and does not claim clinical outcome improvements without formal clinical validation studies.)*

---

## 🛡️ Safety, Ethics & Privacy

- **Informational Support Only:** MediBridge AI is strictly an informational tool. It does not provide medical diagnoses, treatment instructions, or dosage recommendations.
- **Non-Prescriptive Informational Phrasing:** Critical flags use informational language (e.g., *"Penicillin allergy recorded on profile — vital informational context for the attending healthcare team"*) rather than prescriptive instructions.
- **Client-Side Privacy Sandbox:** Demonstration data is stored exclusively in the browser's `localStorage`. No patient records are transmitted across unverified external servers.
- **No Real PHI:** Because this is a frontend prototype without production encryption or HIPAA-compliant backends, real patient health information must never be entered.
- **Prominent Disclaimers:** Visible safety notices are embedded across all views, headers, and exported sheets.

---

## ⚠️ Limitations

- **Prototype Status:** Developed as a hackathon proof-of-concept; not intended for real clinical deployment.
- **Synthetic Data:** Tested and evaluated exclusively on synthetic patient scenarios.
- **Deterministic Demo Parser:** Document extraction in Demo Mode relies on structured clinical regex and keyword matching rather than hospital-grade OCR.
- **No Direct EHR Integration:** Does not currently interface with live Epic, Cerner, or hospital HL7 feeds.
- **No Production Security:** Browser `localStorage` is used for demonstration convenience and does not provide production-grade healthcare security or access control.
- **Frontend AI Key Exposure:** In Live AI Mode, keys entered in the client browser are exposed to developer inspection tools.

---

## 🔮 Future Scope

- **FHIR & HL7 Standards Integration:** Build architectural connectors to ingest standardized clinical records from hospital Electronic Health Record (EHR) systems.
- **Secure Backend Infrastructure:** Implement HIPAA/GDPR-compliant cloud backends with end-to-end encryption, audit trails, and Role-Based Access Control (RBAC).
- **Offline Progressive Web App (PWA):** Enable Service Worker caching so first responders can access triage dossiers in zero-connectivity environments.
- **NFC & Wearable Emergency Passes:** Enable tap-to-read emergency data directly from smart medical alert bracelets and wearables.
- **Multi-Language EMS Translation:** Real-time translation of clinical emergency briefs into international languages for global disaster relief teams.
- **Clinical Validation Studies:** Formal usability and workflow validation studies in simulated emergency medical environments.

---

## 🏆 Hackathon Submission Summary

MediBridge AI demonstrates how modern web technologies and intelligent context-ranking can address the critical emergency healthcare information gap during the golden hour of triage.

By combining:
1. **Adaptive Emergency Prioritization** (5 distinct clinical scenarios)
2. **Clinical Document Intelligence** (structured entity extraction and non-diagnostic summaries)
3. **Zero-Login Emergency Access** (Dynamic QR passes and Emergency IDs)
4. **Hands-Free Audio Triage** (Browser Web Speech API synthesizer)
5. **A 100% Offline-Ready Demo Architecture** (zero API keys required to test every feature)

MediBridge AI delivers a complete, polished, and deployment-ready hackathon prototype that demonstrates how AI and intelligent design can support healthcare professionals when every second matters.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

<div align="center">

**MediBridge AI** • Built with ❤️ for Healthcare AI Innovation • Licensed under [MIT](LICENSE)

</div>
