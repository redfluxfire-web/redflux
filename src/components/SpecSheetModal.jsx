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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50 backdrop-blur-sm animate-fadeIn">
      <div className="card rounded-[1.75rem] bg-paper max-w-2xl w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto">

        <button onClick={onClose} className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white border border-line flex items-center justify-center text-ink-soft hover:text-ink transition-colors cursor-pointer">
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 pb-4 border-b border-line">
          <div className="w-11 h-11 rounded-full bg-brand/10 flex items-center justify-center">
            <FileText className="w-5 h-5 text-brand" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-brass uppercase tracking-wide">
              Technical Specification Sheet
            </span>
            <h3 className="text-xl font-display font-bold text-ink tracking-tight">
              {product.title}
            </h3>
          </div>
        </div>

        <div className="mt-6 rounded-2xl panel-mist overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-white/60">
            <div>
              <span className="text-xs font-bold text-ink">REDFLUX ENGINEERING DATASHEET</span>
              <p className="text-[10px] text-ink-faint">DOC REF: RFX-SPEC-{product.id.toUpperCase()}-2026</p>
            </div>
            <span className="text-[11px] font-bold text-ink bg-white rounded-full px-2.5 py-1">
              {product.code}
            </span>
          </div>

          <div className="p-5 space-y-5">
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-ink-soft uppercase">System Description</h4>
              <p className="text-xs text-ink leading-relaxed">{product.description}</p>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold text-ink-soft uppercase">Compliance &amp; Testing Standards</h4>
              <div className="grid grid-cols-1 gap-2">
                {product.specs.map((spec, i) => (
                  <div key={i} className="p-2.5 bg-white rounded-xl flex items-center justify-between text-xs">
                    <span className="text-ink">{spec}</span>
                    <CheckCircle2 className="w-4 h-4 text-brand shrink-0" />
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3 bg-white rounded-xl flex items-center justify-between text-[11px] font-semibold text-ink-soft">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-brand" />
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
            className="btn-brand flex-1 rounded-full text-xs font-semibold py-4 flex items-center justify-center gap-2 cursor-pointer"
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

          <button onClick={onClose} className="btn-outline rounded-full text-xs font-semibold px-6 py-4 cursor-pointer">
            Close Preview
          </button>
        </div>

      </div>
    </div>
  );
}
