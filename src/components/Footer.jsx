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
    <footer id="contact" className="bg-ink border-t border-white/10 pt-20 pb-10 relative overflow-hidden">
      {/* Ambient dark-theme accent glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,_rgba(214,60,45,0.12),_transparent_55%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16">

          {/* Contact Panel */}
          <div className="lg:col-span-5 rounded-[1.75rem] bg-white/[0.04] border border-white/10 backdrop-blur-sm p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-xl">
            <div>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-brand-red flex items-center justify-center shadow-md">
                  <Flame className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-lg text-white tracking-tight">
                    Redflux Engineering
                  </h3>
                  <span className="text-[10px] text-white/50 font-semibold uppercase tracking-wider block">
                    Commercial Fire Protection
                  </span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-white/60 mt-4 leading-relaxed">
                Turnkey design, supply, installation, testing, commissioning and annual maintenance of industrial fire hydrants, sprinklers and clean gas suppression.
              </p>
            </div>

            <div className="space-y-3">
              <a href="tel:8940940377" className="bg-white/[0.06] hover:bg-white/10 border border-white/10 rounded-2xl p-4 flex items-center gap-4 transition-colors">
                <div className="w-10 h-10 rounded-full bg-brand-red/20 flex items-center justify-center shrink-0">
                  <PhoneCall className="w-4.5 h-4.5 text-brand-red" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-white/40 uppercase tracking-wider block">
                    Direct Dispatch &amp; Quotes
                  </span>
                  <span className="text-lg font-display font-bold text-white">8940940377</span>
                </div>
              </a>

              <a href="mailto:redflux.fire@gmail.com" className="bg-white/[0.06] hover:bg-white/10 border border-white/10 rounded-2xl p-4 flex items-center gap-4 transition-colors">
                <div className="w-10 h-10 rounded-full bg-brass/20 flex items-center justify-center shrink-0">
                  <Mail className="w-4.5 h-4.5 text-brass" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-white/40 uppercase tracking-wider block">
                    Official Engineering Email
                  </span>
                  <span className="text-sm sm:text-base font-display font-bold text-white">redflux.fire@gmail.com</span>
                </div>
              </a>

              <div className="flex items-center gap-3 bg-white/[0.04] border border-white/10 rounded-2xl p-3.5 text-xs font-semibold text-white/70">
                <MapPin className="w-4 h-4 text-brass shrink-0" />
                <span>Headquarters: Banglore and Chennai</span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between text-[11px] font-semibold text-white/50 border-t border-white/10">
              <span className="flex items-center gap-1.5 pt-3">
                <Clock className="w-3.5 h-3.5 text-brass" />
                24/7 Control Room Active
              </span>
              <span className="pt-3">Est. 2018</span>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7 rounded-[1.75rem] bg-white/[0.04] border border-white/10 backdrop-blur-sm p-6 sm:p-8 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
              <div>
                <h3 className="text-xl font-display font-bold text-white tracking-tight">
                  Direct Engineering Inquiry
                </h3>
                <p className="text-xs text-white/50 mt-0.5">
                  Submit project parameters for a technical spec response within 2 hours.
                </p>
              </div>
              <span className="w-2.5 h-2.5 rounded-full led led-live shrink-0" />
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-white/[0.06] border border-white/10 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-brand-red mx-auto" />
                <h4 className="text-lg font-display font-bold text-white">Inquiry Received &amp; Logged</h4>
                <p className="text-xs text-white/70">
                  Our chief fire protection engineer will contact you shortly at{' '}
                  <span className="text-white font-semibold">{formData.email || 'your email'}</span>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-white/60 uppercase">Contact Name</label>
                    <input
                      type="text" required placeholder="e.g. Rajesh Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl px-4 py-3 text-xs bg-white/[0.06] border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-brand-red"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-white/60 uppercase">Phone Number</label>
                    <input
                      type="tel" required placeholder="e.g. 9876543210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full rounded-xl px-4 py-3 text-xs bg-white/[0.06] border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-brand-red"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-white/60 uppercase">Official Email</label>
                    <input
                      type="email" required placeholder="e.g. rajesh@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-xl px-4 py-3 text-xs bg-white/[0.06] border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-brand-red"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-white/60 uppercase">Scope Required</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full rounded-xl px-4 py-3 text-xs bg-white/[0.06] border border-white/10 text-white focus:outline-none focus:border-brand-red appearance-none cursor-pointer"
                    >
                      <option className="bg-ink text-white">Turnkey EPC Project</option>
                      <option className="bg-ink text-white">Annual Maintenance Contract (AMC)</option>
                      <option className="bg-ink text-white">Clean Agent Gas Suppression</option>
                      <option className="bg-ink text-white">Fire NOC Audit & Certification</option>
                      <option className="bg-ink text-white">Equipment Supply Only</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-white/60 uppercase">Project Specs / Requirements</label>
                  <textarea
                    rows="3" placeholder="Mention built-up area, number of floors, property type, or specific equipment required..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-xl p-4 text-xs bg-white/[0.06] border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-brand-red"
                  />
                </div>

                <button type="submit" className="btn-brand bg-brand-red hover:bg-red-700 text-white w-full rounded-full text-sm font-semibold py-4 flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-md">
                  <Send className="w-4 h-4" />
                  <span>Transmit Inquiry To Engineering Desk</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Certification Bar */}
        <div className="rounded-[1.75rem] bg-white/[0.04] border border-white/10 backdrop-blur-sm p-6 mb-10">
          <div className="text-center text-[11px] font-bold text-white/40 mb-4 uppercase tracking-widest">
            Governing Codes &amp; Certification
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { icon: Award, label: 'NBC 2016 Compliant' },
              { icon: ShieldCheck, label: 'IS 15105 Standards' },
              { icon: CheckCircle2, label: 'UL / FM Listed' },
              { icon: Flame, label: 'ISO 9001:2015' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="rounded-2xl bg-white/[0.06] border border-white/10 p-3 flex items-center justify-center gap-2">
                <Icon className="w-4 h-4 text-brand-red" />
                <span className="text-xs font-semibold text-white/80">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-white/40 gap-4">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-brand-red" />
            <span className="font-bold text-white tracking-wide">Redflux Engineering</span>
            <span>— Flowing Safety. Built to Protect.</span>
          </div>
          <div className="text-[11px]">© {new Date().getFullYear()} Redflux Engineering Corp. All rights reserved.</div>
        </div>

      </div>
    </footer>
  );
}
