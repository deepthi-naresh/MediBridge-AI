# 🏥 MediBridge AI

> **“Critical medical information, intelligently available when every second matters.”**

[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC.svg)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 🚨 Critical Safety & Positioning Disclaimer

> **“MediBridge AI provides informational support and emergency information prioritization. It does not provide medical diagnosis or treatment advice.”**
>
> MediBridge AI is an emergency information organization and clinical context prioritization prototype. It is designed to assist first responders and clinicians by organizing and ranking existing patient data during critical triage situations. It does not replace professional medical judgment.

---

## 🌟 Overview & Problem Statement

During emergency scenarios (road accidents, unconscious episodes, acute trauma, or cardiac emergencies), first responders operate in an information vacuum. Even when patient records exist, they are often buried inside dense multi-page PDFs or hospital notes that cannot be scanned in the fast-paced "Golden Hour" of triage.

**MediBridge AI** bridges this gap by:
1. **Digitizing & Structuring Health Records:** Organizing blood types, severe allergies, medications, and conditions into an instant digital pass.
2. **Clinical Document Intelligence:** Extracting structured entities and non-diagnostic summaries from discharge summaries and EHR notes.
3. **Dynamic Context-Driven Prioritization:** Re-ranking medical data in real time based on the specific emergency scenario (e.g., Road Accident vs. Unconscious vs. Cardiac vs. Trauma).
4. **Red-Flag Contraindication Warnings:** Automatically flagging critical drug allergies (e.g., Penicillin anaphylaxis) and high-risk medications (e.g., Warfarin anticoagulants).
5. **Zero-Login Emergency Access:** Allowing first responders to scan a QR code and immediately access vital context without requiring patient authentication.

---

## 🚀 Key Features

### 1. 🤖 Dual AI Engine Architecture
- **Demo Mode (100% Offline & Free):** Powered by deterministic clinical NLP rules and an intelligent prioritization matrix. Works immediately out-of-the-box with **zero API keys**.
- **Live AI Mode (Google Gemini & OpenAI):** Optional live LLM integration for dynamic clinical document summarization and extraction if an API key is configured.

### 2. ⚡ Dynamic Contextual Triage (5 Scenarios)
- **🚗 Road Accident:** Prioritizes Blood Group (transfusion compatibility), Severe Allergies (antibiotic/analgesic avoidance), and Critical Medications (anticoagulant hemorrhage risk).
- **⚡ Unconscious Patient:** Prioritizes Allergies (anaphylaxis screening), Current Medications (insulin/sedatives), and Underlying Conditions (diabetes hypoglycemia / epilepsy).
- **❤️ Cardiac-Related Emergency:** Prioritizes Cardiac History (prior stents / CABG / CAD), Cardioprotective Regimens (beta-blockers, nitrates), and Allergies (radiocontrast / aspirin).
- **🛡️ Trauma / Major Injury:** Prioritizes Blood Group, Latex-Free and Analgesic precautions, and Hemostasis modifiers.
- **🌐 Other Emergency:** General weighted clinical urgency.

### 3. 📄 Clinical Document Intelligence
- Upload clinical notes or select preloaded sample documents (City General ER Discharge Summary, St. Jude Cardiology Note, Metro Allergy Panel).
- Extracts Blood Group, Allergies, Medications, and Conditions.
- 1-Click **"Sync to Active Profile"** to update patient records automatically.

### 4. 📲 Dynamic QR Pass & Emergency ID
- Generates high-resolution QR codes linking to public emergency triage dossiers.
- Printable Digital Wallet Pass with critical medical badges.
- Downloadable PNG QR codes and 1-click URL sharing.

### 5. 🔊 Hands-Free EMS Audio Briefing
- Native Web Speech API integration provides verbal emergency briefings for first responders operating in loud ambulances or active trauma bays.

