import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight, FileText, ShieldCheck, ClipboardCheck
} from 'lucide-react';

export default function Hero({ onOpenEstimator, onDownloadCapability }) {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden min-h-[85vh] flex flex-col justify-center bg-ink">
      {/* Full-Bleed Background Container with image_0.png & Dark Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/image_0.png"
          onError={(e) => { e.target.src = '/image_0.svg'; }}
          alt="RedFlux Industrial Engineering Backdrop"
          className="w-full h-full object-cover object-center transform scale-105 filter brightness-90"
        />
        {/* Dark Overlay (rgba(0, 0, 0, 0.45)) for optimal readability */}
        <div
          className="absolute inset-0 z-1"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.45)' }}
        />
        {/* Gradient transition to content background at section end */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent z-2 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

          {/* Headline & CTAs with Staggered Entrance Animations */}
          <div className="lg:col-span-12 space-y-6">

            {/* Primary Headline (Delay: 0.2s) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold uppercase tracking-widest text-white mb-4">
                <span className="w-2 h-2 rounded-full bg-brand-red animate-pulse" />
                NBC 2016 Certified Fire Protection
              </span>
              <h1 className="font-display font-extrabold uppercase text-white leading-[0.92] tracking-tight text-5xl sm:text-7xl lg:text-[5.5rem] drop-shadow-lg">
                Flowing Safety<span className="text-brand-red">.</span>
              </h1>
            </motion.div>

            {/* Subheadline (Delay: 0.4s) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-display italic font-semibold text-white/90 text-3xl sm:text-4xl drop-shadow-md">
                Built to protect.
              </p>
              <p className="text-white/80 text-base sm:text-lg max-w-xl leading-relaxed mt-3 drop-shadow">
                We carry the largest catalog of certified suppression hardware in the region.
                Run our compliance estimator for instant specs or talk to our dispatch team —
                answering around the clock.
              </p>
            </motion.div>

            {/* CTAs (Delay: 0.6s) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              {/* Primary CTA with subtle pulsing aura */}
              <button
                onClick={onOpenEstimator}
                className="btn-brand bg-brand-red text-white rounded-full text-sm font-bold px-8 py-4 flex items-center gap-2 cursor-pointer cta-pulse shadow-lg hover:bg-red-700 transition-colors"
              >
                <span>Request a Site Inspection</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onDownloadCapability}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-full text-sm font-semibold px-6 py-4 flex items-center gap-2 cursor-pointer transition-all"
              >
                <FileText className="w-4 h-4 text-brass-light" />
                <span>Capability Statement</span>
              </button>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="pt-4 flex items-center gap-4 text-white/90 text-xs font-semibold"
            >
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-brand-red" />
                <span>ISO 9001:2015</span>
              </div>
              <span className="text-white/30">•</span>
              <div className="flex items-center gap-1.5">
                <ClipboardCheck className="w-4 h-4 text-brass" />
                <span>NBC 2016 Compliant</span>
              </div>
              <span className="text-white/30">•</span>
              <span>140+ Commercial Sites</span>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
