/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ArrowRight, Drill, Settings, ShieldCheck, Award } from "lucide-react";
import { motion } from "motion/react";
import heroBg from "../assets/home.webp";
import terminalPostImg from "../assets/terminal_post.png";

export interface HeroProps {
  onQuoteClick: () => void;
  onExploreClick: () => void;
}

export default function Hero({ onQuoteClick, onExploreClick }: HeroProps) {
  return (
    <section id="home" className="relative min-h-[92vh] flex items-center bg-slate-900 pt-28 overflow-hidden select-none">
      
    {/* Home page Background with perfect blur */}
<div className="absolute inset-0 overflow-hidden pointer-events-none bg-slate-950">
  <img
    src={heroBg}
    alt="Sri Guru Industries Precision Machinery Background"
    className="w-full h-full object-cover scale-105 filter blur-sm opacity-80"
    referrerPolicy="no-referrer"
  />
  {/* Lightened the overlay so the image shows through */}
  <div className="absolute inset-0 bg-radial from-slate-900/40 via-slate-950/60 to-slate-950/90" />
</div>

      {/* Structural Engineering Grid Overlay */}
      <div className="absolute inset-0 bg-grid-slate-800 [mask-image:linear-gradient(to_bottom,white_40%,transparent_100%)] opacity-20 pointer-events-none" />
      
      {/* Ambient Blueprint glow circle */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-primary/10 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-brand-teal/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full py-8 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Main Claims */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            
            {/* Tag / ISO Achievement pill */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-brand-primary/10 text-brand-primary-dark font-mono text-xs font-bold px-3 py-1.5 rounded-full border border-brand-primary/20 w-fit mb-6"
            >
              <Award className="w-4 h-4 text-brand-primary animate-pulse" />
              <span>ESTABLISHED 2004 — ISO 9001:2015 LEGACY</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight uppercase font-sans font-display"
            >
              Where <span className="text-brand-primary font-bold">Precision</span> <br />
              Meets <span className="text-slate-200 font-medium">Performance</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-slate-300 text-base sm:text-lg lg:text-xl font-normal leading-relaxed text-balance"
            >
              Crafting high-fidelity turning components, bespoke fasteners, and automotive parts engineered to uncompromising tolerances. We deliver unwavering reliability for industries that demand perfection.
            </motion.p>

            {/* Quick CTAs */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <button
                onClick={onQuoteClick}
                className="group px-8 py-4 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-full font-bold text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
              >
                Inquire Tolerances 
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={onExploreClick}
                className="px-8 py-4 bg-slate-100 hover:bg-brand-lime-bg text-slate-800 hover:text-brand-primary-dark rounded-full font-bold text-sm border border-slate-250 hover:border-brand-primary/30 transition-all flex items-center justify-center gap-1.5"
              >
                Explore Specifications
              </button>
            </motion.div>

            {/* Key Industry Metric Highlights */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-12 sm:mt-16 grid grid-cols-3 gap-4 sm:gap-6 border-t border-slate-800 pt-8"
            >
              {[
                { number: "20+", label: "Years Machining" },
                { number: "ISO 9001", label: "Certification standard" },
                { number: "100%", label: "Tolerances Checked" },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono tracking-tight flex items-center">
                    {stat.number}
                  </span>
                  <span className="text-xs font-medium text-slate-400 uppercase tracking-wider mt-1.5 font-sans leading-tight">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>

          </div>

          {/* Interactive Mechanical blueprint visualization */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative w-full max-w-md bg-white p-4 rounded-2xl border border-slate-200 shadow-xl overflow-hidden group"
            >
              {/* Image banner with Blueprint drawing grid */}
              <div className="relative aspect-video rounded-xl bg-slate-900 overflow-hidden flex items-center justify-center border border-slate-300">
                <img
                  src={terminalPostImg}
                  alt="Brass Terminal Post Drawing"
                  className="w-full h-full object-contain p-4 opacity-100 scale-102 group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Tech drawing overlay circles */}
                <div className="absolute inset-0 border-[0.5px] border-emerald-400/20 rounded-full scale-75 animate-pulse" />
                <div className="absolute top-4 left-4 font-mono text-[9px] text-brand-teal/80 bg-slate-950/70 p-1 px-1.5 rounded uppercase tracking-wider font-semibold">
                  
                </div>
                <div className="absolute bottom-4 right-4 font-mono text-[9px] text-emerald-400 bg-slate-950/80 p-1 px-2 rounded flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" /> Tolerances: ±0.08mm
                </div>
              </div>

              {/* Specification labels & inspect elements */}
              <div className="mt-4 space-y-3 font-sans">
                <div className="flex justify-between items-center text-sm font-semibold text-slate-900 border-b border-slate-100 pb-2">
                  <span>Component Specifications Card</span>
                  <span className="text-xs text-brand-primary uppercase font-mono bg-brand-lime-bg px-2 py-0.5 rounded font-bold">
                    ACTIVE INSPECTION
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-2.5 rounded bg-slate-50 border border-slate-100 hover:border-brand-primary/20 transition-all">
                    <div className="text-brand-stone font-mono uppercase text-[9px]">Turning Precision</div>
                    <div className="font-bold text-slate-800 mt-0.5">High-Fidelity Components</div>
                  </div>
                  <div className="p-2.5 rounded bg-slate-50 border border-slate-100 hover:border-brand-primary/20 transition-all">
                    <div className="text-brand-stone font-mono uppercase text-[9px]">Materials Processed</div>
                    <div className="font-bold text-slate-800 mt-0.5">Steel, Brass, Copper, SS, Custom Alloys</div>
                  </div>
                  <div className="p-2.5 rounded bg-slate-50 border border-slate-100 hover:border-brand-primary/20 transition-all">
                    <div className="text-brand-stone font-mono uppercase text-[9px]">Inception Milestone</div>
                    <div className="font-bold text-slate-800 mt-0.5">ISO 9001:2015 Ready</div>
                  </div>
                  <div className="p-2.5 rounded bg-slate-50 border border-slate-100 hover:border-brand-primary/20 transition-all">
                    <div className="text-brand-stone font-mono uppercase text-[9px]">Operations Available</div>
                    <div className="font-bold text-slate-800 mt-0.5">Tapping, knurling, Threading, cut-to-length</div>
                  </div>
                </div>

                {/* Simulated blueprint coordinate display to avoid low-quality AI logs */}
                <div className="flex justify-between items-center bg-slate-900 text-emerald-400 font-mono text-[10px] p-2.5 rounded-lg border border-slate-800">
                  <div className="flex items-center gap-2">
                    <Drill className="w-3.5 h-3.5 animate-spin" />
                    <span>Precision tolerance calibrated</span>
                  </div>
                  <span className="font-bold underline cursor-pointer hover:text-white" onClick={onExploreClick}>
                    Capabilities Matrix →
                  </span>
                </div>
              </div>

            </motion.div>

          </div>

        </div>
      </div>

    </section>
  );
}