### 6. 🖨️ Printable Emergency Triage Sheet
- 1-click formatted clinical export designed for hospital handover and EMS paperwork.

---

## 👥 Synthetic Demo Patients

The application comes preloaded with synthetic demo profiles:
- **Aarav Kumar (Primary Demo Patient - ID: `MB-89241`):** 32M, O+, Severe Penicillin allergy (anaphylaxis), Type 2 Diabetes, Hypertension, Metformin 500mg, Amlodipine 5mg.
- **Sarah Jenkins (Cardiac Case - ID: `MB-44109`):** 58F, A-, Warfarin 5mg (anticoagulant alert), Metoprolol 25mg, LAD Coronary Stent (2022), Iodinated Contrast Allergy.
- **David Chen (Trauma/Latex Case - ID: `MB-12093`):** 24M, B+, Severe Latex allergy (100% latex-free equipment required), Morphine allergy, Severe Asthma, EpiPen carrier.

---

## 🛠️ Tech Stack

- **Frontend:** React 18, Vite 5, Tailwind CSS 3
- **Icons & UI:** Lucide React, Glassmorphism, Tailwind Typography
- **QR Code Generation:** `qrcode.react`
- **Audio Synthesizer:** Browser Web Speech API (`SpeechSynthesisUtterance`)
- **Persistence:** LocalStorage with multi-profile and versioning support
- **AI Service Layer:** Abstracted Dual Engine (Deterministic Clinical Engine + Google Gemini / OpenAI REST integration)

---

## 📦 Getting Started & Running Locally

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/medibridge-ai.git
   cd medibridge-ai
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173`.

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Preview production build:**
   ```bash
   npm run preview
   ```

---

## 🔑 Optional Environment Variables

Create a `.env` file in the root directory (refer to `.env.example`):

```env
# Optional: Google Gemini API Key (for Live LLM mode)
VITE_GEMINI_API_KEY=your_gemini_api_key_here

# Optional: OpenAI API Key (or OpenAI-compatible endpoint)
VITE_OPENAI_API_KEY=your_openai_api_key_here
VITE_OPENAI_BASE_URL=https://api.openai.com/v1
```

> **Note:** The app works 100% out of the box in **Demo Mode** without configuring any API keys!

---

## 🚢 Deploying to Vercel

MediBridge AI is a lightweight client-side React + Vite web application that deploys seamlessly to Vercel in 1 click:

### Method 1: Deploy via Vercel CLI
```bash
npm install -g vercel
vercel
```

### Method 2: Deploy via Vercel Dashboard (GitHub)
1. Push your code to GitHub (see instructions below).
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your `medibridge-ai` repository.
4. Framework Preset will auto-detect **Vite**.
5. Click **"Deploy"**.

---

## 🐙 Connecting to GitHub

1. **Initialize Git repository:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: MediBridge AI Hackathon Prototype"
   ```

2. **Add remote and push:**
   ```bash
   git branch -M main
   git remote add origin https://github.com/<your-username>/medibridge-ai.git
   git push -u origin main
   ```

---

## 📂 Project Structure

```
medibridge-ai/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── AISettingsModal.jsx
│   │   ├── DocumentUploader.jsx
│   │   ├── EmergencyContextSelector.jsx
│   │   ├── EmergencyIntelligenceBrief.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── QRGeneratorModal.jsx
│   │   └── SafetyDisclaimerBanner.jsx
│   ├── data/
│   │   ├── mockPatients.js
│   │   └── sampleDocuments.js
│   ├── pages/
│   │   ├── AboutPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── EmergencyAccessPage.jsx
│   │   ├── LandingPage.jsx
│   │   ├── MedicalDocumentsPage.jsx
│   │   └── MedicalProfilePage.jsx
│   ├── services/
│   │   ├── aiService.js
│   │   └── storageService.js
│   ├── utils/
│   │   └── triageExport.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

## 📄 License

This project is open-source under the [MIT License](LICENSE).
