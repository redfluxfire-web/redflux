import React, { useState, useEffect } from 'react';
import { Flame, PhoneCall, Menu, X } from 'lucide-react';

export default function Navbar({ onOpenQuoteModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Solutions', href: '#solutions' },
    { name: 'Catalog', href: '#catalog' },
    { name: 'Estimator', href: '#estimator' },
    { name: 'AMC Services', href: '#amc' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 84;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const offsetPosition = elementRect - bodyRect - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-ink/90 backdrop-blur-md py-3 shadow-2xl border-b border-white/10' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Brand */}
          <a href="#" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-full bg-brand-red flex items-center justify-center shrink-0 shadow-md">
              <Flame className="w-4.5 h-4.5 text-white" strokeWidth={2.25} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-extrabold text-lg tracking-tight text-white uppercase">
                Redflux
              </span>
              <span className="text-[9px] tracking-[0.18em] text-white/40 font-semibold uppercase mt-0.5 hidden sm:block">
                Fire Safety &amp; Protection
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 bg-white/10 border border-white/10 backdrop-blur-md rounded-full px-2 py-1.5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-4 py-1.5 text-sm font-medium text-white/70 hover:text-white rounded-full hover:bg-white/10 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenQuoteModal}
              className="bg-white/10 hover:bg-white/20 border border-white/15 text-white hidden sm:flex rounded-full text-sm font-semibold px-5 py-2.5 items-center gap-2 cursor-pointer transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-brand-red" />
              <span>Request a Quote</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden w-10 h-10 rounded-full border border-white/15 bg-white/10 backdrop-blur-md flex items-center justify-center text-white"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile overlay menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-ink/95 backdrop-blur-xl border-b border-white/10 shadow-2xl px-4 py-4 max-h-[calc(100vh-4.5rem)] overflow-y-auto">
          <div className="flex flex-col max-w-7xl mx-auto">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="py-3.5 border-b border-white/10 last:border-0 text-sm font-semibold text-white/80 hover:text-white"
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuoteModal();
              }}
              className="btn-brand bg-brand-red rounded-full mt-4 text-sm font-semibold px-5 py-3.5 flex items-center justify-center gap-2 cursor-pointer text-white shadow-lg"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Request a Quote</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
