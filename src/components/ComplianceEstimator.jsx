import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Gauge, CheckCircle2, Send, Droplets, Radio, Building, ShieldCheck, Award, FileCheck2 } from 'lucide-react';

// Demo placeholder only — swap for the real compliance/inspection
// photo when it's ready. Picsum is a free placeholder-image service,
// safe to ship as a temporary stand-in.
const DEMO_COMPLIANCE_IMAGE = 'https://picsum.photos/seed/redflux-inspection/900/600?grayscale';

export default function ComplianceEstimator({ onRequestQuote }) {
  const [propertyType, setPropertyType] = useState('commercial');
  const [area, setArea] = useState(45000);
  const [floors, setFloors] = useState(6);

  const calculateRequirements = () => {
    let baseLpm = 2280;
    let loopMultiplier = 25000;
    let hydrantCoverage = 10000;

    if (propertyType === 'industrial') {
      baseLpm = 4500; loopMultiplier = 15000; hydrantCoverage = 7500;
    } else if (propertyType === 'dataCenter') {
      baseLpm = 1620; loopMultiplier = 10000; hydrantCoverage = 12000;
    } else if (propertyType === 'residential') {
      baseLpm = 1620; loopMultiplier = 30000; hydrantCoverage = 15000;
    } else if (propertyType === 'warehouse') {
      baseLpm = 5000; loopMultiplier = 20000; hydrantCoverage = 8000;
    }

    const estimatedLpm = Math.round(baseLpm + (area / 10000) * 120 + floors * 80);
    const loops = Math.max(2, Math.ceil(area / loopMultiplier + floors * 0.5));
    const hydrants = Math.max(2, Math.ceil(area / hydrantCoverage + floors));
    const tankCapacityLiters = Math.round(estimatedLpm * 45);
    const detectorsEstimate = Math.ceil(area / 450);

    return { lpm: estimatedLpm, loops, hydrants, tankCapacityLiters, detectorsEstimate };
  };

  const results = calculateRequirements();

  return (
    <section id="estimator" className="py-24 bg-ink relative overflow-hidden">
      {/* Ambient dark-theme glow, consistent with the Hero */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,_rgba(214,60,45,0.12),_transparent_55%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-14"
        >
          <span className="inline-block text-xs font-bold text-brand-red uppercase tracking-widest bg-white/10 border border-white/10 rounded-full px-3 py-1">
            About &amp; Code Compliance
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight mt-4">
            Statutory Fire Code &amp; NOC Compliance
          </h2>
          <p className="text-white/60 text-base mt-3 leading-relaxed">
            Our Class-A licensed engineers verify infrastructure against NBC 2016 Part 4 standards. Calculate your mandated pump capacity, hydrant distribution, and alarm loops instantly.
          </p>
        </motion.div>

        {/* Two-Column Split Layout: High-Contrast Engineering Visual + Compliance Text & Estimator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Left Column: High-Contrast Engineering Visual & Statutory Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between space-y-6"
          >
            {/* Visual Engineering Card */}
            <div className="rounded-[1.75rem] overflow-hidden bg-white/[0.04] border border-white/10 text-white relative shadow-xl flex-1 flex flex-col justify-between">
              {/* Image Container with High-Contrast Engineering Visual */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                <img
                  src={DEMO_COMPLIANCE_IMAGE}
                  onError={(e) => { e.target.src = '/services/compliance_engineering.svg'; }}
                  alt="RedFlux Engineering Compliance Inspection"
                  className="w-full h-full object-cover object-center filter brightness-90 transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
                
                {/* Visual Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-brand-red text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                    Class-A Licensed
                  </span>
                  <span className="bg-white/10 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-white/20">
                    NBC 2016 Part 4
                  </span>
                </div>
              </div>

              {/* Text & Compliance Accreditation Info */}
              <div className="p-6 sm:p-8 space-y-5 -mt-6 relative z-10">
                <div className="space-y-2">
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
                    Turnkey Fire NOC &amp; Form B Certification
                  </h3>
                  <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
                    Municipal authorities mandate biannual Form B inspection reports for all commercial, industrial, and high-rise structures. RedFlux handles complete audit documentation, hydrostatic testing, and panel loop verifications.
                  </p>
                </div>

                {/* Key Accreditation Pillars */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="bg-white/[0.06] backdrop-blur-sm rounded-xl p-3 border border-white/10">
                    <div className="flex items-center gap-2 text-brand-red mb-1">
                      <Award className="w-4 h-4" />
                      <span className="text-[11px] font-bold text-white uppercase">Form B Audit</span>
                    </div>
                    <p className="text-[10px] text-white/50">100% renewal success across 140+ sites</p>
                  </div>

                  <div className="bg-white/[0.06] backdrop-blur-sm rounded-xl p-3 border border-white/10">
                    <div className="flex items-center gap-2 text-brass mb-1">
                      <ShieldCheck className="w-4 h-4" />
                      <span className="text-[11px] font-bold text-white uppercase">ISO 9001</span>
                    </div>
                    <p className="text-[10px] text-white/50">Quality management & audit standards</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2 text-xs font-semibold text-white/70 border-t border-white/10">
                  <FileCheck2 className="w-4 h-4 text-brand-red shrink-0" />
                  <span>Direct Fire Department Liaison & Technical Audits</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Estimator Tool */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col gap-4"
          >
            {/* Input & Parameters Card */}
            <div className="rounded-[1.75rem] p-6 sm:p-8 space-y-6 bg-white/[0.04] border border-white/10 backdrop-blur-sm">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <h3 className="font-display font-bold text-lg text-white">Live Facility Parameters</h3>
                <span className="text-[10px] text-brand-red font-mono-tactical font-bold bg-white/10 border border-white/10 px-2.5 py-1 rounded-full">
                  NBC 2016 STANDARDS
                </span>
              </div>

              {/* Property Type Selection */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/60 uppercase tracking-wider flex items-center gap-2">
                  <Building className="w-3.5 h-3.5 text-brass" />
                  Property / Occupancy Classification
                </label>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full rounded-2xl px-4 py-3 text-sm font-semibold cursor-pointer appearance-none bg-white/[0.06] border border-white/10 text-white"
                >
                  <option className="bg-ink text-white" value="commercial">Commercial Office / IT Park</option>
                  <option className="bg-ink text-white" value="industrial">Industrial Manufacturing Unit</option>
                  <option className="bg-ink text-white" value="dataCenter">Data Center & Server Facility</option>
                  <option className="bg-ink text-white" value="warehouse">High-Bay Warehouse & Logistics Hub</option>
                  <option className="bg-ink text-white" value="residential">High-Rise Residential Complex</option>
                </select>
              </div>

              {/* Built-Up Area Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-baseline">
                  <label className="text-xs font-bold text-white/60 uppercase tracking-wider">
                    Total Built-Up Area
                  </label>
                  <span className="text-brand-red font-bold text-sm">{area.toLocaleString()} sq ft</span>
                </div>
                <input
                  type="range" min="5000" max="500000" step="5000"
                  value={area}
                  onChange={(e) => setArea(Number(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer accent-brand-red"
                />
                <div className="flex justify-between text-[10px] font-medium text-white/40">
                  <span>5,000 sq ft</span><span>250,000 sq ft</span><span>500,000 sq ft</span>
                </div>
              </div>

              {/* Number of Floors Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-baseline">
                  <label className="text-xs font-bold text-white/60 uppercase tracking-wider">
                    Number of Floors
                  </label>
                  <span className="text-brass font-bold text-sm">{floors} {floors === 1 ? 'floor' : 'floors'}</span>
                </div>
                <input
                  type="range" min="1" max="40" step="1"
                  value={floors}
                  onChange={(e) => setFloors(Number(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer accent-brass"
                />
                <div className="flex justify-between text-[10px] font-medium text-white/40">
                  <span>1 Floor</span><span>20 Floors</span><span>40 Floors</span>
                </div>
              </div>
            </div>

            {/* Calculated Output Specs Card */}
            <div className="rounded-[1.75rem] p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-white/[0.04] border border-white/10 backdrop-blur-sm">
              <div>
                <div className="flex items-center gap-2 pb-4 border-b border-white/10">
                  <span className="w-2.5 h-2.5 led led-live" />
                  <h4 className="font-bold text-xs text-white uppercase tracking-widest">
                    Mandated Engineering Specification
                  </h4>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-white/40 font-bold uppercase">
                      <span>Pump Capacity</span>
                      <Gauge className="w-3.5 h-3.5 text-brand-red" />
                    </div>
                    <div className="text-2xl font-display font-extrabold text-white">
                      {results.lpm.toLocaleString()} <span className="text-xs text-brand-red">LPM</span>
                    </div>
                    <p className="text-[11px] text-white/40">Main electric & standby diesel pump</p>
                  </div>

                  <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-white/40 font-bold uppercase">
                      <span>Alarm Panel Loops</span>
                      <Radio className="w-3.5 h-3.5 text-brass" />
                    </div>
                    <div className="text-2xl font-display font-extrabold text-white">
                      {results.loops} <span className="text-xs text-brass">Loops</span>
                    </div>
                    <p className="text-[11px] text-white/40">~{results.detectorsEstimate} optical detectors</p>
                  </div>

                  <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-white/40 font-bold uppercase">
                      <span>Hydrant Distribution</span>
                      <Droplets className="w-3.5 h-3.5 text-white/60" />
                    </div>
                    <div className="text-2xl font-display font-extrabold text-white">
                      {results.hydrants} <span className="text-xs text-white/60">Points</span>
                    </div>
                    <p className="text-[11px] text-white/40">Yard & internal landing valves</p>
                  </div>

                  <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-white/40 font-bold uppercase">
                      <span>Water Storage Tank</span>
                      <Droplets className="w-3.5 h-3.5 text-brass" />
                    </div>
                    <div className="text-2xl font-display font-extrabold text-white">
                      {(results.tankCapacityLiters / 1000).toFixed(0)}k <span className="text-xs text-brass">Liters</span>
                    </div>
                    <p className="text-[11px] text-white/40">Underground static reserve</p>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-white/60">
                  <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0" />
                  <span>Includes BOQ cost breakdown &amp; authority compliance draft</span>
                </div>
                <button
                  onClick={() => onRequestQuote({ propertyType, area, floors, calculated: results })}
                  className="btn-brand bg-brand-red hover:bg-red-700 text-white w-full rounded-full text-sm font-semibold py-4 flex items-center justify-center gap-2 cursor-pointer shadow-md transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Technical Spec &amp; Quote to Email</span>
                </button>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}