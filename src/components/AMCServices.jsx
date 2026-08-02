import React from 'react';
import { motion } from 'framer-motion';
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
    <section id="amc" className="py-24 bg-ink relative overflow-hidden">
      {/* Ambient dark-theme accent glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,_rgba(214,60,45,0.12),_transparent_55%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12"
        >
          <span className="inline-block text-xs font-bold text-brand-red uppercase tracking-widest bg-white/10 border border-white/10 rounded-full px-3 py-1">
            Maintenance Contracts
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight mt-4">
            140+ sites under active protection
          </h2>
          <p className="text-white/60 text-base mt-3 leading-relaxed">
            Turnkey operational maintenance, mandatory fire NOC renewals and zero-downtime emergency dispatch.
          </p>
        </motion.div>

        {/* AMC Features Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {amcFeatures.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-[1.5rem] p-6 flex flex-col justify-between service-card-hover bg-white/[0.04] border border-white/10 backdrop-blur-sm"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-[10px] font-bold text-brand-red bg-white/10 border border-white/10 rounded-full px-2.5 py-1 uppercase">
                      {item.highlight}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-sm text-white leading-snug">{item.title}</h3>
                  <p className="text-xs text-white/60 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Critical Banner with Motion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 rounded-[1.75rem] bg-white/[0.04] border border-brand-red/30 backdrop-blur-sm p-8 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl"
        >
          <div className="space-y-2 text-center lg:text-left">
            <span className="text-xs font-bold text-brand-red tracking-wide uppercase">
              Critical compliance reminder
            </span>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
              Is your building's fire NOC expiring?
            </h3>
            <p className="text-sm text-white/70 max-w-xl">
              Schedule an on-site audit with our certified engineers to inspect pumps, risers and alarm loops before authority review.
            </p>
          </div>
          <button
            onClick={onOpenQuoteModal}
            className="btn-brand bg-brand-red hover:bg-red-700 text-white rounded-full text-sm font-semibold px-7 py-4 flex items-center gap-2 cursor-pointer shrink-0 shadow-md group transition-colors"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Book On-Site AMC Audit</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

      </div>
    </section>
  );
}
