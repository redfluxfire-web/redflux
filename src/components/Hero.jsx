import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight, Play, Building2, ShieldCheck, HardHat, PhoneCall,
  Radio, Droplets, Flame, Zap
} from 'lucide-react';

const CALLOUTS = [
  {
    icon: Radio,
    title: 'Fire Alarm',
    subtitle: 'Early Detection',
    style: 'top-[18%] left-[45%]',
    line: 'right', // Line extends to the right towards the building
    lineWidth: 'w-12 lg:w-24'
  },
  {
    icon: Droplets,
    title: 'Sprinkler System',
    subtitle: 'Automatic Suppression',
    style: 'top-[28%] right-[2%]',
    line: 'left',
    lineWidth: 'w-8 lg:w-16'
  },
  {
    icon: Flame,
    title: 'Fire Hydrant',
    subtitle: 'Life Safety',
    style: 'top-[52%] right-[2%]',
    line: 'left',
    lineWidth: 'w-12 lg:w-32'
  },
  {
    icon: Zap,
    title: 'Fire Pump Room',
    subtitle: 'Powering Protection',
    style: 'top-[75%] right-[2%]',
    line: 'left',
    lineWidth: 'w-10 lg:w-24'
  },
];

const STATS = [
  {
    icon: Building2,
    title: 'NBC 2016',
    subtitle: 'Compliant Design',
  },
  {
    icon: ShieldCheck,
    title: '25+ Safety Systems',
    subtitle: 'Under One Roof',
  },
  {
    icon: HardHat,
    title: 'Expert Engineering',
    subtitle: '& Project Execution',
  },
  {
    icon: PhoneCall,
    title: '24x7 Support',
    subtitle: 'Always at Your Service',
  },
];

export default function Hero({ onOpenEstimator, onExploreProjects }) {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#0a0f16]">
      
      {/* Background Image & Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="/image_0.jpeg"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop'; }}
          alt="Fire protection systems background"
          className="w-full h-full object-cover object-center"
        />
        {/* Gradients to match the dark, moody feel of the image */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070b14] via-[#070b14]/80 to-transparent w-[80%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-transparent to-transparent h-full" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12 pt-20 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          {/* Left Column — Headline & CTAs */}
          <div className="space-y-8">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-sans font-bold text-white leading-[1.1] tracking-tight text-5xl sm:text-6xl lg:text-[4.5rem]"
            >
              Engineering <br />
              Fire Protection <br />
              Beyond <span className="text-[#e62020]">Compliance.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 sm:gap-4 text-white/90 text-sm sm:text-lg font-medium"
            >
              <span>Design</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
              <span>Supply</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
              <span>Installation</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
              <span>Testing</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
              <span>AMC</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="text-white/70 text-lg sm:text-xl max-w-lg leading-relaxed"
            >
              Digital fire engineering for commercial, residential, industrial and mission-critical facilities.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="pt-2 flex flex-wrap items-center gap-5"
            >
              <button
                onClick={onOpenEstimator}
                className="group bg-[#db1a1a] text-white rounded-full text-base font-semibold px-8 py-3.5 flex items-center gap-2 cursor-pointer shadow-[0_4px_30px_rgba(219,26,26,0.5)] hover:bg-[#b91515] hover:shadow-[0_4px_40px_rgba(219,26,26,0.7)] transition-all"
              >
                <span>Calculate My Fire Requirement</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onExploreProjects}
                className="border border-white/40 text-white rounded-full text-base font-semibold px-8 py-3.5 flex items-center gap-3 cursor-pointer hover:bg-white/10 transition-colors backdrop-blur-sm"
              >
                <span>Explore Projects</span>
                <Play className="w-4 h-4 fill-white text-white" />
              </button>
            </motion.div>
          </div>

          {/* Right Column — Floating Callouts */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 z-0 pointer-events-none hidden lg:block"
          >
            {CALLOUTS.map(({ icon: Icon, title, subtitle, style, line, lineWidth }) => (
              <div
                key={title}
                className={`absolute ${style} flex items-center`}
              >
                {/* Left Connector Line */}
                {line === 'left' && (
                  <div className={`relative ${lineWidth} border-t border-white/30`}>
                     <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white/70 rounded-full" />
                  </div>
                )}

                {/* Callout Box */}
                <div className="flex items-center gap-3 bg-[#0a111a]/80 backdrop-blur-md border border-white/10 rounded-xl px-4 py-3 shadow-2xl">
                  <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-[#e62020]" />
                  </div>
                  <div className="leading-tight whitespace-nowrap">
                    <p className="text-white text-sm font-semibold">{title}</p>
                    <p className="text-white/60 text-xs">{subtitle}</p>
                  </div>
                </div>

                {/* Right Connector Line */}
                {line === 'right' && (
                  <div className={`relative ${lineWidth} border-t border-white/30`}>
                     <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white/70 rounded-full" />
                  </div>
                )}
              </div>
            ))}
          </motion.div>

        </div>
      </div>

      {/* Floating Bottom Stats Strip */}
      <div className="absolute bottom-6 left-0 right-0 px-4 flex justify-center z-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[1200px] bg-[#0c131d]/70 backdrop-blur-xl border border-white/10 rounded-3xl"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            {STATS.map(({ icon: Icon, title, subtitle }, index) => (
              <div key={title} className="flex items-center gap-4 px-6 py-5">
                <div className="flex items-center justify-center flex-shrink-0">
                  <Icon className="w-7 h-7 text-white/90" strokeWidth={1.5} />
                </div>
                <div className="leading-tight">
                  <p className="text-white text-sm lg:text-base font-semibold">{title}</p>
                  <p className="text-white/60 text-xs lg:text-sm">{subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
      
    </section>
  );
}