import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Gauge, CheckCircle2, AlertTriangle, Send, Droplets, Radio, Building, ShieldCheck, Award, FileCheck2, Layers, FlaskConical, Ruler, MoveHorizontal } from 'lucide-react';

// Demo placeholder only — swap for the real compliance/inspection
// photo when it's ready. Picsum is a free placeholder-image service,
// safe to ship as a temporary stand-in.
const DEMO_COMPLIANCE_IMAGE = 'https://picsum.photos/seed/redflux-inspection/900/600?grayscale';

// ---------------------------------------------------------------------------
// NBC 2016, Part 4 (Fire and Life Safety) — indicative sizing bands.
// These are simplified, engineer-reviewable estimates modelled on Table 7
// (Minimum Requirements for Fire Fighting Installations), standard
// hydrant/hose-reel/hazard-classification practice (IS 3844 / IS 15105),
// and Part 4 §4 open-space / fire-tender access norms. They are NOT a
// substitute for a certified hydraulic design — the UI carries a
// disclaimer to that effect.
// ---------------------------------------------------------------------------

const AVG_FLOOR_HEIGHT_M = 3.3;
const SQFT_TO_SQM = 0.092903;
const YARD_HYDRANT_SPACING_M = 45; // max interval along external periphery, IS 3844

// Hazard classification (drives pump LPM & water density) — occupancy type
// input maps to one of these per IS 3844 / NBC guidance.
const HAZARD_PROFILES = {
  light: { label: 'Light Hazard', basePumpLpm: 900, tankFactor: 0.8, hydrantCoverageSqm: 12000 },
  ordinary: { label: 'Ordinary Hazard', basePumpLpm: 2280, tankFactor: 1.0, hydrantCoverageSqm: 8500 },
  high: { label: 'High Hazard', basePumpLpm: 4500, tankFactor: 1.5, hydrantCoverageSqm: 6000 },
};
const HAZARD_ORDER = ['light', 'ordinary', 'high'];
function maxHazard(a, b) {
  return HAZARD_ORDER.indexOf(a) >= HAZARD_ORDER.indexOf(b) ? a : b;
}

const OCCUPANCY_OPTIONS = [
  { value: 'residential', label: 'Residential (High-Rise Apartments)', hazard: 'light' },
  { value: 'business', label: 'Business / Office / IT Park', hazard: 'light' },
  { value: 'mercantile', label: 'Mercantile / Retail / Mall', hazard: 'ordinary' },
  { value: 'assembly', label: 'Assembly (Hotel, Auditorium, Hospital)', hazard: 'ordinary' },
  { value: 'industrialOrdinary', label: 'Industrial — Ordinary Hazard', hazard: 'ordinary' },
  { value: 'industrialHigh', label: 'Industrial / Storage — High Hazard', hazard: 'high' },
];

// Building/property type sets a hazard FLOOR (some uses are never "light"
// hazard regardless of occupancy pick) and a supplementary-system note,
// plus a water-storage multiplier for the added risk profile.
const PROPERTY_TYPE_META = {
  commercial: { label: 'Commercial Office / IT Park', minHazard: 'light', tankMultiplier: 1, note: 'Standard wet-riser system with electric + diesel driven pump set.' },
  industrial: { label: 'Industrial Manufacturing Unit', minHazard: 'ordinary', tankMultiplier: 1.1, note: 'Foam-compatible hydrant outlets recommended near flammable process areas.' },
  dataCenter: { label: 'Data Center & Server Facility', minHazard: 'ordinary', tankMultiplier: 1, note: 'Clean-agent (NOVEC 1230 / FM-200) suppression + VESDA aspirating detection required in server halls, supplementary to the wet system.' },
  warehouse: { label: 'High-Bay Warehouse & Logistics Hub', minHazard: 'high', tankMultiplier: 1.25, note: 'High-piled storage classification — in-rack sprinklers and elevated water density mandated.' },
  residential: { label: 'High-Rise Residential Complex', minHazard: 'light', tankMultiplier: 1, note: 'Dry riser + wet riser combination; refuge area required above 24 m per Part 4 §4.' },
};

// Underground static tank + terrace tank bands by building height, per the
// stepped values used across NBC Table 7 occupancy rows (50 kL / 100 kL /
// 150 kL / 200 kL / 250 kL underground; 5 kL–25 kL terrace).
function tankBandsForHeight(heightM) {
  if (heightM < 15) return { ug: 50000, terrace: 5000 };
  if (heightM < 24) return { ug: 100000, terrace: 10000 };
  if (heightM < 45) return { ug: 150000, terrace: 15000 };
  if (heightM < 60) return { ug: 200000, terrace: 20000 };
  if (heightM < 90) return { ug: 225000, terrace: 20000 };
  return { ug: 250000, terrace: 25000 };
}

