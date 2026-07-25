import React, { useState } from 'react';
import { PhoneCall, Mail, MapPin, ShieldCheck, Flame, Send, CheckCircle2, Award, Clock } from 'lucide-react';

export default function Footer() {
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', service: 'Turnkey EPC Project', message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/send-inquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to send request');
      }

      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', phone: '', email: '', service: 'Turnkey EPC Project', message: '' });
      }, 4000);
    } catch (error) {
      console.error('Error submitting inquiry:', error);
      alert('Failed to send your inquiry. Please try again later.');
    }
  };

  return (
    <footer id="contact" className="bg-paper-alt pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-16">

          {/* Contact panel */}
          <div className="lg:col-span-5 rounded-[1.75rem] panel-blush p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-ink flex items-center justify-center">
                  <Flame className="w-5 h-5 text-blush" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-lg text-ink tracking-tight">
                    Redflux Engineering
                  </h3>
                  <span className="text-[10px] text-ink-soft font-semibold uppercase tracking-wider block">
                    Commercial Fire Protection
                  </span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-ink-soft mt-4 leading-relaxed">
                Turnkey design, supply, installation, testing, commissioning and annual maintenance of industrial fire hydrants, sprinklers and clean gas suppression.
              </p>
            </div>

            <div className="space-y-3">
              <a href="tel:8940940377" className="bg-white/70 hover:bg-white rounded-2xl p-4 flex items-center gap-4 transition-colors">
                <div className="w-10 h-10 rounded-full bg-brand/10 flex items-center justify-center shrink-0">
                  <PhoneCall className="w-4.5 h-4.5 text-brand" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-ink-faint uppercase tracking-wider block">
                    Direct Dispatch &amp; Quotes
                  </span>
                  <span className="text-lg font-display font-bold text-ink">8940940377</span>
                </div>
              </a>

              <a href="mailto:redflux.fire@gmail.com" className="bg-white/70 hover:bg-white rounded-2xl p-4 flex items-center gap-4 transition-colors">
                <div className="w-10 h-10 rounded-full bg-brass/15 flex items-center justify-center shrink-0">
                  <Mail className="w-4.5 h-4.5 text-brass" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-ink-faint uppercase tracking-wider block">
                    Official Engineering Email
                  </span>
                  <span className="text-sm sm:text-base font-display font-bold text-ink">redflux.fire@gmail.com</span>
                </div>
              </a>

              <div className="flex items-center gap-3 bg-white/50 rounded-2xl p-3.5 text-xs font-semibold text-ink-soft">
                <MapPin className="w-4 h-4 text-brass shrink-0" />
                <span>Headquarters: Banglore and Chennai</span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between text-[11px] font-semibold text-ink-soft border-t border-ink/10">
              <span className="flex items-center gap-1.5 pt-3">
                <Clock className="w-3.5 h-3.5 text-brass" />
                24/7 Control Room Active
              </span>
              <span className="pt-3">Est. 2018</span>
            </div>
          </div>

          {/* Inquiry form */}
          <div className="lg:col-span-7 card rounded-[1.75rem] p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 border-b border-line mb-6">
              <div>
                <h3 className="text-xl font-display font-bold text-ink tracking-tight">
                  Direct Engineering Inquiry
                </h3>
                <p className="text-xs text-ink-faint mt-0.5">
                  Submit project parameters for a technical spec response within 2 hours.
                </p>
              </div>
              <span className="w-2 h-2 rounded-full led led-live shrink-0" />
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl panel-mist text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-brand mx-auto" />
                <h4 className="text-lg font-display font-bold text-ink">Inquiry Received &amp; Logged</h4>
                <p className="text-xs text-ink-soft">
                  Our chief fire protection engineer will contact you shortly at{' '}
                  <span className="text-ink font-semibold">{formData.email || 'your email'}</span>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-ink-soft uppercase">Contact Name</label>
                    <input
                      type="text" required placeholder="e.g. Rajesh Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="field w-full rounded-xl px-4 py-3 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-ink-soft uppercase">Phone Number</label>
                    <input
                      type="tel" required placeholder="e.g. 9876543210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="field w-full rounded-xl px-4 py-3 text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-ink-soft uppercase">Official Email</label>
                    <input
                      type="email" required placeholder="e.g. rajesh@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="field w-full rounded-xl px-4 py-3 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-ink-soft uppercase">Scope Required</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="field w-full rounded-xl px-4 py-3 text-xs"
                    >
                      <option>Turnkey EPC Project</option>
                      <option>Annual Maintenance Contract (AMC)</option>
                      <option>Clean Agent Gas Suppression</option>
                      <option>Fire NOC Audit & Certification</option>
                      <option>Equipment Supply Only</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ink-soft uppercase">Project Specs / Requirements</label>
                  <textarea
                    rows="3" placeholder="Mention built-up area, number of floors, property type, or specific equipment required..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="field w-full rounded-xl p-4 text-xs"
                  />
                </div>

                <button type="submit" className="btn-brand w-full rounded-full text-sm font-semibold py-4 flex items-center justify-center gap-2 cursor-pointer">
                  <Send className="w-4 h-4" />
                  <span>Transmit Inquiry To Engineering Desk</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Certification bar */}
        <div className="rounded-[1.75rem] card p-6 mb-10">
          <div className="text-center text-[11px] font-bold text-ink-faint mb-4 uppercase tracking-widest">
            Governing Codes &amp; Certification
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { icon: Award, label: 'NBC 2016 Compliant' },
              { icon: ShieldCheck, label: 'IS 15105 Standards' },
              { icon: CheckCircle2, label: 'UL / FM Listed' },
              { icon: Flame, label: 'ISO 9001:2015' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="rounded-2xl panel-mist p-3 flex items-center justify-center gap-2">
                <Icon className="w-4 h-4 text-brand" />
                <span className="text-xs font-semibold text-ink">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between text-xs text-ink-faint gap-4">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-brand" />
            <span className="font-bold text-ink tracking-wide">Redflux Engineering</span>
            <span>— Flowing Safety. Built to Protect.</span>
          </div>
          <div className="text-[11px]">© {new Date().getFullYear()} Redflux Engineering Corp. All rights reserved.</div>
        </div>

      </div>
    </footer>
  );
}
