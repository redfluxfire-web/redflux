import React from 'react';
import { motion } from 'framer-motion';
import { Download, ShieldCheck, Cpu, Flame, Droplets, Zap, CheckCircle2 } from 'lucide-react';

export default function ProductCatalog({ onOpenSpecModal }) {
  const products = [
    {
      id: 'hydrant-valves',
      title: 'High-Pressure Hydrant Valves & Riser Arrays',
      category: 'Hydraulic Suppression',
      code: 'IS 5290 / UL LISTED',
      description: 'Single and double-outlet gunmetal & stainless steel landing valves with instantaneous oblique outlets and internal orifice restriction plates.',
      specs: [
        'Working pressure: 16 bar (test pressure 25 bar)',
        'Material: gunmetal (BS 1400) / stainless steel grade 316',
        'Outlet: 63mm instantaneous female coupling',
        'Handwheel: heavy-duty cast iron, red epoxy coating',
      ],
      icon: Droplets,
    },
    {
      id: 'alarm-panel',
      title: 'Addressable Fire Alarm Panels & Smoke Detectors',
      category: 'Intelligent Detection',
      code: 'EN 54 / IS 2189',
      description: '1 to 8 loop addressable control panels with touchscreen display, integrated voice evacuation and optical smoke/heat multi-sensors.',
      specs: [
        'Loop capacity: up to 254 addressable devices per loop',
        'Networking: peer-to-peer up to 64 panels',
        'Protocol: Modbus RTU / BACnet IP / GSM telemetry',
        'Sensor: dual optical chamber & fixed-temperature heat',
      ],
      icon: RadioIcon,
    },
    {
      id: 'portable-extinguishers',
      title: 'Portable ABC Stored Pressure & CO2 Extinguishers',
      category: 'Portable Infrastructure',
      code: 'IS 15683 / BIS',
      description: 'Monoammonium phosphate ABC dry powder and seamless manganese steel CO2 gas extinguishers with magnetic mounting brackets.',
      specs: [
        'Capacity: 2kg, 4kg, 6kg, 9kg powder / 4.5kg CO2',
        'Discharge range: 4–6m with controllable valve',
        'Gauge: stainless steel internal bellows type',
        'Fire rating: 4A 144B class & high-voltage electrical',
      ],
      icon: Flame,
    },
    {
      id: 'fm200-cylinders',
      title: 'FM-200 Clean Agent Fire Suppression Cylinders',
      category: 'Gas Suppression',
      code: 'NFPA 2001 / ISO 14520',
      description: 'High-pressure clean gas cylinder banks with fast-acting solenoid valves, liquid level indicators and zero ozone depletion potential.',
      specs: [
        'Agent: HFC-227ea (FM-200) / FK-5-1-12',
        'Discharge speed: total extinguishment within 10 sec',
        'Cylinder size: 40L, 80L, 140L, 180L seamless steel',
        'Actuation: electric solenoid, manual & thermal cable',
      ],
      icon: ShieldCheck,
    },
    {
      id: 'pump-controllers',
      title: 'Automatic Fire Pump Sets & Jockey Controllers',
      category: 'Main Pumping Plant',
      code: 'IS 1520 / NFPA 20',
      description: 'Skid-mounted electric motor main pumps, standby diesel engine pumps and vertical multi-stage jockey pumps with auto Star-Delta starters.',
      specs: [
        'Capacity range: 1,620–5,000 LPM @ 60–140m head',
        'Engine: water-cooled 4-stroke turbocharged diesel',
        'Controller: PLC-based with trickle-charge battery',
        'Skid frame: heavy structural channel steel base',
      ],
      icon: Cpu,
    },
    {
      id: 'vesda-system',
      title: 'VESDA Aspirating Ultra-Early Smoke Detection',
      category: 'Air Sampling',
      code: 'FM 3010 / UL 268A',
      description: 'Continuous air sampling aspirating smoke detectors designed for cleanrooms, data halls and high-airflow server rack environments.',
      specs: [
        'Sensitivity: 0.005%–20% obs/m ultra-high range',
        'Coverage: up to 2,000 sq. m per aspirator unit',
        'Pipe network: 4 sampling pipes, micro-orifices',
        'Filters: dual-stage replaceable dust & clean air',
      ],
      icon: Zap,
    },
  ];

  return (
    <section id="catalog" className="py-24 bg-ink relative overflow-hidden">
      {/* Ambient dark-theme accent glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,_rgba(214,60,45,0.12),_transparent_55%)] pointer-events-none" />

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
            Equipment Portfolio
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight mt-4">
            Systems &amp; hardware catalog
          </h2>
          <p className="text-white/60 text-base mt-3 leading-relaxed">
            Certified commercial fire protection equipment, hydraulic valves, addressable detection nodes and clean gas suppression cylinders.
          </p>
        </motion.div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, idx) => {
            const Icon = product.icon;
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-[1.5rem] p-6 flex flex-col justify-between service-card-hover bg-white/[0.04] border border-white/10 backdrop-blur-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-[10px] font-semibold text-white/50 bg-white/10 border border-white/10 rounded-full px-2.5 py-1">
                      {product.code}
                    </span>
                  </div>

                  <div className="mt-5 space-y-1">
                    <span className="text-[10px] font-bold text-brass uppercase tracking-wider">
                      {product.category}
                    </span>
                    <h3 className="text-base font-display font-bold text-white leading-snug tracking-tight">
                      {product.title}
                    </h3>
                  </div>

                  <p className="text-xs text-white/60 mt-3 leading-relaxed">{product.description}</p>

                  <div className="mt-4 pt-4 border-t border-white/10 space-y-2">
                    <ul className="space-y-1.5">
                      {product.specs.map((spec, i) => (
                        <li key={i} className="text-[11px] text-white/60 flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brass shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10">
                  <button
                    onClick={() => onOpenSpecModal(product)}
                    className="w-full rounded-full text-xs font-semibold py-3 flex items-center justify-center gap-2 cursor-pointer bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF Spec Sheet</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

function RadioIcon(props) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9" />
      <path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5" />
      <circle cx="12" cy="12" r="2" />
      <path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5" />
      <path d="M19.1 4.9c3.9 3.9 3.9 10.3 0 14.2" />
    </svg>
  );
}
