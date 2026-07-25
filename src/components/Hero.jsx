import React from 'react';
import {
  Wifi, Signal, BatteryFull, MapPin, ChevronUp, Gauge, CheckCircle2,
  ArrowRight, FileText,
} from 'lucide-react';

export default function Hero({ onOpenEstimator, onDownloadCapability }) {
  return (
    <section className="relative pt-32 pb-0 overflow-visible">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* Headline */}
          <div className="lg:col-span-7">
            <h1 className="font-display font-extrabold uppercase text-ink leading-[0.9] tracking-tight text-6xl sm:text-7xl lg:text-[5.5rem]">
              Flowing
              <br />
              Safety<span className="text-brand">.</span>
            </h1>
            <p className="font-display italic font-semibold text-ink-soft text-3xl sm:text-4xl mt-3">
              Built to protect.
            </p>
          </div>

          {/* Phone mockup — overlaps down into the panel below */}
          <div className="lg:col-span-5 relative z-10 lg:-mb-40 flex justify-center lg:justify-end">
            <div className="w-[270px] sm:w-[300px]">
              <div className="rounded-[2.25rem] border-[6px] border-ink bg-ink shadow-2xl">
                <div className="relative rounded-[1.85rem] overflow-hidden bg-white">
                  {/* notch */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-5 bg-ink rounded-full z-10" />

                  {/* status bar */}
                  <div className="flex items-center justify-between px-5 pt-4 pb-1 text-[11px] font-semibold text-ink">
                    <span>9:41</span>
                    <div className="flex items-center gap-1 text-ink">
                      <Signal className="w-3 h-3" />
                      <Wifi className="w-3 h-3" />
                      <BatteryFull className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* header */}
                  <div className="panel-mist px-5 pt-3 pb-4">
                    <h3 className="font-display font-bold text-lg text-ink">Field Ops</h3>
                    <div className="flex gap-4 mt-2.5 text-[11px] font-semibold">
                      <span className="text-ink border-b-2 border-ink pb-1">ACTIVE</span>
                      <span className="text-ink-faint pb-1">SCHEDULED</span>
                      <span className="text-ink-faint pb-1">LOGGED</span>
                    </div>
                  </div>

                  {/* body */}
                  <div className="px-3.5 py-3.5 space-y-3">
                    <div className="card rounded-2xl p-3.5">
                      <span className="text-[9px] text-ink-faint uppercase tracking-wide font-semibold">Field tip</span>
                      <p className="text-xs font-bold text-ink mt-1">Check hydrant cap seals monthly</p>
                      <p className="text-[10px] text-ink-soft mt-1 leading-relaxed">
                        Corroded caps cause pressure loss during authority audits.
                      </p>
                    </div>

                    <div className="rounded-2xl panel-blush p-3.5">
                      <div className="flex items-center justify-between">
                        <h4 className="font-display font-bold text-sm text-ink">Apex Industrial Park</h4>
                        <div className="w-6 h-6 rounded-full bg-white/70 flex items-center justify-center">
                          <ChevronUp className="w-3.5 h-3.5 text-ink" />
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 mt-2.5 text-[10px] text-ink-soft">
                        <MapPin className="w-3 h-3" /> Sector 12, Industrial Corridor
                      </div>
                      <div className="flex items-center justify-between mt-2.5">
                        <span className="text-[11px] font-semibold text-ink">Jul 24 – Jul 26</span>
                        <span className="text-[10px] font-semibold bg-white/80 rounded-full px-2.5 py-1">3 engineers</span>
                      </div>
                      <div className="mt-3 rounded-xl bg-white/70 p-2.5 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-brand/10 flex items-center justify-center">
                            <Gauge className="w-4 h-4 text-brand" />
                          </div>
                          <div>
                            <p className="text-[10px] font-bold text-ink">Pump House Check</p>
                            <p className="text-[9px] text-ink-faint">Due 2:00 PM</p>
                          </div>
                        </div>
                        <CheckCircle2 className="w-4 h-4 text-ink-faint" />
                      </div>
                    </div>
                  </div>

                  {/* bottom nav */}
                  <div className="flex items-center justify-between px-6 py-3.5 border-t border-line text-[9px] font-semibold text-ink-faint">
                    <span className="text-ink">Home</span>
                    <span>Dispatch</span>
                    <span>Sites</span>
                    <span>Profile</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Blush panel */}
        <div className="mt-8 sm:mt-10 panel-blush rounded-[2rem] p-8 sm:p-12 lg:pr-[380px] pb-56 lg:pb-14 relative overflow-hidden">
          {/* decorative flowing hose line */}
          <svg
            className="absolute -bottom-6 left-0 w-full h-40 opacity-30 pointer-events-none"
            viewBox="0 0 800 160" preserveAspectRatio="none" aria-hidden="true"
          >
            <path
              d="M -20 120 C 100 40, 220 180, 340 90 S 560 -10, 680 80 S 860 140, 900 60"
              fill="none" stroke="#1C1410" strokeWidth="3" strokeLinecap="round"
            />
          </svg>

          <div className="relative max-w-md space-y-6">
            <p className="text-ink-soft text-base sm:text-lg leading-relaxed">
              We carry the largest catalog of certified suppression hardware in the region.
              Run the compliance estimator for an instant spec, or talk to an engineer —
              our dispatch desk answers around the clock.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenEstimator}
                className="btn-dark rounded-full text-sm font-semibold px-7 py-4 flex items-center gap-2 cursor-pointer group"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={onDownloadCapability}
                className="text-sm font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink flex items-center gap-2 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                Capability statement
              </button>
            </div>

            <div className="pt-4 flex items-center gap-3">
              <div>
                <p className="text-sm font-semibold text-ink leading-tight">Certified &amp;</p>
                <p className="text-sm font-semibold text-ink leading-tight">audited now</p>
              </div>
              <div className="w-11 h-11 rounded-full border border-ink/25 flex items-center justify-center text-[10px] font-display font-bold text-ink">
                NBC
              </div>
              <div className="w-11 h-11 rounded-full border border-ink/25 flex items-center justify-center text-[10px] font-display font-bold text-ink">
                ISO
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
