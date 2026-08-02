import React, { useState } from 'react';
import { X, Download, FileText, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function SpecSheetModal({ isOpen, onClose, product }) {
  const [downloading, setDownloading] = useState(false);
  const [downloadComplete, setDownloadComplete] = useState(false);

  if (!isOpen || !product) return null;

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      setDownloadComplete(true);
      setTimeout(() => setDownloadComplete(false), 4000);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div className="rounded-[1.75rem] bg-[#140E0B] border border-white/10 max-w-2xl w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto shadow-2xl text-white">

        <button onClick={onClose} className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-colors cursor-pointer">
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 pb-4 border-b border-white/10">
          <div className="w-11 h-11 rounded-full bg-brand-red/20 flex items-center justify-center">
            <FileText className="w-5 h-5 text-brand-red" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-brass uppercase tracking-wide">
              Technical Specification Sheet
            </span>
            <h3 className="text-xl font-display font-bold text-white tracking-tight">
              {product.title}
            </h3>
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-white/[0.04] border border-white/10 overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-white/10">
            <div>
              <span className="text-xs font-bold text-white uppercase tracking-wider">REDFLUX ENGINEERING DATASHEET</span>
              <p className="text-[10px] text-white/40 font-mono-tactical">DOC REF: RFX-SPEC-{product.id.toUpperCase()}-2026</p>
            </div>
            <span className="text-[11px] font-bold text-white bg-white/10 border border-white/10 rounded-full px-2.5 py-1">
              {product.code}
            </span>
          </div>

          <div className="p-5 space-y-5">
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-white/60 uppercase tracking-wider">System Description</h4>
              <p className="text-xs text-white/90 leading-relaxed">{product.description}</p>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold text-white/60 uppercase tracking-wider">Compliance &amp; Testing Standards</h4>
              <div className="grid grid-cols-1 gap-2">
                {product.specs.map((spec, i) => (
                  <div key={i} className="p-2.5 bg-white/[0.06] border border-white/10 rounded-xl flex items-center justify-between text-xs text-white">
                    <span>{spec}</span>
                    <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0" />
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3 bg-white/[0.06] border border-white/10 rounded-xl flex items-center justify-between text-[11px] font-semibold text-white/70">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-brand-red" />
                Verified by chief safety engineer
              </span>
              <span>IS 15105 / NBC 2016</span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="btn-brand bg-brand-red hover:bg-red-700 text-white flex-1 rounded-full text-xs font-semibold py-4 flex items-center justify-center gap-2 cursor-pointer shadow-md transition-colors"
          >
            {downloading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Generating PDF Datasheet...</span>
              </>
            ) : downloadComplete ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>PDF Downloaded Successfully</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Download PDF Datasheet (1.8 MB)</span>
              </>
            )}
          </button>

          <button onClick={onClose} className="bg-white/10 hover:bg-white/20 border border-white/15 text-white rounded-full text-xs font-semibold px-6 py-4 cursor-pointer transition-colors">
            Close Preview
          </button>
        </div>

      </div>
    </div>
  );
}
