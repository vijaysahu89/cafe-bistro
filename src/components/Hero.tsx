import { ArrowRight, Star, CalendarDays, Compass } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onExploreMenu: () => void;
  onOpenReservation: () => void;
}

export default function Hero({ onExploreMenu, onOpenReservation }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-[95vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#0A0A0A]"
    >
      {/* Visual background with elegant overlay */}
      <div className="absolute inset-0 z-0 text-white">
        <img
          src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1400&q=80"
          alt="Cafe Bistro premium ambient interior"
          className="w-full h-full object-cover object-center opacity-40 scale-100"
          referrerPolicy="no-referrer"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/85 to-[#0A0A0A]/50" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left text-white">
        <div className="max-w-3xl">
          {/* Welcome Tag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-none text-[10px] font-mono font-medium tracking-[0.25em] text-[#C5A059] uppercase mb-6"
          >
            <span className="w-1.5 h-1.5 bg-[#C5A059] rounded-full animate-pulse" />
            <span>Est. 2018 — Vadodara</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-[1.1] text-white"
          >
            The Art of <br />
            <span className="italic text-[#C5A059] font-normal font-serif">Slow Brewing & Fine Crusts.</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-sm sm:text-base text-white/50 font-sans leading-relaxed tracking-wide max-w-xl"
          >
            Experience curated signature coffee blends, 48-hour fermented artisanal sourdough breads, and elegant vegetarian pastries within an ocean of refined tranquility in Akota.
          </motion.p>

          {/* Metrics Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-3.5 text-xs font-mono"
          >
            <div className="flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2">
              <Star className="w-4 h-4 text-[#C5A059] fill-[#C5A059]" />
              <span className="font-bold text-base text-white">4.2</span>
              <span className="text-white/40">/5 Stars</span>
            </div>
            <div className="bg-white/5 border border-white/10 px-4 py-2 text-white/60">
              <span className="font-semibold text-white">1,894</span> Google Reviews
            </div>
            <div className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 text-emerald-400 font-semibold animate-pulse">
              Open Daily • 09:30 AM – 11:00 PM
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={onExploreMenu}
              className="inline-flex items-center justify-center space-x-2.5 bg-[#C5A059] hover:bg-[#E0C184] text-black px-7 py-4 rounded-none font-bold text-xs uppercase tracking-widest transition-all active:scale-95"
              id="hero-explore-menu-btn"
            >
              <Compass className="w-4 h-4 text-black" />
              <span>Explore Gourmet Menu</span>
              <ArrowRight className="w-4 h-4 text-black" />
            </button>
            <button
              onClick={onOpenReservation}
              className="inline-flex items-center justify-center space-x-2.5 bg-transparent hover:bg-white/5 border border-[#C5A059] px-7 py-4 rounded-none font-bold text-xs uppercase tracking-widest text-[#C5A059] transition-all active:scale-95"
              id="hero-reserve-table-btn"
            >
              <CalendarDays className="w-4 h-4" />
              <span>Book Table</span>
            </button>
          </motion.div>

          {/* Quick Info Points */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-6 pt-8 border-t border-white/10 text-xs text-white/40 font-mono"
          >
            <div>
              <p className="text-[#C5A059] text-[10px] uppercase tracking-wider">Premium Service</p>
              <p className="font-semibold text-white mt-1">Dine-in • Takeaway</p>
            </div>
            <div>
              <p className="text-[#C5A059] text-[10px] uppercase tracking-wider">Ethos</p>
              <p className="font-semibold text-white mt-1">100% Pure Vegetarian</p>
            </div>
            <div className="col-span-2 md:col-span-1">
              <p className="text-[#C5A059] text-[10px] uppercase tracking-wider">Atmosphere</p>
              <p className="font-semibold text-white mt-1">Sophisticated & Cozy</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Warm Glow */}
      <div className="absolute -bottom-16 right-0 w-[400px] h-[400px] bg-[#C5A059]/5 rounded-full blur-[110px] pointer-events-none z-0" />
    </section>
  );
}
