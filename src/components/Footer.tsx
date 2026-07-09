/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Mail, Phone, MapPin, ShieldCheck, Heart, MessageSquare } from "lucide-react";
import logo from "../assets/logo.jpeg";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 85; 
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-350 relative select-none">
      
      {/* Upper footer grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Column 1: Brand & Legacy Certificate */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex-shrink-0 rounded-full overflow-hidden border border-brand-primary/30 shadow-inner flex items-center justify-center bg-slate-900">
                <img
                  src={logo}
                  alt="Sri Guru Industries Logo"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-xl font-bold text-white tracking-tight uppercase">
                Sri Guru Industries
              </span>
            </div>
            
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm text-justify">
              Founded in 2004 by Mr. Devendra A.D., Sri Guru Industries is an ISO 9001:2015 legacy manufacturing leader delivering custom fasteners, precision turned components, and auto lathe cam profile systems across India.
            </p>

            {/* Quality Standard badge */}
            <div className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 p-2.5 rounded-lg text-xs text-brand-primary uppercase font-mono font-bold">
              <ShieldCheck className="w-4.5 h-4.5 text-brand-primary" />
              <span>Certified ISO 9001:2015 System</span>
            </div>
          </div>

          {/* Column 2: Navigation Shortcuts */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2 text-sm">
              {[
                { id: "home", label: "Home Base" },
                { id: "about", label: "Our Story" },
                { id: "services", label: "Capabilities Matrix" },
                { id: "contact", label: "Inquire / RFQ" },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className="hover:text-brand-primary transition-colors hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Coordinates */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider">Facility Coordinates</h4>
            <div className="space-y-3.5 text-sm font-sans">
              
              <div className="flex gap-3">
                <MapPin className="w-4 h-4 text-brand-primary flex-shrink-0 mt-0.5" />
                <span className="text-slate-400">
                  M-5, Industrial Estate, Tumakuru, Karnataka 572103
                </span>
              </div>

              <div className="flex gap-3">
                <Phone className="w-4 h-4 text-brand-primary flex-shrink-0 mt-0.5" />
                <a href="tel:+919448748736" className="font-mono text-slate-350 hover:text-white transition-all">
                  +91 9448748736
                </a>
              </div>

              <div className="flex gap-3">
                <Mail className="w-4 h-4 text-brand-primary flex-shrink-0 mt-0.5" />
                <a href="mailto:sgindtmk@gmail.com" className="font-mono text-slate-350 hover:text-white transition-all">
                  sgindtmk@gmail.com
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Extreme Bottom border line */}
      <div className="border-t border-slate-900 bg-slate-950 px-4 py-8 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {currentYear} Sri Guru Industries. Created & Hosted with absolute precision standards.</p>
          <p className="flex items-center gap-1">
            Engineered with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for Uncompromising Performance
          </p>
        </div>
      </div>

      {/* Floating WhatsApp Quick-Chat Trigger widget */}
      <div className="fixed bottom-6 right-6 z-50">
        <a
          href="https://wa.me/9448748736"
          target="_blank"
          rel="noopener noreferrer"
          className="w-13 h-13 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl transition-all hover:scale-106 focus:outline-none focus:ring-4 focus:ring-emerald-500/20 group relative"
          title="Direct WhatsApp Helpline"
        >
          <MessageSquare className="w-6 h-6 fill-white" />
          
          {/* Active Help Bubble Notification tooltip */}
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-slate-950" />
          </span>

          {/* Hover helper string */}
          <span className="absolute right-15 bg-slate-900 text-white border border-slate-800 text-[10px] font-bold uppercase tracking-wider p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none">
            WhatsApp Live Support
          </span>
        </a>
      </div>

    </footer>
  );
}
