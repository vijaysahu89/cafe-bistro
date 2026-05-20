import { Award, Heart, ShieldCheck, Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function AboutSection() {
  const highlights = [
    {
      icon: <Award className="w-5 h-5 text-[#C5A059]" />,
      title: 'Artisanal Roasts',
      desc: '100% fine Arabica beans score-graded AA, slow-drip and espresso calibrated daily.'
    },
    {
      icon: <Heart className="w-5 h-5 text-[#C5A059]" />,
      title: 'Vegetarian Kitchen',
      desc: 'Entirely vegetarian and eggless preparations, adhering to pristine local gastronomic habits.'
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#C5A059]" />,
      title: 'Fermentation Art',
      desc: 'Artisanal sourdough deck crusts fermented carefully over 48 hours for signature texture.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#0D0D0D] border-b border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-left mb-16 max-w-xl">
          <span className="text-[11px] font-mono font-medium tracking-[0.3em] text-[#C5A059] uppercase block mb-2">Our Heritage</span>
          <h2 className="text-3xl font-serif font-light tracking-tight text-white sm:text-4xl">
            Where Craft Meets <span className="italic text-[#C5A059]">Tranquility</span>
          </h2>
          <div className="w-12 h-0.5 bg-[#C5A059] mt-4" />
        </div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Images Layout (Bento style with dark theme elements) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-none overflow-hidden border border-white/10 bg-[#161616] p-1">
                <img
                  src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&q=80"
                  alt="Cafe atmosphere coffee cup"
                  className="w-full h-44 object-cover grayscale opacity-90 hover:grayscale-0 hover:scale-105 transition-all duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
              <div className="p-5 bg-[#161616] border border-white/10 flex flex-col justify-center items-center text-center rounded-none">
                <div className="text-4xl font-serif font-light text-white">4.2</div>
                <div className="flex text-[#C5A059] my-1.5 justify-center gap-0.5">
                  {[...Array(4)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
                  ))}
                  <Star className="w-3.5 h-3.5 text-white/20" />
                </div>
                <div className="text-[9px] font-mono text-white/50 uppercase tracking-widest mt-1">1,894 Google Reviews</div>
              </div>
            </div>

            <div className="space-y-4 pt-6">
              <div className="rounded-none overflow-hidden border border-white/10 bg-[#161616] p-1">
                <img
                  src="https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=400&q=80"
                  alt="Artisanal flaky sourdough pastries"
                  className="w-full. h-60 object-cover grayscale opacity-90 hover:grayscale-0 hover:scale-105 transition-all duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-justify font-sans text-sm sm:text-base text-white/60 leading-relaxed">
              <p>
                Established in 2018 opposite D-Mart in Akota, Vadodara, <span className="font-semibold text-white">Cafe Bistro</span> has refined local gastronomy by merging classic European boutique charm with pure, customized vegetarian craft.
              </p>
              <p>
                Every morning begins with the premium aroma of hand-calibrated Arabic espresso pulling from our espresso bars and beautiful golden loaves of sourdough bread rising inside our deck ovens. We source high-cream local milk and incorporate regional infusions like saffron and cardamom to create memorable cross-cultural signature coffees.
              </p>
              <p className="font-serif font-light text-[#C5A059] italic text-base sm:text-lg pt-2">
                “Excellent espresso, unhurried fermentation, and absolute dedication to quiet hospitality are the metrics we live by.”
              </p>
            </div>

            {/* Highlights Lists */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-white/10">
              {highlights.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="p-1.5 bg-white/5 border border-white/10">
                      {item.icon}
                    </div>
                    <span className="font-serif font-semibold text-xs text-white uppercase tracking-wider">{item.title}</span>
                  </div>
                  <p className="text-xs text-white/40 leading-relaxed font-sans">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Background Graphic */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#C5A059]/3 rounded-full blur-[140px] -translate-y-1/2 pointer-events-none" />
    </section>
  );
}
