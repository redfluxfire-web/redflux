import React, { useState } from 'react';
import { Gauge, CheckCircle2, Send, Droplets, Radio, Building } from 'lucide-react';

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
    <section id="estimator" className="py-24 bg-paper-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="max-w-2xl mb-12">
          <span className="inline-block text-xs font-bold text-brand uppercase tracking-widest bg-blush rounded-full px-3 py-1">
            Live Estimator
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-ink tracking-tight mt-4">
            Fire code compliance estimator
          </h2>
          <p className="text-ink-soft text-base mt-3 leading-relaxed">
            Enter facility metrics to calculate NBC 2016 code-mandated pump capacity, alarm loops and hydrant distribution.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">

          {/* Input panel */}
          <div className="lg:col-span-5 card rounded-[1.75rem] p-6 sm:p-8 space-y-7">
            <div className="flex items-center justify-between pb-4 border-b border-line">
              <h3 className="font-display font-bold text-lg text-ink">Facility Parameters</h3>
              <span className="text-[10px] text-ink-faint font-mono-tactical">NBC 2016</span>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-ink-soft uppercase tracking-wider flex items-center gap-2">
                <Building className="w-3.5 h-3.5 text-brass" />
                Property / Occupancy Classification
              </label>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="field w-full rounded-2xl px-4 py-3.5 text-sm font-medium cursor-pointer appearance-none"
              >
                <option value="commercial">Commercial Office / IT Park</option>
                <option value="industrial">Industrial Manufacturing Unit</option>
                <option value="dataCenter">Data Center & Server Facility</option>
                <option value="warehouse">High-Bay Warehouse & Logistics Hub</option>
                <option value="residential">High-Rise Residential Complex</option>
              </select>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <label className="text-xs font-bold text-ink-soft uppercase tracking-wider">
                  Total Built-Up Area
                </label>
                <span className="text-brand font-bold text-sm">{area.toLocaleString()} sq ft</span>
              </div>
              <input
                type="range" min="5000" max="500000" step="5000"
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="w-full h-1.5 bg-line rounded-full appearance-none cursor-pointer accent-brand"
              />
              <div className="flex justify-between text-[10px] font-medium text-ink-faint">
                <span>5,000</span><span>250,000</span><span>500,000</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <label className="text-xs font-bold text-ink-soft uppercase tracking-wider">
                  Number of Floors
                </label>
                <span className="text-brass font-bold text-sm">{floors} {floors === 1 ? 'floor' : 'floors'}</span>
              </div>
              <input
                type="range" min="1" max="40" step="1"
                value={floors}
                onChange={(e) => setFloors(Number(e.target.value))}
                className="w-full h-1.5 bg-line rounded-full appearance-none cursor-pointer accent-brass"
              />
              <div className="flex justify-between text-[10px] font-medium text-ink-faint">
                <span>1</span><span>20</span><span>40</span>
              </div>
            </div>
          </div>

          {/* Output panel */}
          <div className="lg:col-span-7 panel-mist rounded-[1.75rem] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center gap-2 pb-4 border-b border-white/60">
                <span className="w-2 h-2 led led-live" />
                <h3 className="font-bold text-xs text-ink uppercase tracking-widest">
                  Engineering Specification Output
                </h3>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-white rounded-2xl p-4 space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-ink-faint font-semibold uppercase">
                    <span>Pump Capacity</span>
                    <Gauge className="w-3.5 h-3.5 text-brand" />
                  </div>
                  <div className="text-2xl font-display font-extrabold text-ink">
                    {results.lpm.toLocaleString()} <span className="text-xs text-brand">LPM</span>
                  </div>
                  <p className="text-[11px] text-ink-faint">Main electric & standby diesel pump</p>
                </div>

                <div className="bg-white rounded-2xl p-4 space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-ink-faint font-semibold uppercase">
                    <span>Alarm Panel Loops</span>
                    <Radio className="w-3.5 h-3.5 text-brass" />
                  </div>
                  <div className="text-2xl font-display font-extrabold text-ink">
                    {results.loops} <span className="text-xs text-brass">Loops</span>
                  </div>
                  <p className="text-[11px] text-ink-faint">~{results.detectorsEstimate} optical detectors</p>
                </div>

                <div className="bg-white rounded-2xl p-4 space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-ink-faint font-semibold uppercase">
                    <span>Hydrant Distribution</span>
                    <Droplets className="w-3.5 h-3.5 text-ink-soft" />
                  </div>
                  <div className="text-2xl font-display font-extrabold text-ink">
                    {results.hydrants} <span className="text-xs text-ink-soft">Points</span>
                  </div>
                  <p className="text-[11px] text-ink-faint">Yard & internal landing valves</p>
                </div>

                <div className="bg-white rounded-2xl p-4 space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-ink-faint font-semibold uppercase">
                    <span>Water Storage Tank</span>
                    <Droplets className="w-3.5 h-3.5 text-brass" />
                  </div>
                  <div className="text-2xl font-display font-extrabold text-ink">
                    {(results.tankCapacityLiters / 1000).toFixed(0)}k <span className="text-xs text-brass">Liters</span>
                  </div>
                  <p className="text-[11px] text-ink-faint">Underground static reserve</p>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-white/60 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-ink-soft">
                <CheckCircle2 className="w-4 h-4 text-brass" />
                <span>Includes Bill of Quantities (BOQ) & compliance certificate draft</span>
              </div>
              <button
                onClick={() => onRequestQuote({ propertyType, area, floors, calculated: results })}
                className="btn-brand w-full rounded-full text-sm font-semibold py-4 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Technical Spec &amp; Quote to Email</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
