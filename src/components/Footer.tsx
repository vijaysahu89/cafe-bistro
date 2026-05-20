import { Coffee, ChevronUp, Clock, MapPin, Phone, Instagram, Facebook } from 'lucide-react';

interface FooterProps {
  onOpenReservation: () => void;
}

export default function Footer({ onOpenReservation }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] border-t border-white/5 py-16 text-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-white/5">
          
          {/* Brand Presentation */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 bg-[#C5A059] text-black">
                <Coffee className="w-5 h-5" />
              </div>
              <span className="font-serif text-lg tracking-[0.18em] font-light text-white">CAFE BISTRO</span>
            </div>
            
            <p className="text-xs text-white/40 leading-relaxed font-sans mt-2">
              Vadodara's premier boutique destination opposite D-Mart, Akota. Celebrated for slow-poured micro roasts, pure eggless artisanal pastries, and 48-hour fermented rustic crusts.
            </p>

            <p className="text-[10px] font-mono text-emerald-400 font-semibold uppercase tracking-wider">
              🌿 100% Pure Vegetarian Kitchen
            </p>
          </div>

          {/* Quick Smooth Navigation links */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-mono tracking-[0.3em] text-[#C5A059] uppercase block font-bold">Navigation</h4>
            <ul className="space-y-2.5 text-xs text-white/50 font-mono">
              <li>
                <a href="#home" className="hover:text-white transition-colors">Welcome Lounge</a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">Our Heritage Story</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-white transition-colors">Gourmet Curation</a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-white transition-colors">Diner Reviews</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">Connect / Map</a>
              </li>
            </ul>
          </div>

          {/* Bistro Signature Details */}
          <div className="space-y-4 text-xs font-mono text-white/50">
            <h4 className="text-[10px] font-mono tracking-[0.3em] text-[#C5A059] uppercase block font-bold">Contact Center</h4>
            <div className="space-y-2.5">
              <p className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                <a href="tel:+919904319904" className="hover:text-white transition-colors text-white font-semibold">+91 99043 19904</a>
              </p>
              <p className="flex items-center space-x-2">
                <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>09:30 AM – 11:00 PM Daily</span>
              </p>
              <p className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059] shrink-0 mt-0.5" />
                <span className="font-sans text-[11px] leading-tight">Opp. D-Mart, Akota, Vadodara, Gujarat 390007</span>
              </p>
            </div>
          </div>

          {/* Community & Action */}
          <div className="space-y-5">
            <h4 className="text-[10px] font-mono tracking-[0.3em] text-[#C5A059] uppercase block font-bold">Connect</h4>
            <p className="text-xs text-white/40 leading-relaxed">
              Plan special high tea events, family birthday gatekeepings, or pre-order freshly baked batch sourdough.
            </p>
            <div className="flex items-center space-x-3 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 border border-white/10 hover:border-[#C5A059] text-white/60 hover:text-[#C5A059] transition-colors"
                aria-label="Instagram profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 border border-white/10 hover:border-[#C5A059] text-white/60 hover:text-[#C5A059] transition-colors"
                aria-label="Facebook page"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <button
                onClick={onOpenReservation}
                className="flex-1 py-1.5 bg-[#C5A059] hover:bg-[#E0C184] text-black text-[9px] font-mono font-bold uppercase tracking-widest text-center"
              >
                Reserve Now
              </button>
            </div>
          </div>

        </div>

        {/* Footer Bottom metadata lines */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[10px] font-mono text-white/30 gap-4">
          <div>
            <p>© {new Date().getFullYear()} Cafe Bistro Vadodara. All culinary copyright reserved.</p>
            <p className="text-[8px] mt-1 text-white/20">Handcrafted under vegetarian code standards.</p>
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center space-x-1 hover:text-white transition-colors py-1.5 px-3 border border-white/5 hover:border-white/10 bg-[#0A0A0A]"
            aria-label="Scroll back to top of the page"
          >
            <span>Top</span>
            <ChevronUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
