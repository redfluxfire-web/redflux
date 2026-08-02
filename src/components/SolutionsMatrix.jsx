import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Factory, Server, Warehouse, CheckCircle2, FileCheck, ArrowRight } from 'lucide-react';

export default function SolutionsMatrix({ onSelectSolution }) {
  const [activeTab, setActiveTab] = useState('commercial');

  const tabs = [
    { id: 'commercial', label: 'Commercial Office', icon: Building2 },
    { id: 'industrial', label: 'Industrial Unit', icon: Factory },
    { id: 'dataCenter', label: 'Data Center', icon: Server },
    { id: 'warehouse', label: 'Warehouse & Logistics', icon: Warehouse },
  ];

  const solutionDetails = {
    commercial: {
      title: 'Commercial Office & High-Rise Infrastructure',
      tagline: 'Multi-zone addressable suppression networks adhering to NBC 2016 Part 4 standards.',
      riskProfile: 'Moderate — high occupancy density',
      recommendedHardware: [
        'Multi-stage electrical & diesel engine main fire pumps (2,850 LPM @ 88m head)',
        'Addressable 4-loop fire alarm control panel with voice evacuation',
        'Wet pipe automatic sprinklers with quick-response glass bulbs',
        'External wet hydrant landing valves with hose reels at 30m intervals',
      ],
      complianceCodes: ['NBC 2016 Part 4', 'IS 15105:2002', 'IS 2189:2008', 'NFPA 13 & 20'],
      specHighlights: {
        pumpCapacity: '2,850 LPM @ 8.5 Bar',
        responseSpeed: '< 5 sec automated ring',
        containmentType: 'Wet riser & auto sprinklers',
        coverageArea: 'Up to 500,000 sq ft',
      },
      diagramNote: 'Integrated with central Building Management System via Modbus / BACnet.',
    },
    industrial: {
      title: 'Industrial & Manufacturing Processing Units',
      tagline: 'Heavy-duty deluge, high-velocity water spray and chemical foam suppression arrays.',
      riskProfile: 'High hazard — flammable liquids & thermal loads',
      recommendedHardware: [
        'High-velocity water spray deluge system for transformer protection',
        'Foam-water sprinkler systems for solvent & fuel storage yards',
        'Explosion-proof optical flame & spark detectors (UV/IR matrix)',
        'Heavy-duty cast-iron double-outlet landing valves, stainless trim',
      ],
      complianceCodes: ['IS 15301', 'TAC Guidelines', 'NFPA 15 Deluge', 'OISD-117'],
      specHighlights: {
        pumpCapacity: '5,000 LPM high-pressure array',
        responseSpeed: '< 2 sec instantaneous deluge',
        containmentType: 'Foam expansion & spray',
        coverageArea: 'Unlimited high-hazard footprint',
      },
      diagramNote: 'Redundant pneumatic & solenoid actuation valves throughout.',
    },
    dataCenter: {
      title: 'Mission-Critical Data Center Infrastructure',
      tagline: 'Waterless clean-agent gas suppression and VESDA ultra-early smoke detection.',
      riskProfile: 'Critical assets — zero water tolerance',
      recommendedHardware: [
        'FM-200 / Novec 1230 total flooding cylinders with solenoid release',
        'VESDA VEP aspirating smoke detection array (0.005% obs/m)',
        'Double-interlock pre-action sprinkler piping (dry pipe system)',
        'Addressable gas discharge horns, strobes & abort switches',
      ],
      complianceCodes: ['NFPA 2001', 'NFPA 72', 'ISO 14520', 'EN 12094'],
      specHighlights: {
        pumpCapacity: 'N/A — waterless gas discharge',
        responseSpeed: '10 sec gas extinguishment',
        containmentType: 'Clean agent total flooding',
        coverageArea: 'Racks, raised floors, ceilings',
      },
      diagramNote: 'Zero ozone depletion — safe for occupied server equipment.',
    },
    warehouse: {
      title: 'High-Bay Storage & Logistics Infrastructure',
      tagline: 'ESFR fast-response sprinklers designed for ceiling heights up to 45 ft.',
      riskProfile: 'High fire load — combustible pallet stacks',
      recommendedHardware: [
        'K-17 & K-25 early suppression fast response pendent sprinklers',
        'Diesel jockey & auxiliary fire pumps with automatic starters',
        'Linear heat sensing cable array along racking structures',
        'Monitor nozzles & high-capacity hydrant posts, perimeter defense',
      ],
      complianceCodes: ['NFPA 13 High-Bay', 'NBC 2016 Storage', 'FM Global 8-9'],
      specHighlights: {
        pumpCapacity: '4,500 LPM dedicated ESFR',
        responseSpeed: '< 10 sec thermal activation',
        containmentType: 'High-volume ESFR deluge',
        coverageArea: 'Up to 1,000,000 sq ft',
      },
      diagramNote: 'Suppresses high-challenge fires without in-rack sprinklers.',
    },
  };

  const current = solutionDetails[activeTab];

  return (
    <section id="solutions" className="py-24 bg-ink relative overflow-hidden">
      {/* Ambient dark-theme accent glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,_rgba(214,60,45,0.12),_transparent_55%)] pointer-events-none" />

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
            Sector Matrix
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight mt-4">
            Tailored suppression by facility type
          </h2>
          <p className="text-white/60 text-base mt-3 leading-relaxed">
            Select an archetype to inspect its recommended hardware configuration, governing codes and risk profile.
          </p>
        </motion.div>

        {/* Tab Selector */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold cursor-pointer transition-colors ${
                  isActive
                    ? 'bg-brand-red text-white shadow-md'
                    : 'bg-white/[0.04] border border-white/10 text-white/60 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Detail Card with Motion */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[1.75rem] mt-6 overflow-hidden bg-white/[0.04] border border-white/10 backdrop-blur-sm shadow-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">

            <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
              <span className="inline-block text-xs font-semibold text-brand-red bg-white/10 border border-white/10 rounded-full px-3 py-1">
                {current.riskProfile}
              </span>

              <div>
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                  {current.title}
                </h3>
                <p className="text-white/60 text-sm sm:text-base mt-2 leading-relaxed">
                  {current.tagline}
                </p>
              </div>

              <div className="space-y-1">
                <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-2">
                  Recommended hardware
                </h4>
                {current.recommendedHardware.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 py-2.5 border-b border-white/10 last:border-0">
                    <CheckCircle2 className="w-4 h-4 text-brass shrink-0 mt-0.5" />
                    <span className="text-sm text-white/80">{item}</span>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-2.5">
                  Governing codes
                </h4>
                <div className="flex flex-wrap gap-2">
                  {current.complianceCodes.map((code) => (
                    <span key={code} className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-xs font-semibold text-white/70">
                      {code}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-white/10 p-6 sm:p-10 bg-white/[0.02] space-y-6 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries({
                    'Pump Capacity': current.specHighlights.pumpCapacity,
                    'Response Time': current.specHighlights.responseSpeed,
                    'Suppression Type': current.specHighlights.containmentType,
                    'Coverage Rating': current.specHighlights.coverageArea,
                  }).map(([label, val]) => (
                    <div key={label} className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 shadow-sm">
                      <span className="text-[10px] text-white/40 font-semibold uppercase block">{label}</span>
                      <span className="text-sm font-bold text-white mt-1 block leading-snug">{val}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 border-l-4 border-l-brand-red shadow-sm">
                  <span className="text-brand-red text-[11px] font-bold uppercase tracking-wide block mb-1">
                    Integration note
                  </span>
                  <p className="text-xs text-white/60 leading-relaxed">{current.diagramNote}</p>
                </div>
              </div>

              <button
                onClick={() => onSelectSolution(current.title)}
                className="btn-brand bg-brand-red hover:bg-red-700 text-white w-full rounded-full text-sm font-semibold py-4 flex items-center justify-center gap-2 cursor-pointer transition-colors mt-4 shadow-md group"
              >
                <FileCheck className="w-4 h-4" />
                <span>Request Design For This Sector</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