// Minimum clear motorable open space required around the building for
// fire-tender access/turning, per NBC 2016 Part 4 §4 (scales with height).
function requiredOpenSpaceM(heightM) {
  if (heightM < 15) return 4.5;
  if (heightM < 45) return 6;
  return 9;
}

function calculateNbcRequirements({ propertyType, area, plotArea, floors, basements, occupancyValue }) {
  const occupancy = OCCUPANCY_OPTIONS.find((o) => o.value === occupancyValue) ?? OCCUPANCY_OPTIONS[0];
  const propMeta = PROPERTY_TYPE_META[propertyType] ?? PROPERTY_TYPE_META.commercial;
  const hazardKey = maxHazard(occupancy.hazard, propMeta.minHazard);
  const hazard = HAZARD_PROFILES[hazardKey];

  const buildingHeightM = Math.round(floors * AVG_FLOOR_HEIGHT_M);
  const isHighRise = buildingHeightM >= 15;

  // --- Plot geometry (footprint vs. plot, open space, ground coverage) ---
  const footprintSqft = floors > 0 ? area / floors : area;
  const footprintSqm = footprintSqft * SQFT_TO_SQM;
  const plotSqm = plotArea * SQFT_TO_SQM;
  const plotSufficient = plotSqm >= footprintSqm;

  const groundCoveragePct = plotSufficient
    ? Math.min(100, Math.round((footprintSqm / plotSqm) * 1000) / 10)
    : 100;

  // Approximate both plot and footprint as squares to derive a clear
  // perimeter open-space band — a simplified stand-in for an actual site
  // layout / setback drawing.
  const plotSideM = Math.sqrt(plotSqm);
  const footprintSideM = Math.sqrt(footprintSqm);
  const openSpaceWidthM = plotSufficient
    ? Math.round(((plotSideM - footprintSideM) / 2) * 10) / 10
    : 0;
  const minOpenSpaceM = requiredOpenSpaceM(buildingHeightM);
  const fireTenderCompliant = plotSufficient && openSpaceWidthM >= minOpenSpaceM;

  const perimeterM = plotSufficient ? Math.round(4 * plotSideM) : 0;

  // Pump capacity (LPM) — hazard base + area/height scaling.
  const pumpLpm = Math.round(
    (hazard.basePumpLpm + (area / 10000) * 90 + floors * 55) / 10
  ) * 10;

  // Water storage — height band, scaled for hazard density, footprint and
  // property-type risk multiplier, plus a static reserve allowance per
  // basement level.
  const bands = tankBandsForHeight(buildingHeightM);
  const areaAddOn = Math.min(50000, Math.round((area / 50000)) * 10000);
  const undergroundTankLiters =
    Math.round(((bands.ug + areaAddOn) * hazard.tankFactor * propMeta.tankMultiplier) / 1000) * 1000 + basements * 25000;
  const terraceTankLiters = bands.terrace;

  // Hydrant valve count — internal landing valves (2 staircases/floor),
  // yard hydrants along the site periphery at max 45 m spacing (IS 3844),
  // basement hydrants.
  const internalLandingValves = floors * 2;
  const yardHydrants = plotSufficient
    ? Math.max(2, Math.ceil(perimeterM / YARD_HYDRANT_SPACING_M))
    : Math.max(2, Math.ceil(area / hazard.hydrantCoverageSqm)); // fallback if plot data is inconsistent
  const basementHydrants = basements * 2;
  const hydrantCount = internalLandingValves + yardHydrants + basementHydrants;

  // Hose reel count — ~800 sqm coverage per reel per floor (30 m hose +
  // 6 m jet throw), one per staircase minimum, plus basement reels.
  const areaPerFloor = floors > 0 ? area / floors : area;
  const reelsPerFloor = Math.max(1, Math.ceil(areaPerFloor / 8000));
  const hoseReelCount = reelsPerFloor * floors + basements;

  // Fire alarm panel loops — ~2,000 sqm addressable loop coverage, plus a
  // loop allowance for tall buildings (riser cable runs).
  const loopCount = Math.max(2, Math.ceil(area / 20000) + Math.ceil(floors / 10));
  const detectorsEstimate = Math.ceil(area / 450);

  return {
    buildingHeightM,
    isHighRise,
    hazardLabel: hazard.label,
    propertyNote: propMeta.note,
    pumpLpm,
    undergroundTankLiters,
    terraceTankLiters,
    hydrantCount,
    yardHydrants,
    hoseReelCount,
    loopCount,
    detectorsEstimate,
    footprintSqft: Math.round(footprintSqft),
    groundCoveragePct,
    openSpaceWidthM,
    minOpenSpaceM,
    fireTenderCompliant,
    plotSufficient,
    perimeterM,
  };
}

