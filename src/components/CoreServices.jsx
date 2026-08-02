import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, Shield, Radio, Cpu, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function CoreServices({ onOpenQuoteModal }) {
  const coreServices = [
    {
      id: 'hydrant-systems',
      title: 'Hydrant Systems & Risers',
      category: 'Hydraulic Suppression',
      code: 'IS 5290 / UL LISTED',
      description: 'Single and double-outlet gunmetal & stainless steel landing valves with 16-bar hydrostatic rating and instantaneous hose outlets.',
      image: '/services/hydrant_systems.png',
      svgFallback: '/services/hydrant_systems.svg',
      icon: Droplets,
      specs: ['16 Bar Hydrostatic Rating', '63mm Instantaneous Outlets', 'Cast Iron Epoxy Handwheel'],
    },
    {
      id: 'sprinklers',
      title: 'Automatic Sprinklers',
      category: 'Thermal Extinguishment',
      code: 'NFPA 13 / IS 15105',
      description: 'Quick-response glass bulb sprinklers, ESFR high-bay arrays, and double-interlock pre-action dry valve systems.',
      image: '/services/sprinklers.png',
      svgFallback: '/services/sprinklers.svg',
      icon: Shield,
      specs: ['Quick-Response Bulb (68°C)', 'ESFR K-17 & K-25 Rated', 'Pre-Action Dry Valve Array'],
    },
    {
      id: 'alarm-panels',
      title: 'Alarm Panels & Sensors',
      category: 'Intelligent Detection',
      code: 'EN 54 / IS 2189',
      description: '1 to 8 loop addressable control nodes featuring touchscreen UI, dual optical smoke chambers, and Modbus/BACnet telemetry.',
      image: '/services/alarm_panels.png',
      svgFallback: '/services/alarm_panels.svg',
      icon: Radio,
      specs: ['254 Addressable Devices/Loop', 'Modbus RTU & BACnet Telemetry', 'Dual-Chamber Optical Smoke'],
    },
    {
      id: 'pump-rooms',
      title: 'Pump Room Engineering',
      category: 'Main Pumping Plant',
      code: 'NFPA 20 / IS 1520',
      description: 'Skid-mounted main electric pumps, standby diesel engine pumps and vertical multi-stage jockey controllers with PLC starters.',
      image: '/services/pump_rooms.png',
      svgFallback: '/services/pump_rooms.svg',
      icon: Cpu,
      specs: ['1,620 - 5,000 LPM Capacity', 'Auto PLC Diesel Engine Starter', 'Heavy Structural Skid Frame'],
    },
  ];

  return (
    <section id="services" className="py-24 bg-ink relative overflow-hidden">
      {/* Ambient dark-theme accent glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,_rgba(214,60,45,0.12),_transparent_55%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-14"
        >
          <span className="inline-block text-xs font-bold text-brand-red uppercase tracking-widest bg-white/10 border border-white/10 rounded-full px-3 py-1">
            Core Turnkey Capabilities
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight mt-4">
            Certified Fire Protection Engineering
          </h2>
          <p className="text-white/60 text-base mt-3 leading-relaxed">
            Full lifecycle EPC engineering, hydraulic calculations, equipment supply, and statutory authority testing across commercial and industrial facilities.
          </p>
        </motion.div>

        {/* Visual Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-[1.75rem] overflow-hidden flex flex-col justify-between service-card-hover group bg-white/[0.04] border border-white/10 backdrop-blur-sm"
              >
                <div>
                  {/* Image Container Reserved for Service Imagery */}
                  <div className="relative h-48 w-full overflow-hidden bg-ink">
                    <img
                      src={service.image}
                      onError={(e) => { e.target.src = service.svgFallback; }}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                    
                    {/* Top Overlay Badge */}
                    <div className="absolute top-3 right-3">
                      <span className="text-[10px] font-bold text-white/80 bg-ink/70 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
                        {service.code}
                      </span>
                    </div>

                    {/* Service Icon floating badge */}
                    <div className="absolute bottom-3 left-3 flex items-center gap-2">
                      <div className="w-9 h-9 rounded-xl bg-brand-red text-white flex items-center justify-center shadow-md">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-bold text-white uppercase tracking-wide drop-shadow">
                        {service.category}
                      </span>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-6 space-y-3">
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-brand-red transition-colors leading-tight">
                      {service.title}
                    </h3>
                    <p className="text-xs text-white/60 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Specs Checklist */}
                    <div className="pt-3 border-t border-white/10 space-y-2">
                      {service.specs.map((spec, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-[11px] text-white/60">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-red shrink-0" />
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="px-6 pb-6 pt-2">
                  <button
                    onClick={onOpenQuoteModal}
                    className="w-full rounded-full bg-white/10 hover:bg-brand-red text-white text-xs font-semibold py-3 px-4 flex items-center justify-center gap-2 transition-all cursor-pointer group/btn border border-white/10"
                  >
                    <span>Request Spec & Quote</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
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