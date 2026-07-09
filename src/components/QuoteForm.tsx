/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Mail, Phone, MapPin, CheckCircle, MessageSquare, Clock, ArrowRight, ClipboardCheck } from "lucide-react";
import { QuoteRequest } from "../types";

export default function QuoteForm() {
  const [formData, setFormData] = useState<QuoteRequest>({
    name: "",
    email: "",
    phone: "",
    company: "",
    componentType: "Precision Turned Components",
    volume: "1,000 to 5,000 Units",
    material: "Free-Cutting Brass",
    tolerances: "±0.01mm",
    additionalSpecs: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [waLink, setWaLink] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Name and Phone number are required to process the quote specification.");
      return;
    }

    // Build prefiled WhatsApp text based on real inputs
    const baseText = `*Sri Guru Industries - Request For Quote (RFQ)*\n\n` +
                     `• *Name:* ${formData.name}\n` +
                     `• *Company:* ${formData.company || "N/A"}\n` +
                     `• *Email:* ${formData.email || "N/A"}\n` +
                     `• *Phone:* ${formData.phone}\n\n` +
                     `*Custom Specifications:* \n` +
                     `• *Component Type:* ${formData.componentType}\n` +
                     `• *Target Volume:* ${formData.volume}\n` +
                     `• *Base Material:* ${formData.material}\n` +
                     `• *Target Tolerance:* ${formData.tolerances}\n` +
                     `• *Notes:* ${formData.additionalSpecs || "Standard tolerances acceptable."}`;

    const encodedText = encodeURIComponent(baseText);
    const generatedLink = `https://wa.me/919448748736?text=${encodedText}`;
    
    setWaLink(generatedLink);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-brand-lime-bg relative select-none">
      <div className="absolute top-0 left-0 right-0 h-px bg-brand-primary/10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-brand-primary tracking-widest uppercase font-mono bg-brand-primary/15 px-3 py-1.5 rounded-full">
            CONNECT WITH OUR WORKSHOP
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 tracking-tight uppercase">
            Inquire & Get Custom Quotes
          </h2>
          <p className="text-slate-600 font-medium text-sm mt-3 uppercase tracking-wider">
            Direct WhatsApp RFQ Pipeline & Facility Coordinates
          </p>
          <div className="w-16 h-1 bg-brand-primary mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Facility Coordinates (5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-white border border-brand-teal/20 p-6 sm:p-8 rounded-2xl shadow-md">
            <div>
              <span className="text-[10px] font-mono font-bold text-brand-primary uppercase tracking-widest block mb-4">
                [ Sri Guru Industries Headquarters ]
              </span>
              <h3 className="text-xl font-bold text-slate-900 uppercase tracking-tight mb-6 flex items-center gap-2">
                Office & Workshop Unit
              </h3>

              <div className="space-y-6 text-sm">
                
                {/* Address */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-brand-lime-bg text-brand-primary border border-brand-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 uppercase tracking-wider text-xs">Registered Workshop</h4>
                    <p className="text-slate-650 mt-1 leading-relaxed">
                      M-5, Industrial estate,<br />
                      Tumakuru, Karnataka 572103
                    </p>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-brand-lime-bg text-brand-primary border border-brand-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 uppercase tracking-wider text-xs">Direct Support</h4>
                    <p className="text-slate-650 mt-1">
                      <a href="tel:+919448748736" className="font-bold hover:text-brand-primary transition-colors text-slate-900 font-mono">
                        +91 9448748736
                      </a>
                    </p>
                  </div>
                </div>

                {/* Email Address */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-brand-lime-bg text-brand-primary border border-brand-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 uppercase tracking-wider text-xs">Procurement Email</h4>
                    <p className="text-slate-650 mt-1">
                      <a href="mailto:sgindtmk@gmail.com" className="font-mono hover:text-brand-primary transition-colors font-medium text-slate-900">
                        sgindtmk@gmail.com
                      </a>
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-brand-lime-bg text-brand-primary border border-brand-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 uppercase tracking-wider text-xs">Operating Shifts</h4>
                    <p className="text-slate-655 mt-1 leading-relaxed">
                      Monday to Saturday: <span className="font-semibold text-slate-800">06:00 AM — 10:00 PM</span><br />
                      Sunday: <span className="text-brand-stone font-medium">Closed for maintenance shifts</span>
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Simulated interactive Google Map direction tool */}
            <div className="border border-brand-primary/10 bg-brand-lime-bg/30 p-4 rounded-xl font-sans">
              <span className="text-[10px] font-mono font-bold text-brand-stone uppercase block mb-2 text-center">
                Tumakuru industrial zone routing index
              </span>
              <div className="bg-white rounded-lg h-36 border border-brand-primary/15 flex flex-col justify-center items-center text-center p-3 text-xs text-slate-500 relative overflow-hidden">
                <div className="absolute inset-0 bg-brand-lime-bg/10 [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent)] opacity-80" />
                
                {/* Simulated geometric map graphics with nodes */}
                <svg className="absolute w-full h-full text-brand-primary/15 pointer-events-none stroke-2 fill-none" viewBox="0 0 200 100">
                  <path d="M 0,20 Q 50,50 100,50 T 200,80" />
                  <path d="M 40,0 L 40,100" />
                  <path d="M 0,80 L 200,20" />
                  <circle cx="100" cy="50" r="5" className="fill-brand-primary stroke-white stroke-2" />
                </svg>

                <div className="relative z-10">
                  <MapPin className="w-8 h-8 text-brand-primary mx-auto animate-bounce mb-1" />
                  <p className="font-extrabold text-slate-800 text-xs">M-5, Industrial Estate, Tumakuru</p>
                  <p className="text-[10px] text-brand-stone mt-1">Karnataka Highway Hub Link</p>
                </div>
              </div>
              
              <a 
                href="https://maps.google.com/?q=M-5,+Industrial+estate,+Tumakuru,+Karnataka+572103"
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-3 block text-center bg-white hover:bg-brand-primary hover:text-white border border-brand-primary/20 rounded-lg p-2.5 text-xs font-bold text-brand-primary uppercase transition-all focus:outline-none shadow-sm"
              >
                OPEN DIRECTIONS IN GOOGLE MAPS
              </a>
            </div>

          </div>

          {/* Interactive RFQ Form (7 columns) */}
          <div className="lg:col-span-7 bg-white border border-brand-teal/20 p-6 sm:p-8 rounded-2xl shadow-md">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <span className="text-[10px] font-mono font-bold text-brand-primary uppercase tracking-widest block mb-4">
                  [ CUSTOM COMPONENT SPECIFICATION PIPELINE ]
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Anand Kumar"
                      className="w-full bg-slate-50 border border-slate-200 hover:border-brand-primary/30 text-slate-900 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary focus:bg-white transition-all"
                    />
                  </div>

                  {/* Company */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="e.g. Apex Automotive"
                      className="w-full bg-slate-50 border border-slate-200 hover:border-brand-primary/30 text-slate-900 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary focus:bg-white transition-all"
                    />
                  </div>

                  {/* Telephone */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 94487 48736"
                      className="w-full bg-slate-50 border border-slate-200 hover:border-brand-primary/30 text-slate-900 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary focus:bg-white transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. procurement@company.com"
                      className="w-full bg-slate-50 border border-slate-200 hover:border-brand-primary/30 text-slate-900 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary focus:bg-white transition-all"
                    />
                  </div>

                  {/* Component Type select */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                      Needed Component Class
                    </label>
                    <select
                      name="componentType"
                      value={formData.componentType}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 hover:border-brand-primary/30 text-slate-900 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary focus:bg-white transition-all"
                    >
                      <option value="Precision Turned Components">Precision Turned Parts</option>
                      <option value="Custom Cam Manufacturing">Auto Lathe Custom Cams</option>
                      <option value="Secondary Boring/Knurling">Secondary Thread Tapping/Knurling</option>
                      <option value="Other Machined Hardware">Bespoke Precision Fasteners</option>
                    </select>
                  </div>

                  {/* Material */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                      Target Material
                    </label>
                    <select
                      name="material"
                      value={formData.material}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 hover:border-brand-primary/30 text-slate-900 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary focus:bg-white transition-all"
                    >
                      <option value="Free-Cutting Brass">Free-Cutting Brass (IS 319)</option>
                      <option value="Stainless Steel (304/316)">Stainless Steel SS304 / SS316</option>
                      <option value="Mild Steel / Carbon Alloys">Mild Steel EN1A / Hardened carbon</option>
                      <option value="Aluminum 6061 Alloys">Aluminum Alloys</option>
                      <option value="Custom alloy specification">Custom alloy specification</option>
                    </select>
                  </div>

                  {/* Target volume */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                      Target Batch Volume
                    </label>
                    <select
                      name="volume"
                      value={formData.volume}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 hover:border-brand-primary/30 text-slate-900 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary focus:bg-white transition-all"
                    >
                      <option value="Prototype Batch (<100 Units)">Prototype Batch (&lt;100 Units)</option>
                      <option value="1,000 to 5,000 Units">5,000 to 10,000 Units</option>
                      <option value="5,000 to 20,000 Units">10,000 to 50,000 Units</option>
                      <option value="High-Volume (20,000+ Units)">High-Volume (1,00,000+ Units)</option>
                    </select>
                  </div>

                  {/* Target Tolerance */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                      Tolerance Threshold Needed
                    </label>
                    <select
                      name="tolerances"
                      value={formData.tolerances}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 hover:border-brand-primary/30 text-slate-900 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary focus:bg-white transition-all"
                    >
                      <option value="±0.01mm (High Precision)">±0.01mm (High Precision Lathe Level)</option>
                      <option value="±0.02mm (Standard Precision)">±0.02mm (Ancillary Standard)</option>
                      <option value="±0.05mm (Commercial Threads)">±0.05mm (Ancillary Thread Work)</option>
                      <option value="Special customized tolerance limits">Special customized limits</option>
                    </select>
                  </div>

                  {/* Additional notes */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                      Description or Geometry Specs (e.g., Thread pitches, lengths, auto lathe cams)
                    </label>
                    <textarea
                      name="additionalSpecs"
                      value={formData.additionalSpecs}
                      onChange={handleChange}
                      rows={3}
                      placeholder="e.g., Traub lathe layout, thread length 16mm, back tapped, ISO profile compliant threads..."
                      className="w-full bg-slate-50 border border-slate-200 hover:border-brand-primary/30 text-slate-900 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary focus:bg-white transition-all font-mono"
                    />
                  </div>

                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg text-sm font-bold transition-all shadow-md flex items-center justify-center gap-2 group cursor-pointer focus:outline-none"
                >
                  Generate RFQ Specifications Sheet
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            ) : (
              // Stylized success blueprint state that provides an immediate call link to their WhatsApp text.
              <div className="text-center py-6 space-y-6">
                <div className="w-16 h-16 bg-brand-primary/10 border-2 border-brand-primary rounded-full flex items-center justify-center mx-auto text-brand-primary animate-bounce">
                  <ClipboardCheck className="w-8 h-8" />
                </div>
                
                <div>
                  <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">RFQ Sheet Generated Successfully!</h3>
                  <p className="text-slate-550 text-xs font-mono uppercase font-bold mt-1 tracking-wider">
                    Receipt Ref: SGI-RFQ-{Math.floor(Math.random() * 90000 + 10000)}
                  </p>
                </div>

                {/* Receipt Details Box */}
                <div className="bg-slate-900 p-5 rounded-xl text-left text-slate-300 font-mono text-[11.5px] border border-slate-800 space-y-2">
                  <div className="text-brand-teal border-b border-slate-800 pb-2 mb-2 font-bold uppercase text-xs flex justify-between items-center">
                    <span>Component Specification Sheet</span>
                    <span>100% Calibrated</span>
                  </div>
                  <div><span className="text-slate-500 uppercase">Requester Name :</span> {formData.name}</div>
                  <div><span className="text-slate-500 uppercase">Company Name   :</span> {formData.company || "N/A"}</div>
                  <div><span className="text-slate-500 uppercase">Phone Line     :</span> {formData.phone}</div>
                  <div><span className="text-slate-500 uppercase">Part Category  :</span> {formData.componentType}</div>
                  <div><span className="text-slate-500 uppercase">Material Spec  :</span> {formData.material}</div>
                  <div><span className="text-slate-500 uppercase">Tolerance Limit:</span> {formData.tolerances}</div>
                  <div className="border-t border-slate-850 pt-2 text-[10px] text-yellow-500/90 leading-relaxed">
                    * Our pricing estimate depends on complexity coefficient and raw material prices. Click below to instantly submit this RFQ directly to our production engineer.
                  </div>
                </div>

                {/* Submitting link button */}
                <div className="space-y-3">
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white p-4 font-bold text-sm rounded-lg shadow-md transition-all uppercase tracking-wide cursor-pointer focus:outline-none"
                  >
                    <MessageSquare className="w-5 h-5 fill-white" /> SUBMIT RFQ TO ENGINEER VIA WHATSAPP
                  </a>
                  
                  <button
                    onClick={() => setSubmitted(false)}
                    className="w-full block text-xs underline text-slate-550 hover:text-slate-700 font-bold focus:outline-none"
                  >
                    Configure a Different Component Spec
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
