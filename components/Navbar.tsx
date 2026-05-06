'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Phone, Leaf } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Booking', href: '#booking' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <img src="/jaclogo.png" alt="Jacinto's" className="h-16 md:h-20 w-auto object-contain drop-shadow-md" />
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className={`text-sm font-bold uppercase tracking-widest transition-colors hover:text-[#8DA18E] ${isScrolled ? 'text-[#2D3436]' : 'text-gray-100'}`}>
                {link.name}
              </a>
            ))}
            <a href="tel:2179749302" className="flex items-center gap-2 bg-[#3A5A40] hover:bg-[#2A4530] text-white px-5 py-2.5 rounded-lg font-bold transition-transform hover:scale-105 active:scale-95 shadow-md border border-[#3A5A40]/20">
              <Phone className="w-4 h-4" />
              (217) 974-9302
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className={isScrolled ? 'text-[#2D3436]' : 'text-white'}>
              {mobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t absolute w-full left-0 shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-1 mt-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-4 text-base font-bold uppercase tracking-widest text-[#2D3436] hover:bg-[#F3F4F1] hover:text-[#3A5A40] rounded-md"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4">
              <a href="tel:2179749302" className="flex items-center justify-center gap-2 bg-[#3A5A40] w-full text-white px-5 py-3 rounded-xl font-bold shadow-md">
                <Phone className="w-5 h-5" />
                Call (217) 974-9302
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
