import React, { useState } from 'react';
import { X, Send, PhoneCall, CheckCircle2, Calculator } from 'lucide-react';

export default function QuoteModal({ isOpen, onClose, estimatorData }) {
  const [formData, setFormData] = useState({
    name: '', company: '', phone: '', email: '',
    propertyType: estimatorData?.propertyType || 'Commercial Office',
    scope: 'Turnkey EPC Installation',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/send-quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...formData, estimatorData }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to send request');
      }

      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        onClose();
      }, 3000);
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Failed to send your request. Please try again later.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50 backdrop-blur-sm animate-fadeIn">
      <div className="card rounded-[1.75rem] bg-paper max-w-2xl w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto">

        <button onClick={onClose} className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white border border-line flex items-center justify-center text-ink-soft hover:text-ink transition-colors cursor-pointer">
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 pb-4 border-b border-line">
          <div className="w-11 h-11 rounded-full bg-brand/10 flex items-center justify-center">
            <PhoneCall className="w-5 h-5 text-brand" />
          </div>
          <div>
            <h3 className="text-xl font-display font-bold text-ink tracking-tight">
              Request Engineering Quote &amp; BOQ
            </h3>
            <p className="text-xs text-ink-faint font-semibold">REDFLUX TECHNICAL DISPATCH DESK</p>
          </div>
        </div>

        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-brand mx-auto" />
            <h4 className="text-xl font-display font-bold text-ink">Engineering Quote Requested</h4>
            <p className="text-sm text-ink-soft max-w-md mx-auto">
              Our estimator is generating your Bill of Quantities and will dispatch it to{' '}
              <span className="text-ink font-semibold">{formData.email}</span> and call{' '}
              <span className="text-ink font-semibold">{formData.phone}</span>.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">

            {estimatorData && (
              <div className="rounded-2xl panel-mist p-4 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-ink">
                  <span className="flex items-center gap-1.5 uppercase">
                    <Calculator className="w-4 h-4" /> Calculator Specs Included
                  </span>
                  <span className="text-ink-faint">NBC 2016</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs text-ink">
                  <div>
                    <span className="text-[10px] text-ink-faint block">Pump Capacity</span>
                    <span className="font-bold">{estimatorData.calculated?.lpm || 2280} LPM</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-ink-faint block">Alarm Loops</span>
                    <span className="font-bold">{estimatorData.calculated?.loops || 2}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-ink-faint block">Hydrants</span>
                    <span className="font-bold">{estimatorData.calculated?.hydrants || 4}</span>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-ink-soft uppercase">Full Name *</label>
                <input type="text" required placeholder="e.g. Vikram Sharma" value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="field w-full rounded-xl px-4 py-3 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-ink-soft uppercase">Company / Property Name</label>
                <input type="text" placeholder="e.g. Apex Industrial Park" value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="field w-full rounded-xl px-4 py-3 text-xs" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-ink-soft uppercase">Direct Phone *</label>
                <input type="tel" required placeholder="e.g. 8940940377" value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="field w-full rounded-xl px-4 py-3 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-ink-soft uppercase">Official Email *</label>
                <input type="email" required placeholder="e.g. redflux.fire@gmail.com" value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="field w-full rounded-xl px-4 py-3 text-xs" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-ink-soft uppercase">Property Type</label>
                <select value={formData.propertyType}
                  onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                  className="field w-full rounded-xl px-4 py-3 text-xs">
                  <option>Commercial Office</option>
                  <option>Industrial Unit</option>
                  <option>Data Center</option>
                  <option>Warehouse</option>
                  <option>High-Rise Residential</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-ink-soft uppercase">Execution Scope</label>
                <select value={formData.scope}
                  onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                  className="field w-full rounded-xl px-4 py-3 text-xs">
                  <option>Turnkey EPC Installation</option>
                  <option>Annual Maintenance Contract (AMC)</option>
                  <option>Clean Agent System Upgrade</option>
                  <option>Hydrant Riser Overhaul</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-ink-soft uppercase">Additional Notes / Site Details</label>
              <textarea rows="2" placeholder="Mention gas suppression preferences or target NOC completion deadline..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="field w-full rounded-xl p-3 text-xs" />
            </div>

            <button type="submit" className="btn-brand w-full rounded-full text-sm font-semibold py-4 flex items-center justify-center gap-2 cursor-pointer">
              <Send className="w-4 h-4" />
              <span>Submit &amp; Dispatch Quote Request</span>
            </button>
          </form>
        )}

      </div>
    </div>
  );
}
