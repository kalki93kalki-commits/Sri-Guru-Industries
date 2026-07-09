/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { CircleDot, Cpu, Layers, ShieldCheck, Check } from "lucide-react";
import { ServiceDetail } from "../types";
import { motion } from "motion/react";
import turnedPic from "../assets/turnedPic.png";
import secondaryOp from "../assets/Secondary op.png";
import cams from "../assets/cam.png";


const services: ServiceDetail[] = [
  {
    id: "turned-components",
    title: "Precision Turned Components",
    shortDescription: "High-quality turning components tailored for demanding, high-stakes industries.",
    fullDescription: "We manufacture high-quality turning components engineered to demanding tolerances. Our expertise spans across the automotive, medical, and aerospace sectors. We produce highly tailored products including electric connectors, specialized brass/steel pins, and critical telecommunication line components designed for high-stakes assemblies.",
    keySpecs: [
      "Machining Range: Ø1.5mm to Ø12mm",
      "Dimensional Tolerance: Down to ±0.01mm",
      "Surface Finish: Up to 0.4 Ra (microns)",
      "Cycle-time inspection: CNC-grade electronic micrometer scanning"
    ],
    applications: [
      "Automotive Fuel Injection & Sensors",
      "Aerospace Actuator Pins & Couplers",
      "Electrical Connectors & Switchgears",
      "Medical Diagnostic Equipment Parts"
    ],
    imageAlt: "Precision Turned Components Engineering Photo",
    image: turnedPic,
  },
  {
    id: "secondary-ops",
    title: "Comprehensive Secondary Operations",
    shortDescription: "Tapping, knurling, drilling, cutting, and bespoke fastening with rigorous quality checks.",
    fullDescription: "To deliver complete, assembly-ready manufacturing solutions, we offer a full suite of secondary machining processes. Backed by our ISO certified quality framework, each process complies with international standards to ensure total consistency across production volumes.",
    keySpecs: [
      "Process Capabilities: Precision Tapping, Knurling, Radial Drilling, Slotting, Cutting",
      "Inspection Metrics: 100% thread Go/No-Go plug checking",
      "Post-Treatments offered: Plating, Passivation, Heat treatment coordination",
      "Tolerance Margin: ±0.02mm for ancillary dimensions"
    ],
    applications: [
      "Custom Fastening Screws & Nuts",
      "Knurled Control Knobs & Shafts",
      "Tapped Junction Bushings",
      "Cross-drilled Hinge Mountings"
    ],
    imageAlt: "Secondary Operations Knurling and Drilling Photo",
    image: secondaryOp,
  },
  {
    id: "custom-cams",
    title: "Custom Cam Manufacturing",
    shortDescription: "Custom-made durable cams for industrial auto lathes designed to optimize production.",
    fullDescription: "Leveraging our two-decade master understanding of automated machining, we specialize in designing and manufacturing custom cams for automatic lathes. We produce durable, mathematical profile cams that guarantee smooth mechanical coordination, optimize cycle times, and maximize your workshop productivity.",
    keySpecs: [
      "Lathe Compatibility: Single-spindle automatic lathes (e.g. Traub, Index, etc.)",
      "Material Composition: Premium cast iron, engineered for superior wear resistance and extended fatigue life.",
      "Profile Accuracy: Designed using strict mathematical curve profiles",
      "Service Life: Guaranteed 100,000+ continuous lathe cycle engagements"
    ],
    applications: [
      "Automated Lathe Cam-setups",
      "High-speed Traub Lathe Cycles",
      "Custom Cam Profile Replacements",
      "Cycle-time Reduction Audits"
    ],
    imageAlt: "Custom Cam Profile Mechanical Lathe Photo",
    image: cams,
  }
];

