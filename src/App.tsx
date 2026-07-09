import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import QuoteForm from "./components/QuoteForm";
import Footer from "./components/Footer";

export default function App() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80; // adjusted navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-50 overflow-x-hidden antialiased">
      
      {/* Navbar Section */}
      <Navbar 
        onQuoteClick={() => scrollToSection("contact")} 
      />

      {/* Main Pages content */}
      <main>
        
        {/* Hero Section */}
        <Hero 
          onQuoteClick={() => scrollToSection("contact")} 
          onExploreClick={() => scrollToSection("services")}
        />

        {/* About Us Legacy Info */}
        <About />

        {/* Capabilities and Specs matrix */}
        <Services />

        {/* RFQ Custom Quote Form */}
        <QuoteForm />

      </main>

      {/* Footer & Chat Integration */}
      <Footer />

    </div>
  );
}

