/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Menu, X, Phone, MessageSquare, ShieldCheck } from "lucide-react";
import logo from "../assets/logo.jpeg";

export interface NavbarProps {
  onQuoteClick: () => void;
}

export default function Navbar({ onQuoteClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Simple active link tracker
      const sections = ["home", "about", "services", "contact"];
      const current = sections.find((section) => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 120 && rect.bottom >= 120;
        }
        return false;
      });
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // height of sticky navbar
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
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md border-b border-gray-100 py-3"
          : "bg-white/90 backdrop-blur-sm border-b border-gray-150 py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Brand Name */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, "home")}
            className="flex items-center gap-3 decoration-transparent group focus:outline-none"
          >
            <div className="relative w-11 h-11 flex-shrink-0 rounded-full overflow-hidden border-2 border-brand-primary/30 shadow-inner flex items-center justify-center bg-slate-900">
              <img
                src={logo}
                alt="Sri Guru Industries Logo"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="flex flex-col">
              <span className="text-lg font-bold text-slate-950 font-sans tracking-tight leading-tight uppercase group-hover:text-brand-primary transition-colors">
                Sri Guru Industries
              </span>
              <span className="text-[10px] text-brand-stone font-mono tracking-wider font-semibold uppercase flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-brand-primary inline" /> ISO 9001:2015 Legacy
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {[
              { id: "home", label: "Home" },
              { id: "about", label: "About" },
              { id: "services", label: "Services" },
              { id: "contact", label: "Contact Us" },
            ].map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`relative px-3 py-2 text-sm font-medium transition-all ${
                  activeSection === link.id
                    ? "text-brand-primary"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-brand-primary rounded-full" />
                )}
              </a>
            ))}
          </nav>

          {/* Tools & Call Button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://wa.me/9448748736"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-xs font-bold transition-all shadow-sm hover:shadow-md flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-white" /> WhatsApp Support
            </a>
            <button
              onClick={onQuoteClick}
              className="px-5 py-2 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-full text-xs font-bold transition-all shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
            >
              Request Quote
            </button>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href="tel:+919448748736"
              className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-full border border-emerald-100 transition-colors"
              title="Call Us"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-700 hover:text-brand-primary focus:outline-none hover:bg-slate-50 rounded-full border border-slate-100 transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 shadow-xl py-4 transition-all duration-300">
          <div className="px-4 space-y-2">
            {[
              { id: "home", label: "Home" },
              { id: "about", label: "About" },
              { id: "services", label: "Services" },
              { id: "contact", label: "Contact Us" },
            ].map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`block px-4 py-3 rounded-lg text-base font-medium transition-all ${
                  activeSection === link.id
                    ? "bg-brand-lime-bg text-brand-primary-dark font-semibold border-l-4 border-brand-primary"
                    : "text-slate-700 hover:bg-slate-50 hover:text-brand-primary"
                }`}
              >
                {link.label}
              </a>
            ))}
            
            <div className="pt-4 border-t border-slate-100 flex flex-col gap-2 mt-2">
              <a
                href="https://wa.me/9448748736"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-center rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5 fill-white" /> WhatsApp Support
              </a>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onQuoteClick();
                }}
                className="w-full px-4 py-3 bg-brand-primary text-white text-center rounded-lg text-xs font-bold hover:bg-brand-primary-dark transition-all shadow-sm"
              >
                Request Custom Quote
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
