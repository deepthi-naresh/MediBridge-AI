import React, { useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { 
  X, 
  Download, 
  Copy, 
  Check, 
  ExternalLink, 
  Printer, 
  ShieldAlert, 
  HeartPulse, 
  Droplet, 
  AlertTriangle,
  QrCode
} from 'lucide-react';

export default function QRGeneratorModal({ patient, isOpen, onClose, onNavigateEmergency }) {
  const [copiedLink, setCopiedLink] = useState(false);
  const cardRef = useRef(null);

  if (!isOpen || !patient) return null;

  // Build the public emergency access URL for this patient
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://medibridge.ai';
  const emergencyUrl = `${origin}/?page=emergency&id=${patient.id}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(emergencyUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleDownloadQR = () => {
    const svgElement = document.getElementById(`qr-svg-${patient.id}`);
    if (!svgElement) return;

    const svgData = new XMLSerializer().serializeToString(svgElement);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      canvas.width = 400;
      canvas.height = 400;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 20, 20, 360, 360);

      const pngFile = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.download = `MediBridge_QR_${patient.id}_${patient.name.replace(/\s+/g, '_')}.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };

    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  const handlePrintCard = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl rounded-3xl bg-slate-900 border border-slate-700 shadow-2xl p-6 sm:p-8 overflow-y-auto max-h-[90vh]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center space-x-3 mb-6">
          <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
            <QrCode className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display font-bold text-white text-lg sm:text-xl">
              Emergency ID & QR Access Pass
            </h3>
            <p className="text-xs text-slate-400">
              Instantly connects first responders to prioritized emergency medical context without requiring patient login.
            </p>
          </div>
        </div>

        {/* Printable Physical Wallet Card Simulation */}
        <div 
          ref={cardRef}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border-2 border-cyan-500/50 p-5 sm:p-6 shadow-2xl space-y-4"
        >
          {/* Card Top Strip */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 rounded-lg bg-cyan-600 flex items-center justify-center text-white font-bold">
                <HeartPulse className="w-4 h-4" />
              </div>
              <span className="font-display font-extrabold text-sm text-white tracking-tight">
                MEDIBRIDGE <span className="text-cyan-400">AI</span>
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold">
                EMERGENCY MEDICAL PASS
              </span>
            </div>
          </div>

          {/* Card Body Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
            
            {/* Left 2 cols: Patient details */}
            <div className="sm:col-span-2 space-y-3">
              <div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Patient Name</div>
                <div className="font-display font-extrabold text-white text-lg sm:text-xl">
                  {patient.name}
                  <span className="text-xs text-slate-400 font-normal ml-2">({patient.age}y / {patient.gender})</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="text-[10px] text-slate-400">Emergency ID</div>
                  <div className="font-mono font-bold text-cyan-400 text-sm">{patient.id}</div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="text-[10px] text-slate-400">Blood Group</div>
                  <div className="font-mono font-extrabold text-rose-400 text-sm">{patient.bloodGroup}</div>
                </div>
              </div>

              {/* Critical Allergies Snippet */}
              {patient.allergies?.length > 0 && (
                <div className="p-2.5 rounded-xl bg-rose-950/30 border border-rose-500/30 text-xs">
                  <div className="text-[10px] text-rose-300 font-bold uppercase flex items-center space-x-1 mb-1">
                    <AlertTriangle className="w-3 h-3" />
                    <span>Critical Allergies:</span>
                  </div>
                  <div className="text-slate-200 font-medium truncate">
                    {patient.allergies.map(a => a.substance).join(', ')}
                  </div>
                </div>
              )}

              {/* Primary Contact */}
              {patient.emergencyContacts?.length > 0 && (
                <div className="text-xs text-slate-300">
                  <span className="text-slate-400">ICE Contact: </span>
                  <strong>{patient.emergencyContacts[0].name} ({patient.emergencyContacts[0].relationship})</strong> • {patient.emergencyContacts[0].phone}
                </div>
              )}
            </div>

            {/* Right col: QR Code */}
            <div className="flex flex-col items-center justify-center p-3 bg-white rounded-xl shadow-md">
              <QRCodeSVG
                id={`qr-svg-${patient.id}`}
                value={emergencyUrl}
                size={140}
                level="H"
                includeMargin={false}
              />
              <div className="text-[9px] text-slate-700 font-bold font-mono mt-1 text-center">
                SCAN FOR EMS TRIAGE
              </div>
            </div>

          </div>

          <div className="border-t border-slate-800/80 pt-2 text-[10px] text-slate-400 flex justify-between items-center">
            <span>Scan with any smartphone camera or EMS tablet</span>
            <span className="font-mono text-cyan-400">{patient.id}</span>
          </div>

        </div>

        {/* Direct Link Share Bar */}
        <div className="mt-5 p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
            Public Emergency Link (No Login Required)
          </div>
          <div className="flex items-center space-x-2">
            <input
              type="text"
              readOnly
              value={emergencyUrl}
              className="w-full px-3 py-2 text-xs font-mono bg-slate-900 border border-slate-800 rounded-xl text-slate-300 focus:outline-none"
            />
            <button
              onClick={handleCopyLink}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold shrink-0 border border-slate-700 transition-colors"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <button
              onClick={handleDownloadQR}
              className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-lg shadow-cyan-600/20 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download QR Image</span>
            </button>

            <button
              onClick={handlePrintCard}
              className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Print Wallet Card</span>
            </button>
          </div>

          <button
            onClick={() => {
              onClose();
              if (onNavigateEmergency) onNavigateEmergency(patient.id);
            }}
            className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 text-xs font-bold transition-colors"
          >
            <span>Open Responder View</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
}
