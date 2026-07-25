import React from 'react';
import { Clock, Wrench, FileCheck, PhoneCall, Activity, ArrowRight } from 'lucide-react';

export default function AMCServices({ onOpenQuoteModal }) {
  const amcFeatures = [
    {
      title: 'Comprehensive Preventive Maintenance',
      desc: 'Quarterly pressure testing, pump run tests, hydrant flushing and smoke detector sensitivity calibration.',
      icon: Wrench,
      highlight: 'Quarterly',
    },
    {
      title: '24/7 Emergency Dispatch SLA',
      desc: 'Dedicated rapid-response squad dispatched within 30 minutes for system faults or pressure loss alerts.',
      icon: Clock,
      highlight: '< 30 min',
    },
    {
      title: 'Statutory Fire NOC Renewal',
      desc: 'Complete documentation support, authority audits and Form B compliance certification for municipal fire services.',
      icon: FileCheck,
      highlight: '100% success',
    },
    {
      title: 'Autonomous System Audits',
      desc: 'Thermographic panel scanning, pipe thickness testing and pump flow meter benchmark calibrations.',
      icon: Activity,
      highlight: 'UL & IS audit',
    },
  ];

  return (
    <section id="amc" className="py-24 bg-paper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="max-w-2xl mb-12">
          <span className="inline-block text-xs font-bold text-brand uppercase tracking-widest bg-blush rounded-full px-3 py-1">
            Maintenance Contracts
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-ink tracking-tight mt-4">
            140+ sites under active protection
          </h2>
          <p className="text-ink-soft text-base mt-3 leading-relaxed">
            Turnkey operational maintenance, mandatory fire NOC renewals and zero-downtime emergency dispatch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {amcFeatures.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="card rounded-[1.5rem] p-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-2xl panel-mist flex items-center justify-center">
                      <Icon className="w-5 h-5 text-ink" />
                    </div>
                    <span className="text-[10px] font-bold text-brand bg-blush rounded-full px-2.5 py-1 uppercase">
                      {item.highlight}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-sm text-ink leading-snug">{item.title}</h3>
                  <p className="text-xs text-ink-soft leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Critical banner */}
        <div className="mt-4 rounded-[1.75rem] panel-blush p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <span className="text-xs font-bold text-brand tracking-wide uppercase">
              Critical compliance reminder
            </span>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-ink tracking-tight">
              Is your building's fire NOC expiring?
            </h3>
            <p className="text-sm text-ink-soft max-w-xl">
              Schedule an on-site audit with our certified engineers to inspect pumps, risers and alarm loops before authority review.
            </p>
          </div>
          <button
            onClick={onOpenQuoteModal}
            className="btn-dark rounded-full text-sm font-semibold px-6 py-4 flex items-center gap-2 cursor-pointer shrink-0 group"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Book On-Site AMC Audit</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
}