export default function ComplianceEstimator({ onRequestQuote }) {
  const [propertyType, setPropertyType] = useState('commercial');
  const [occupancyValue, setOccupancyValue] = useState('business');
  const [area, setArea] = useState(45000);
  const [plotArea, setPlotArea] = useState(20000);
  const [floors, setFloors] = useState(6);
  const [basements, setBasements] = useState(1);

  const results = calculateNbcRequirements({ propertyType, area, plotArea, floors, basements, occupancyValue });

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
            Our Class-A licensed engineers verify infrastructure against NBC 2016 Part 4 standards. Calculate your mandated pump capacity, water storage, hydrant distribution, open-space/fire-tender access, and alarm loops instantly.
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
                  Building Type
                </label>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full rounded-2xl px-4 py-3 text-sm font-semibold cursor-pointer appearance-none bg-white/[0.06] border border-white/10 text-white"
                >
                  {Object.entries(PROPERTY_TYPE_META).map(([value, meta]) => (
                    <option className="bg-ink text-white" key={value} value={value}>{meta.label}</option>
                  ))}
                </select>
                <p className="text-[10px] text-white/40">
                  Sets a minimum hazard floor and any supplementary suppression system.
                </p>
              </div>

              {/* Occupancy / Hazard Classification */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/60 uppercase tracking-wider flex items-center gap-2">
                  <FlaskConical className="w-3.5 h-3.5 text-brass" />
                  Occupancy &amp; Hazard Classification
                </label>
                <select
                  value={occupancyValue}
                  onChange={(e) => setOccupancyValue(e.target.value)}
                  className="w-full rounded-2xl px-4 py-3 text-sm font-semibold cursor-pointer appearance-none bg-white/[0.06] border border-white/10 text-white"
                >
                  {OCCUPANCY_OPTIONS.map((opt) => (
                    <option className="bg-ink text-white" key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <p className="text-[10px] text-white/40">
                  Sets fire load density per IS 3844 / NBC Table 7 — combined with Building Type to pick the higher of the two hazard classes for pump LPM and water storage.
                </p>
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

              {/* Plot Area Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-baseline">
                  <label className="text-xs font-bold text-white/60 uppercase tracking-wider flex items-center gap-2">
                    <Ruler className="w-3.5 h-3.5 text-brass" />
                    Plot / Site Area
                  </label>
                  <span className="text-brass font-bold text-sm">{plotArea.toLocaleString()} sq ft</span>
                </div>
                <input
                  type="range" min="2000" max="300000" step="1000"
                  value={plotArea}
                  onChange={(e) => setPlotArea(Number(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer accent-brass"
                />
                <div className="flex justify-between text-[10px] font-medium text-white/40">
                  <span>2,000 sq ft</span><span>150,000 sq ft</span><span>300,000 sq ft</span>
                </div>
                <p className="text-[10px] text-white/40">
                  Total land parcel — drives ground coverage, open/setback space, and periphery hydrant spacing (max 45 m per IS 3844).
                </p>
                {!results.plotSufficient && (
                  <p className="text-[10px] text-brand-red font-semibold flex items-center gap-1.5 pt-1">
                    <AlertTriangle className="w-3 h-3" /> Plot area is smaller than the floor footprint ({results.footprintSqft.toLocaleString()} sq ft) — increase plot area or reduce built-up area/floors.
                  </p>
                )}
              </div>

              {/* Number of Floors Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-baseline">
                  <label className="text-xs font-bold text-white/60 uppercase tracking-wider">
                    Number of Floors (Above Ground)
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

              {/* Basement Count Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-baseline">
                  <label className="text-xs font-bold text-white/60 uppercase tracking-wider flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5 text-brass" />
                    Basement Levels
                  </label>
                  <span className="text-brass font-bold text-sm">{basements} {basements === 1 ? 'level' : 'levels'}</span>
                </div>
                <input
                  type="range" min="0" max="5" step="1"
                  value={basements}
                  onChange={(e) => setBasements(Number(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer accent-brass"
                />
                <div className="flex justify-between text-[10px] font-medium text-white/40">
                  <span>0 (None)</span><span>2-3</span><span>5 Levels</span>
                </div>
              </div>
            </div>

            {/* Calculated Output Specs Card */}
            <div className="rounded-[1.75rem] p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-white/[0.04] border border-white/10 backdrop-blur-sm">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 led led-live" />
                    <h4 className="font-bold text-xs text-white uppercase tracking-widest">
                      Mandated Engineering Specification
                    </h4>
                  </div>
                  <span className="text-[10px] text-white/40 font-semibold">
                    {results.buildingHeightM} m {results.isHighRise ? '· High-Rise' : ''} · {results.hazardLabel}
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-white/40 font-bold uppercase">
                      <span>Pump Capacity</span>
                      <Gauge className="w-3.5 h-3.5 text-brand-red" />
                    </div>
                    <div className="text-2xl font-display font-extrabold text-white">
                      {results.pumpLpm.toLocaleString()} <span className="text-xs text-brand-red">LPM</span>
                    </div>
                    <p className="text-[11px] text-white/40">Main electric & standby diesel pump</p>
                  </div>

                  <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-white/40 font-bold uppercase">
                      <span>Underground Tank</span>
                      <Droplets className="w-3.5 h-3.5 text-white/60" />
                    </div>
                    <div className="text-2xl font-display font-extrabold text-white">
                      {(results.undergroundTankLiters / 1000).toFixed(0)}k <span className="text-xs text-white/60">Liters</span>
                    </div>
                    <p className="text-[11px] text-white/40">Static reserve, incl. basement & building-type allowance</p>
                  </div>

                  <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-white/40 font-bold uppercase">
                      <span>Terrace Tank</span>
                      <Droplets className="w-3.5 h-3.5 text-brass" />
                    </div>
                    <div className="text-2xl font-display font-extrabold text-white">
                      {(results.terraceTankLiters / 1000).toFixed(0)}k <span className="text-xs text-brass">Liters</span>
                    </div>
                    <p className="text-[11px] text-white/40">Gravity down-comer reserve</p>
                  </div>

                  <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-white/40 font-bold uppercase">
                      <span>Hydrant Valves</span>
                      <Droplets className="w-3.5 h-3.5 text-white/60" />
                    </div>
                    <div className="text-2xl font-display font-extrabold text-white">
                      {results.hydrantCount} <span className="text-xs text-white/60">Points</span>
                    </div>
                    <p className="text-[11px] text-white/40">
                      {results.plotSufficient
                        ? `Landing valves + ${results.yardHydrants} yard hydrants @ ≤45m periphery + basement`
                        : 'Landing valves, area-based yard estimate & basement'}
                    </p>
                  </div>

                  <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-white/40 font-bold uppercase">
                      <span>Ground Coverage</span>
                      <Layers className="w-3.5 h-3.5 text-brass" />
                    </div>
                    <div className="text-2xl font-display font-extrabold text-white">
                      {results.groundCoveragePct}<span className="text-xs text-brass">%</span>
                    </div>
                    <p className="text-[11px] text-white/40">{results.footprintSqft.toLocaleString()} sq ft footprint / plot area</p>
                  </div>

                  <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-white/40 font-bold uppercase">
                      <span>Open / Fire-Tender Access</span>
                      <MoveHorizontal className="w-3.5 h-3.5 text-brand-red" />
                    </div>
                    <div className={`text-2xl font-display font-extrabold ${results.fireTenderCompliant ? 'text-white' : 'text-brand-red'}`}>
                      {results.openSpaceWidthM}<span className="text-xs text-white/60"> m</span>
                    </div>
                    <p className="text-[11px] text-white/40">
                      Min. {results.minOpenSpaceM} m required — {results.fireTenderCompliant ? 'compliant' : 'below minimum'}
                    </p>
                  </div>

                  <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-white/40 font-bold uppercase">
                      <span>Hose Reels</span>
                      <ShieldCheck className="w-3.5 h-3.5 text-brand-red" />
                    </div>
                    <div className="text-2xl font-display font-extrabold text-white">
                      {results.hoseReelCount} <span className="text-xs text-brand-red">Units</span>
                    </div>
                    <p className="text-[11px] text-white/40">First-aid firefighting, per floor & basement</p>
                  </div>

                  <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-white/40 font-bold uppercase">
                      <span>Alarm Panel Loops</span>
                      <Radio className="w-3.5 h-3.5 text-brass" />
                    </div>
                    <div className="text-2xl font-display font-extrabold text-white">
                      {results.loopCount} <span className="text-xs text-brass">Loops</span>
                    </div>
                    <p className="text-[11px] text-white/40">~{results.detectorsEstimate} optical detectors</p>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-white/70">
                  <FileCheck2 className="w-4 h-4 text-brass shrink-0" />
                  <span>{results.propertyNote}</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-white/60">
                  <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0" />
                  <span>Indicative per NBC 2016 Part 4 — final BOQ subject to certified hydraulic design & authority review</span>
                </div>
                <button
                  onClick={() => onRequestQuote({ propertyType, occupancyValue, area, plotArea, floors, basements, calculated: results })}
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