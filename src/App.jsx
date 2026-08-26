import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import MedicalProfilePage from './pages/MedicalProfilePage';
import MedicalDocumentsPage from './pages/MedicalDocumentsPage';
import EmergencyAccessPage from './pages/EmergencyAccessPage';
import AboutPage from './pages/AboutPage';
import QRGeneratorModal from './components/QRGeneratorModal';
import AISettingsModal from './components/AISettingsModal';
import { initStorage, getActivePatient, setActivePatientId } from './services/storageService';

export default function App() {
  const [activePage, setActivePage] = useState('landing');
  const [qrModalPatient, setQrModalPatient] = useState(null);
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [emergencyTargetId, setEmergencyTargetId] = useState(null);

  // Initialize storage and check URL parameters on mount
  useEffect(() => {
    initStorage();

    const params = new URLSearchParams(window.location.search);
    const pageParam = params.get('page');
    const idParam = params.get('id');

    if (pageParam === 'emergency') {
      setActivePage('emergency');
      if (idParam) {
        setEmergencyTargetId(idParam);
        setActivePatientId(idParam);
      }
    } else if (pageParam && ['landing', 'dashboard', 'profile', 'documents', 'emergency', 'about'].includes(pageParam)) {
      setActivePage(pageParam);
    }
  }, []);

  // Update browser history query param smoothly
  const handleNavigatePage = (pageId, patientId = null) => {
    setActivePage(pageId);
    if (patientId) {
      setEmergencyTargetId(patientId);
    }
    const url = new URL(window.location);
    url.searchParams.set('page', pageId);
    if (patientId) {
      url.searchParams.set('id', patientId);
    } else if (pageId !== 'emergency') {
      url.searchParams.delete('id');
    }
    window.history.pushState({}, '', url);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQRModal = (patient) => {
    setQrModalPatient(patient || getActivePatient());
    setIsQRModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0f1d] text-slate-100 selection:bg-cyan-500 selection:text-white">
      {/* Sticky Top Navbar */}
      <Navbar
        activePage={activePage}
        setActivePage={handleNavigatePage}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      {/* Main Page View Content */}
      <main className="flex-1">
        {activePage === 'landing' && (
          <LandingPage
            setActivePage={handleNavigatePage}
            onOpenQRModal={handleOpenQRModal}
          />
        )}

        {activePage === 'dashboard' && (
          <DashboardPage
            setActivePage={handleNavigatePage}
            onOpenQRModal={handleOpenQRModal}
          />
        )}

        {activePage === 'profile' && (
          <MedicalProfilePage
            setActivePage={handleNavigatePage}
          />
        )}

        {activePage === 'documents' && (
          <MedicalDocumentsPage
            setActivePage={handleNavigatePage}
          />
        )}

        {activePage === 'emergency' && (
          <EmergencyAccessPage
            initialPatientId={emergencyTargetId || getActivePatient()?.id}
          />
        )}

        {activePage === 'about' && (
          <AboutPage
            setActivePage={handleNavigatePage}
          />
        )}
      </main>

      {/* Footer */}
      <Footer setActivePage={handleNavigatePage} />

      {/* Global QR Generator Modal */}
      <QRGeneratorModal
        patient={qrModalPatient || getActivePatient()}
        isOpen={isQRModalOpen}
        onClose={() => setIsQRModalOpen(false)}
        onNavigateEmergency={(id) => handleNavigatePage('emergency', id)}
      />

      {/* Global AI & System Settings Modal */}
      <AISettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  );
}