export default function Services() {
  const [selectedService, setSelectedService] = useState<string>("turned-components");

  const activeSvc = services.find((s) => s.id === selectedService) || services[0];

  return (
    <section id="services" className="py-20 bg-white relative select-none">
      <div className="absolute top-0 left-0 right-0 h-px bg-slate-200" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-brand-primary tracking-widest uppercase font-mono bg-brand-primary/10 px-3 py-1.5 rounded-full">
            OUR CAPABILITIES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 tracking-tight uppercase">
            Machining Services & Standards
          </h2>
          <p className="text-slate-500 font-medium text-sm mt-3 uppercase tracking-wider">
            Quality Inspected — Engineered to Absolute Tolerances
          </p>
          <div className="w-16 h-1 bg-brand-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Dynamic Service Selection Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Navigation Tabs (3 columns) */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <span className="text-[11px] font-bold text-brand-stone uppercase tracking-widest font-mono mb-2">
              Select Core Capabilities
            </span>
            {services.map((svc) => (
              <button
                key={svc.id}
                onClick={() => setSelectedService(svc.id)}
                className={`w-full text-left p-5 rounded-xl border transition-all duration-300 relative group flex items-start gap-4 focus:outline-none ${
                  selectedService === svc.id
                    ? "bg-slate-900 text-white border-slate-900 shadow-md"
                    : "bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className={`p-2.5 rounded-lg border ${
                  selectedService === svc.id 
                    ? "bg-brand-primary border-brand-primary text-white" 
                    : "bg-white border-slate-200 text-slate-600 group-hover:text-brand-primary transition-colors"
                }`}>
                  {svc.id === "turned-components" ? <Cpu className="w-5 h-5" /> :
                   svc.id === "secondary-ops" ? <Layers className="w-5 h-5" /> :
                   <CircleDot className="w-5 h-5" />}
                </div>

                <div className="flex-1">
                  <h4 className="text-sm font-bold uppercase tracking-tight group-hover:text-brand-primary transition-colors">
                    {svc.title}
                  </h4>
                  <p className={`text-xs mt-1 leading-snug ${
                    selectedService === svc.id ? "text-slate-300" : "text-slate-500"
                  }`}>
                    {svc.shortDescription}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Interactive Showcase Detail Panel (8 columns) */}
          <div className="lg:col-span-8">
            <motion.div
              layout
              key={selectedService}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col md:grid md:grid-cols-12 gap-8 h-full"
            >
              {/* Text Specs detail column */}
              <div className="md:col-span-7 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-brand-primary uppercase font-bold tracking-wider mb-2">
                    <ShieldCheck className="w-4 h-4" /> COMPLIANT TO ISO STANDARDS
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-950 uppercase tracking-tight font-sans">
                    {activeSvc.title}
                  </h3>
                  <p className="text-slate-600 text-sm mt-3 leading-relaxed text-justify">
                    {activeSvc.fullDescription}
                  </p>
                </div>

                {/* Bullet Specifications */}
                <div className="space-y-2 pt-2">
                  <span className="text-[10px] font-mono font-bold text-brand-stone uppercase tracking-widest block">
                    Product Engineering Specs
                  </span>
                  <div className="grid grid-cols-1 gap-2">
                    {activeSvc.keySpecs.map((spec, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                        <Check className="w-4 h-4 text-brand-primary flex-shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Applications list */}
                <div className="pt-2">
                  <span className="text-[10px] font-mono font-bold text-brand-stone uppercase tracking-widest block mb-1">
                    Machining Applications
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeSvc.applications.map((app, aIdx) => (
                      <span key={aIdx} className="text-[10px] font-bold text-brand-stone uppercase bg-slate-200/60 hover:bg-slate-200 transition-colors px-2 py-1 rounded">
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Graphic Spec image column */}
              <div className="md:col-span-5 flex items-center justify-center">
                <div className="relative w-full aspect-square md:aspect-[4/5] lg:aspect-square bg-slate-950 rounded-xl overflow-hidden border border-slate-250 flex items-center justify-center group">
                  <img
                    src={
                      activeSvc.image || (
                        activeSvc.id === "turned-components"
                          ? "/input_file_2.png"
                          : activeSvc.id === "secondary-ops"
                          ? "/input_file_4.png"
                          : "/input_file_3.png"
                      )
                    }
                    alt={activeSvc.imageAlt}
                    className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.opacity = '1';
                    }}
                  />
                  {/* Decorative corner brackets or geometric markings */}
                  <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-white/40" />
                  <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-white/40" />
                  <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-white/40" />
                  <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-white/40" />
                  
                  <div className="absolute inset-0 bg-linear-to-t from-slate-950/60 to-transparent flex items-bottom p-4">
                    <span className="text-[10px] font-mono text-white/80 uppercase mt-auto tracking-wider font-semibold">
                      SGI // PRODUCTION_METRICS
                    </span>
                  </div>
                </div>
              </div>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
