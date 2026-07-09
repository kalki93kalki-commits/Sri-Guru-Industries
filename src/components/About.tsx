/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Award, ShieldAlert, BadgeCheck, Zap, History, Scale } from "lucide-react";
import { Milestone } from "../types";
import { motion } from "motion/react";
import partsPic from "../assets/machined-parts.webp";

const milestones: Milestone[] = [
  {
    year: "2004",
    title: "Company Inception",
    description: "Founded by Mr. Devendra A D with a singular vision to deliver uncompromising precision in component manufacturing and close-tolerance engineering.",
    badge: "FOUNDING",
    highlighted: false,
  },
  {
    year: "2005",
    title: "ISO 9001:2015 Certification",
    description: "Achieved the rigorous ISO quality systems benchmark in July 2005—just one year after starting. This became our permanent cornerstone of industrial trust.",
    badge: "QUALITY CERTIFIED",
    highlighted: true,
  },
  {
    year: "2006 - 2008",
    title: "M/s Titan Industries Recognition",
    description: "Received consecutive special recognition awards from Titan Industries Pvt Ltd (Hosur) for outstanding system service support in 2006-07 and 2007-08.",
    badge: "INDUSTRY TRUST",
    highlighted: true,
  },
  {
    year: "Present Day",
    title: "Modern Precision Engineering",
    description: "Bridging our foundational craftsmanship with high-capacity automatic lathe automation and advanced tooling to drive modern industries forward.",
    badge: "UPGRADED AUTOMATION",
    highlighted: false,
  },
];

export default function About() {
  const [activeMilestone, setActiveMilestone] = useState<number | null>(null);

  return (
    <section id="about" className="py-20 bg-slate-50 relative overflow-hidden select-none">
      
      {/* Decorative technical line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-slate-200" />
      <div className="absolute right-0 top-1/2 w-48 h-48 bg-brand-primary/5 rounded-full filter blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-brand-primary tracking-widest uppercase font-mono bg-brand-primary/10 px-3 py-1.5 rounded-full">
            ESTABLISHED IN 2004
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 tracking-tight uppercase">
            About Us — A Legacy of Precision
          </h2>
          <div className="w-16 h-1 bg-brand-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Founding & Legacy Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Text Story Column */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <Zap className="w-6 h-6 text-brand-primary" /> Engineering Trust with Every Turn
            </h3>
            
            <p className="text-slate-600 text-base leading-relaxed text-justify">
              Founded in 2004 by <strong>Mr. Devendra A D</strong>, Sri Guru Industries was built on a singular vision: to deliver uncompromising precision in component manufacturing. We understood early on that in the machining industry, exact tolerances and reliable service are everything. Reflecting our dedication to quality, we achieved our <strong>ISO 9001:2015 certification in July 2005</strong>—just one year after our inception.
            </p>

            <p className="text-slate-600 text-base leading-relaxed text-justify">
              This rapid establishment of rigorous quality standards quickly earned the trust of major industry leaders. Our unwavering commitment to client success was highlighted when we received consecutive recognition certificates from <strong>M/s Titan Industries Pvt Ltd, Hosur</strong>, for our outstanding service support in 2006-07 and 2007-08.
            </p>

            <blockquote className="border-l-4 border-brand-primary bg-brand-lime-bg/50 p-4 rounded-r-xl italic text-slate-700 font-medium relative my-6">
              "Today, with two decades of manufacturing expertise, Sri Guru Industries continues to evolve. We bridge our foundational craftsmanship with advanced machining capabilities, ensuring that every turning component and custom fastener we produce drives your industry forward with absolute reliability."
            </blockquote>

            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-700 bg-white p-2.5 px-3.5 rounded-lg border border-slate-200">
                <BadgeCheck className="w-4 h-4 text-brand-primary" /> Mr. Devendra A.D. Foundership
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-700 bg-white p-2.5 px-3.5 rounded-lg border border-slate-200">
                <Scale className="w-4 h-4 text-brand-primary" /> Strict Tolerance Verification
              </div>
            </div>
          </div>

          {/* Picture Column with high detail styling */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative group w-full max-w-lg"> {/* Changed max-w-sm to max-w-lg to make it wider */}
              
              {/* Outer structural bounds */}
              <div className="absolute -inset-1 bg-gradient-to-r from-brand-primary to-brand-teal rounded-2xl opacity-20 group-hover:opacity-40 blur transition duration-300" />
              
              {/* Changed aspect-[4/5] to aspect-[4/3] for a wide photo */}
              <div className="relative bg-white p-3 rounded-2xl border border-slate-200 shadow-xl overflow-hidden aspect-[4/5] flex items-center justify-center">
                
                <img
                  src={partsPic} /* Assuming you imported this at the top of your file! */
                  alt="Precision Machined Components and Fasteners"
                  className="w-full h-full object-cover object-center rounded-xl grayscale group-hover:grayscale-0 transition-all duration-500"
                  onError={(e) => {
                    // Fail gracefully
                    (e.currentTarget as HTMLImageElement).style.opacity = '0.9';
                  }}
                />
                
                <div className="absolute bottom-6 left-6 right-6 bg-slate-950/80 backdrop-blur-sm p-3.5 rounded-lg border border-white/10 text-white">
                  <p className="font-bold text-sm uppercase tracking-wide">Foundational Philosophy</p>
                  <p className="text-[11px] text-slate-300 font-mono mt-0.5">EST. 2004 — High Precision, Maximum Integrity</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Chronological interactive timeline */}
        <div className="mt-20 border-t border-slate-200 pt-16">
          <div className="flex items-center gap-2 mb-8 justify-center lg:justify-start">
            <History className="w-5 h-5 text-brand-primary" />
            <span className="text-sm font-semibold text-brand-stone uppercase tracking-widest font-mono">
              Timeline of Milestones — Hover to explore
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((milestone, idx) => (
              <motion.div
                key={idx}
                onClick={() => setActiveMilestone(idx)}
                onMouseEnter={() => setActiveMilestone(idx)}
                onMouseLeave={() => setActiveMilestone(null)}
                className={`cursor-pointer rounded-xl p-6 border transition-all duration-300 relative select-none ${
                  activeMilestone === idx || milestone.highlighted
                    ? "bg-white border-brand-primary shadow-lg scale-102"
                    : "bg-white/80 hover:bg-white border-slate-200 hover:border-slate-350 shadow-sm"
                }`}
                whileHover={{ y: -4 }}
              >
                {/* Year Badge */}
                <div className="flex justify-between items-start gap-2 mb-4">
                  <span className="text-3xl font-extrabold text-brand-primary font-mono tracking-tight leading-none bg-brand-lime-bg p-2 rounded-lg">
                    {milestone.year}
                  </span>
                  {milestone.badge && (
                    <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded ${
                      milestone.highlighted || activeMilestone === idx
                        ? "bg-brand-primary text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}>
                      {milestone.badge}
                    </span>
                  )}
                </div>

                <h4 className="text-base font-bold text-slate-900 uppercase tracking-tight mb-2">
                  {milestone.title}
                </h4>
                
                <p className="text-slate-600 text-xs leading-relaxed text-justify">
                  {milestone.description}
                </p>

                {milestone.highlighted && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-brand-primary rounded-full animate-ping" />
                )}
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
