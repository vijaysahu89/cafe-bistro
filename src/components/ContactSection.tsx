import { useState, FormEvent } from 'react';
import { Phone, MapPin, Clock, CalendarDays, Mail, Send, CheckCircle } from 'lucide-react';

interface ContactSectionProps {
  onOpenReservation: () => void;
}

export default function ContactSection({ onOpenReservation }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    // Simulate instant secure form submission
    setSuccess(true);
    setName('');
    setEmail('');
    setMessage('');

    setTimeout(() => {
      setSuccess(false);
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 bg-[#0A0A0A] border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-left mb-16 max-w-xl">
          <span className="text-[11px] font-mono font-medium tracking-[0.3em] text-[#C5A059] uppercase block mb-2">Connect with Us</span>
          <h2 className="text-3xl font-serif font-light tracking-tight text-white sm:text-4xl">
            Location & Contacts
          </h2>
          <div className="w-12 h-0.5 bg-[#C5A059] mt-3" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-6xl mx-auto">
          
          {/* Business Info Column */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              
              {/* Address */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white/5 border border-white/10 rounded-none shrink-0 mt-1">
                  <MapPin className="w-5 h-5 text-[#C5A059]" />
                </div>
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-white/40">Dine-In Lounge Address</h4>
                  <p className="mt-1 text-sm font-sans text-white/80 leading-relaxed">
                    Cafe Bistro, Ground floor, Opposite D-mart, Besides Shankheshwar Parshwanath Marg, Akota, Vadodara, Gujarat 390007
                  </p>
                </div>
              </div>

              {/* Phone (Click to Call) */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white/5 border border-white/10 rounded-none shrink-0 mt-1">
                  <Phone className="w-5 h-5 text-[#C5A059]" />
                </div>
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-white/40">Direct Phone Connections</h4>
                  <div className="mt-1 flex flex-col items-start gap-1">
                    <a 
                      href="tel:+919904319904" 
                      className="text-base text-white hover:text-[#C5A059] font-mono font-bold transition-colors inline-block"
                      id="call-btn-contact-main"
                      title="Tap to call Cafe Bistro"
                    >
                      +91 99043 19904
                    </a>
                    <p className="text-[10px] text-white/40 font-mono italic">Click button to dial directly</p>
                  </div>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white/5 border border-white/10 rounded-none shrink-0 mt-1">
                  <Clock className="w-5 h-5 text-[#C5A059]" />
                </div>
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-white/40">Operating Calendar</h4>
                  <p className="mt-1 text-sm text-white/80 font-mono">
                    09:30 AM – 11:00 PM Daily
                  </p>
                  <p className="text-[10px] text-emerald-400 mt-1 uppercase font-semibold tracking-wider font-mono">
                    Kitchen last orders 10:45 PM
                  </p>
                </div>
              </div>

              {/* General Inquiries */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white/5 border border-white/10 rounded-none shrink-0 mt-1">
                  <Mail className="w-5 h-5 text-[#C5A059]" />
                </div>
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-white/40">Digital Letters</h4>
                  <a href="mailto:contact@cafebistrovadodara.com" className="mt-1 text-sm font-mono text-white/80 hover:text-[#C5A059] block">
                    hello@cafebistrovadodara.com
                  </a>
                </div>
              </div>

            </div>

            {/* Quick action buttons */}
            <div className="pt-6 border-t border-white/5 space-y-3">
              <button
                onClick={onOpenReservation}
                className="w-full py-4 bg-[#C5A059] hover:bg-[#E0C184] text-black font-semibold text-xs font-mono uppercase tracking-widest rounded-none shadow-lg shadow-[#C5A059]/10 inline-flex items-center justify-center space-x-2"
              >
                <CalendarDays className="w-4 h-4" />
                <span>Instant Sourdough Table Reservation</span>
              </button>
              <a
                href="https://wa.me/919904319904"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 bg-[#25D366] text-white font-bold text-xs font-mono uppercase tracking-widest text-center hover:bg-[#20ba55] transition-colors block"
              >
                Instant Query Over WhatsApp
              </a>
            </div>

          </div>

          {/* Form & Map Interaction column */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Google Maps Real Responsive Embed */}
            <div className="rounded-none border border-white/10 bg-[#161616] overflow-hidden p-1 shadow-xl">
              <div className="relative h-64 sm:h-80 bg-[#0A0A0A]">
                <iframe
                  title="Cafe Bistro Location Map, Akota"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.314643354366!2d73.15396657597148!3d22.298284542456456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc63158dc18eb%3A0xed452a26569ec114!2sAkota%20D-Mart!5e0!3m2!1sen!2sin!4v1716233400000!5m2!1sen!2sin"
                  className="absolute inset-0 w-full h-full border-0 grayscale contrast-125 opacity-70"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                
                {/* Visual marker pin mock overlay */}
                <span className="absolute bottom-3 left-3 bg-[#0A0A0A]/90 p-2.5 border border-white/10 text-[9px] font-mono uppercase text-[#C5A059] tracking-wider font-semibold">
                  📌 Next to D-Mart, Akota
                </span>
              </div>
            </div>

            {/* Quick Digital Message Form */}
            <div className="bg-[#111] border border-white/10 p-6 rounded-none">
              {success ? (
                <div className="text-center py-6 space-y-2">
                  <CheckCircle className="w-10 h-10 text-[#C5A059] mx-auto animate-pulse" />
                  <h4 className="font-serif text-sm text-white">Letter En Route</h4>
                  <p className="text-xs text-white/40 font-mono">Your general inquiry has been saved. We reply within 30 minutes daily.</p>
                </div>
              ) : (
                <form onSubmit={handleSendMessage} className="space-y-4">
                  <h4 className="text-[10px] font-mono font-bold tracking-widest text-[#C5A059] uppercase block border-b border-white/5 pb-2">Send an Instant Note</h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] font-mono tracking-widest uppercase text-white/30">Your Name</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="bg-[#161616] border border-white/10 text-xs px-3.5 py-3 text-white placeholder-white/20 focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] font-mono tracking-widest uppercase text-white/30">Digital Mail Address</label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-[#161616] border border-white/10 text-xs px-3.5 py-3 text-white placeholder-white/20 focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-mono tracking-widest uppercase text-white/30">Comments / Inquiries</label>
                    <textarea
                      required
                      placeholder="Planning a kitty party, special deck crust order, or corporate meeting reservation inquiry? Tell us details..."
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="bg-[#161616] border border-white/10 text-xs p-3.5 text-white placeholder-white/20 focus:outline-none focus:border-[#C5A059] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-5 py-3 bg-white/5 border border-white/10 hover:bg-[#C5A059] hover:text-black font-semibold text-[10px] font-mono uppercase tracking-widest transition-all inline-flex items-center space-x-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Inquiry</span>
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
