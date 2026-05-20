import { useState, useEffect } from 'react';
import { Coffee, Menu, X, Phone, CalendarRange } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  onOpenReservation: () => void;
}

export default function Header({ currentPage, setCurrentPage, onOpenReservation }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor scrolling to add background blur/shadow for the premium sticky effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        isScrolled || setIsScrolled(true);
      } else {
        !isScrolled || setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isScrolled]);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'menu', label: 'Menu' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (id: string) => {
    setCurrentPage(id);
    setIsOpen(false);
    
    // Smooth scroll to section if elements exist, otherwise let state routing handle it
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        id="app-header"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#0A0A0A]/95 backdrop-blur-md shadow-2xl border-b border-white/10 py-3' 
            : 'bg-[#0A0A0A]/60 backdrop-blur-sm border-b border-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center space-x-2 group focus:outline-none"
              id="header-logo-btn"
              aria-label="Cafe Bistro Home"
            >
              <div className="p-2 bg-[#C5A059] text-black rounded-lg transition-transform duration-300 group-hover:rotate-12">
                <Coffee className="w-5 h-5" />
              </div>
              <div className="text-left font-sans">
                <span className="block font-serif text-lg font-light tracking-[0.18em] text-[#F8FAFC] sm:text-xl">
                  CAFE BISTRO
                </span>
                <span className="block text-[9px] font-mono tracking-widest text-[#C5A059] uppercase">
                  Est. 2018 • Vadodara
                </span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative text-[11px] uppercase tracking-widest font-medium transition-colors py-2 focus:outline-none ${
                    currentPage === item.id 
                      ? 'text-[#C5A059]' 
                      : 'text-white/60 hover:text-white'
                  }`}
                  id={`nav-link-${item.id}`}
                >
                  {item.label}
                  {currentPage === item.id && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C5A059]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </nav>

            {/* Actions Panel */}
            <div className="hidden sm:flex items-center space-x-4">
              <a
                href="tel:+919904319904"
                className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full border border-white/10 text-xs font-mono text-white/70 hover:bg-white/5 transition-colors"
                id="header-phone-url"
              >
                <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>+91 9904319904</span>
              </a>
              <button
                onClick={onOpenReservation}
                className="inline-flex items-center space-x-1.5 bg-[#C5A059] hover:bg-[#E0C184] text-black px-4.5 py-2.5 rounded-none text-xs font-semibold tracking-widest uppercase transition-all active:scale-95 shadow-lg shadow-[#C5A059]/15"
                id="btn-nav-reserve"
              >
                <CalendarRange className="w-3.5 h-3.5" />
                <span>Book Table</span>
              </button>
            </div>

            {/* Mobile Hamburger Trigger */}
            <div className="flex items-center space-x-2 md:hidden">
              <button
                onClick={onOpenReservation}
                className="bg-[#C5A059] hover:bg-[#E0C184] text-black p-2 rounded-none text-xs font-bold uppercase tracking-wider focus:outline-none sm:px-3 sm:py-2 transition-transform active:scale-95"
                aria-label="Book Table Quickly"
                id="btn-nav-reserve-mobile"
              >
                <CalendarRange className="w-4 h-4 sm:hidden" />
                <span className="hidden sm:inline text-[10px] tracking-widest">Book Table</span>
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-white/80 rounded-lg border border-white/10 hover:bg-white/5 transition-colors focus:outline-none"
                aria-label={isOpen ? "Close Menu" : "Open Menu"}
                id="btn-hamburger"
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-[65px] left-0 w-full bg-[#0A0A0A]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl z-30 md:hidden"
            id="mobile-menu-drawer"
          >
            <div className="px-4 py-6 space-y-4 max-w-lg mx-auto">
              <div className="grid grid-cols-1 gap-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-none transition-all text-xs font-bold uppercase tracking-widest flex items-center justify-between ${
                      currentPage === item.id 
                        ? 'bg-white/10 text-[#C5A059] border-l-2 border-[#C5A059]' 
                        : 'text-white/70 hover:bg-white/5'
                    }`}
                    id={`mobile-nav-link-${item.id}`}
                  >
                    <span>{item.label}</span>
                    <span className={`text-[10px] font-mono ${currentPage === item.id ? 'text-[#C5A059]' : 'text-white/30'}`}>
                      {item.id === 'home' ? '• Welcome' : `• ${item.id.toUpperCase()}`}
                    </span>
                  </button>
                ))}
              </div>

              {/* Quick Call Action for Mobile */}
              <div className="pt-4 border-t border-white/10 flex flex-col gap-2">
                <a
                  href="tel:+919904319904"
                  className="w-full flex items-center justify-center space-x-2 py-3 bg-[#161616] border border-white/10 rounded-none text-center text-xs font-bold uppercase tracking-widest text-white/80 focus:outline-none"
                  id="mobile-phone-call-action"
                >
                  <Phone className="w-4 h-4 text-[#C5A059]" />
                  <span>Call: +91 9904319904</span>
                </a>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenReservation();
                  }}
                  className="w-full flex items-center justify-center space-x-2 py-3 bg-[#C5A059] text-black rounded-none text-center text-xs font-bold uppercase tracking-widest shadow-lg active:scale-[0.98] transition-all"
                  id="mobile-reserve-table-action"
                >
                  <CalendarRange className="w-4 h-4" />
                  <span>Instant Reservation</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
