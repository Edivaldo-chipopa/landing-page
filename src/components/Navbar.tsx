import React, { useState, useEffect } from 'react';
import { Scissors, Menu, X, ExternalLink, Calendar } from 'lucide-react';
import { NAVBAR_BOOKING_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/barberData';
import { InstagramIcon } from './Icons';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Gallery', href: '#gallery' },
    { name: 'Services', href: '#services' },
    { name: 'Location', href: '#location' },
    { name: 'Book', href: NAVBAR_BOOKING_URL, isExternal: true },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0F0F0F]/95 backdrop-blur-md border-b border-neutral-800/80 shadow-2xl py-3'
          : 'bg-[#0F0F0F]/80 backdrop-blur-sm border-b border-neutral-800/40 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo & Subtitle */}
          <a
            href="#"
            className="flex items-center gap-3 group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] rounded-lg p-1"
          >
            <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#DC2626] group-hover:border-[#DC2626]/60 transition-colors shadow-inner">
              <Scissors className="w-5 h-5 -rotate-45 transition-transform group-hover:rotate-0 duration-300" />
            </div>
            <div>
              <div className="font-display font-bold text-lg sm:text-xl text-white tracking-tight flex items-center gap-2">
                Malachi Garcia
                <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-[#DC2626]"></span>
              </div>
              <div className="text-xs font-mono text-neutral-400 tracking-wider flex items-center gap-1 group-hover:text-neutral-200 transition-colors">
                <span className="text-[#DC2626]">@</span>lacemeupkai_
              </div>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target={link.isExternal ? '_blank' : undefined}
                rel={link.isExternal ? 'noopener noreferrer' : undefined}
                className="text-sm font-medium text-neutral-300 hover:text-white transition-colors tracking-wide flex items-center gap-1.5 relative py-1 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#DC2626] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
              >
                {link.name}
                {link.isExternal && <ExternalLink className="w-3.5 h-3.5 text-neutral-500" />}
              </a>
            ))}

            {/* Instagram link icon */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-[#DC2626] transition-colors p-1"
              title="Malachi Garcia Instagram"
              aria-label="Instagram @lacemeupkai_"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>

            {/* Crimson Red Book Now Button linking to https://getsquire.com */}
            <a
              href={NAVBAR_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-bold tracking-wide transition-all duration-200 crimson-glow-sm hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-red-950/30 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Now</span>
            </a>
          </nav>

          {/* Mobile menu button */}
          <div className="flex items-center gap-3 md:hidden">
            <a
              href={NAVBAR_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#DC2626] text-white text-xs font-bold tracking-wide crimson-glow-sm"
            >
              <span>Book</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0F0F0F] border-b border-neutral-800 px-4 pt-3 pb-6 shadow-2xl animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-3">
            <div className="p-3 rounded-lg bg-neutral-950/60 border border-neutral-800/80 mb-1 flex items-center justify-between">
              <div>
                <p className="text-xs text-neutral-400">Independent Barber</p>
                <p className="text-sm font-bold text-white">Malachi Garcia (@lacemeupkai_)</p>
              </div>
              <span className="text-[11px] font-semibold text-[#DC2626] bg-red-950/40 border border-red-800/40 px-2 py-0.5 rounded-full">
                Melissa, TX
              </span>
            </div>

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                target={link.isExternal ? '_blank' : undefined}
                rel={link.isExternal ? 'noopener noreferrer' : undefined}
                className="flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-medium text-neutral-200 hover:bg-neutral-900 hover:text-[#DC2626] transition-colors"
              >
                <span>{link.name}</span>
                {link.isExternal ? (
                  <ExternalLink className="w-4 h-4 text-neutral-500" />
                ) : (
                  <span className="text-neutral-600 text-xs">→</span>
                )}
              </a>
            ))}

            <div className="pt-2 flex flex-col gap-2">
              <a
                href={NAVBAR_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-base font-bold shadow-lg shadow-red-950/40 crimson-glow-sm"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Now on Squire</span>
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 text-sm hover:text-white transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-[#DC2626]" />
                <span>Follow {INSTAGRAM_HANDLE}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
