import { useState, useEffect, FormEvent, MouseEvent } from 'react';
import { CalendarRange, X, Check, Users, MapPin, Clock, CalendarDays, ClipboardList, Trash2, Minus, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Reservation } from '../types';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  
  // Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('07:30 PM');
  const [guests, setGuests] = useState<number>(2);
  const [tableArea, setTableArea] = useState<'indoor' | 'outdoor-terrace' | 'window-side'>('indoor');
  const [specialRequests, setSpecialRequests] = useState('');

  // UI Flow Status
  const [loading, setLoading] = useState(false);
  const [recentlyBooked, setRecentlyBooked] = useState<Reservation | null>(null);
  const [viewLedger, setViewLedger] = useState(false);

  // Load bookings from local storage to keep persistent data alive
  useEffect(() => {
    const saved = localStorage.getItem('cafe_bistro_reservations');
    if (saved) {
      try {
        setReservations(JSON.parse(saved));
      } catch (e) {
        console.error("Local reservation catalog corrupted", e);
      }
    }
    
    // Set default date to today's date formatted (YYYY-MM-DD)
    const today = new Date();
    const formatted = today.toISOString().split('T')[0];
    setDate(formatted);
  }, []);

  const handlePostReservation = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !date) return;

    setLoading(true);

    const newBooking: Reservation = {
      id: `RES-${Math.floor(1000 + Math.random() * 9000)}`,
      name,
      phone,
      date,
      time,
      guests,
      tableArea,
      specialRequests: specialRequests || undefined,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    };

    // Simulate luxury API response lag
    setTimeout(() => {
      const updated = [newBooking, ...reservations];
      setReservations(updated);
      localStorage.setItem('cafe_bistro_reservations', JSON.stringify(updated));
      
      setRecentlyBooked(newBooking);
      setLoading(false);

      // Reset standard inputs
      setName('');
      setPhone('');
      setSpecialRequests('');
    }, 1200);
  };

  const handleDeleteBooking = (id: string, e: MouseEvent) => {
    e.stopPropagation();
    const updated = reservations.filter((r) => r.id !== id);
    setReservations(updated);
    localStorage.setItem('cafe_bistro_reservations', JSON.stringify(updated));
  };

  const getAreaLabel = (area: string) => {
    switch(area) {
      case 'indoor': return 'Cozy Indoor Lounge';
      case 'outdoor-terrace': return 'Alfresco Rooftop Terrazzo';
      case 'window-side': return 'Aesthetic Window Side';
      default: return area;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-md"
            id="reservation-backdrop-overlay"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="relative w-full max-w-2xl bg-[#0D0D0D] border border-white/10 rounded-none shadow-2xl z-10 overflow-hidden flex flex-col max-h-[90vh]"
            id="book-table-modal"
          >
            {/* Header */}
            <div className="px-6 py-5 bg-[#111] border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <CalendarRange className="w-5 h-5 text-[#C5A059]" />
                <div>
                  <h3 className="font-serif text-sm uppercase tracking-widest text-white">Table Booking Portal</h3>
                  <p className="text-[9px] font-mono text-white/40 uppercase tracking-widest">Akota, Vadodara • 09:30 AM - 11:00 PM</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                {/* View Ledger Toggle */}
                {reservations.length > 0 && (
                  <button
                    onClick={() => {
                      setViewLedger(!viewLedger);
                      setRecentlyBooked(null);
                    }}
                    className="inline-flex items-center space-x-1 py-1 px-2.5 bg-white/5 hover:bg-white/10 text-[9px] font-mono uppercase tracking-widest border border-white/10 text-white/70"
                  >
                    <ClipboardList className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>{viewLedger ? 'Form' : 'My Bookings'}</span>
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="p-1.5 hover:bg-white/5 text-white/50 hover:text-white transition-colors"
                  aria-label="Exit Reservation modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Content Body */}
            <div className="p-6 overflow-y-auto flex-1 h-full min-h-0">
              
              {/* LEDGER SCREEN */}
              {viewLedger ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#C5A059]">Active Booking Permits ({reservations.length})</h4>
                    <button
                      onClick={() => {
                        localStorage.removeItem('cafe_bistro_reservations');
                        setReservations([]);
                        setViewLedger(false);
                      }}
                      className="text-[9px] font-mono text-rose-500 hover:text-rose-400 uppercase tracking-widest"
                    >
                      Purge Logs
                    </button>
                  </div>

                  <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                    {reservations.map((res) => (
                      <div 
                        key={res.id} 
                        className="bg-[#111] border border-white/5 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2.5">
                            <span className="bg-[#C5A059]/15 text-[#C5A059] text-[10px] font-mono px-2 py-0.5 font-bold uppercase tracking-wider">{res.id}</span>
                            <h5 className="font-serif text-sm text-white font-semibold">{res.name}</h5>
                          </div>
                          <div className="grid grid-cols-2 gap-x-4 gap-y-1 pt-1.5 text-[11px] font-mono text-white/50">
                            <p>🛋 {getAreaLabel(res.tableArea)}</p>
                            <p>📅 {res.date} @ {res.time}</p>
                            <p>👥 {res.guests} Guests</p>
                            <p>📞 {res.phone}</p>
                          </div>
                          {res.specialRequests && (
                            <p className="text-[10px] italic text-white/40 font-sans mt-1.5">Note: "{res.specialRequests}"</p>
                          )}
                        </div>
                        <button
                          onClick={(e) => handleDeleteBooking(res.id, e)}
                          className="p-2 border border-white/5 hover:border-white/10 text-white/40 hover:text-rose-500 hover:bg-white/5 self-end sm:self-center transition-colors"
                          title="Delete booking permit"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : recentlyBooked ? (
                /* SUCCESS SCREEN */
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-6 text-center space-y-6 max-w-md mx-auto"
                >
                  <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-lg">
                    <Check className="w-8 h-8 shrink-0 stroke-[3]" />
                  </div>

                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-[#C5A059] uppercase block mb-1">Reservation Permit Issued</span>
                    <h4 className="text-2xl font-serif text-white tracking-wide">Table Request Registered</h4>
                    <p className="text-xs text-white/40 mt-1">Please show this permit to the maître d’ upon check-in opposite D-Mart.</p>
                  </div>

                  {/* Summary Slip */}
                  <div className="bg-[#111] border border-white/10 p-5 text-left text-xs font-mono space-y-3 rounded-none relative">
                    {/* Decorative punch holes */}
                    <div className="absolute top-2 right-2 border border-[#C5A059]/30 text-[#C5A059] text-[9px] font-bold px-2 py-0.5 tracking-wider uppercase bg-[#161616]">
                      {recentlyBooked.id}
                    </div>

                    <p className="border-b border-white/5 pb-2 uppercase tracking-wider text-[#C5A059] font-bold">Summary Receipt</p>
                    
                    <div className="space-y-2 text-white/70">
                      <p><span className="text-white/40 uppercase">Guest Lead:</span> <span className="font-sans font-semibold text-white">{recentlyBooked.name}</span></p>
                      <p><span className="text-white/40 uppercase">Phone:</span> {recentlyBooked.phone}</p>
                      <p><span className="text-white/40 uppercase">Calendar:</span> {recentlyBooked.date} @ {recentlyBooked.time}</p>
                      <p><span className="text-white/40 uppercase">Covers:</span> {recentlyBooked.guests} People</p>
                      <p><span className="text-white/40 uppercase">Section:</span> {getAreaLabel(recentlyBooked.tableArea)}</p>
                    </div>

                    {recentlyBooked.specialRequests && (
                      <div className="pt-2 border-t border-white/5 text-[11px] italic text-white/50">
                        <span className="text-[#C5A059] not-italic mr-1 text-[10px] uppercase">Note:</span> "{recentlyBooked.specialRequests}"
                      </div>
                    )}
                  </div>

                  <div className="pt-4 flex justify-center gap-3">
                    <button
                      onClick={() => setRecentlyBooked(null)}
                      className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 font-mono text-[10px] uppercase tracking-widest text-center"
                    >
                      Book Another Seating
                    </button>
                    <button
                      onClick={onClose}
                      className="px-6 py-2.5 bg-[#C5A059] text-black font-mono text-[10px] uppercase tracking-widest font-bold hover:bg-[#E0C184]"
                    >
                      Awesome, Close
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* FORM SCREEN */
                <form onSubmit={handlePostReservation} className="space-y-5">
                  
                  {loading ? (
                    <div className="py-20 text-center space-y-3">
                      <div className="w-10 h-10 border-2 border-[#C5A059] border-t-transparent rounded-full animate-spin mx-auto" />
                      <p className="text-xs text-white/40 font-mono tracking-widest uppercase">Issuing Seating Permit...</p>
                    </div>
                  ) : (
                    <>
                      {/* Name & Phone */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-mono uppercase tracking-widest text-white/40">Your Name (Lead Diner)</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Varun Chawla"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="bg-[#161616] border border-white/10 text-xs px-3.5 py-3 h-11 text-white placeholder-white/20 focus:outline-none focus:border-[#C5A059]"
                            id="res-input-name"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-mono uppercase tracking-widest text-white/40">Contact Number</label>
                          <input
                            type="tel"
                            required
                            placeholder="e.g. +91 9904319904"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="bg-[#161616] border border-white/10 text-xs px-3.5 py-3 h-11 text-white placeholder-white/20 focus:outline-none focus:border-[#C5A059]"
                            id="res-input-phone"
                          />
                        </div>
                      </div>

                      {/* Date & Time Slot Dropdown */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-mono uppercase tracking-widest text-white/40">Inquiry Date</label>
                          <div className="relative">
                            <input
                              type="date"
                              required
                              value={date}
                              onChange={(e) => setDate(e.target.value)}
                              className="w-full bg-[#161616] border border-white/10 text-xs px-3.5 py-3 h-11 text-white focus:outline-none focus:border-[#C5A059] font-mono"
                              id="res-input-date"
                            />
                          </div>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-mono uppercase tracking-widest text-white/40">Desired Hour Slot</label>
                          <select
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            className="bg-[#161616] border border-white/10 text-xs px-3.5 py-3 h-11 text-white focus:outline-none focus:border-[#C5A059] font-mono uppercase"
                            id="res-input-time"
                          >
                            <option value="09:30 AM">09:30 AM (Breakfast)</option>
                            <option value="11:00 AM">11:00 AM (Brunch)</option>
                            <option value="12:30 PM">12:30 PM (Lunch Main)</option>
                            <option value="02:00 PM">02:00 PM</option>
                            <option value="04:30 PM">04:30 PM (High Tea)</option>
                            <option value="06:00 PM">06:00 PM</option>
                            <option value="07:30 PM">07:30 PM (Dinner Hour)</option>
                            <option value="09:00 PM">09:00 PM (Premium Diner)</option>
                            <option value="10:30 PM">10:30 PM (Late Coffee)</option>
                          </select>
                        </div>
                      </div>

                      {/* Seating Preference Selector Grid */}
                      <div className="space-y-2">
                        <label className="text-[10px] font-mono uppercase tracking-widest text-white/40 block">Preferred Seating Lounge</label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {[
                            { value: 'indoor', label: '🛋 Cozy Lounge', desc: 'Sleek leather seating, optimal AC' },
                            { value: 'outdoor-terrace', label: '🌿 Rooftop Terrazzo', desc: 'Soft breeze, ambient candles' },
                            { value: 'window-side', label: '✨ Window Side View', desc: 'Instagrammable, opposite D-Mart' }
                          ].map((x) => (
                            <button
                              key={x.value}
                              type="button"
                              onClick={() => setTableArea(x.value as any)}
                              className={`p-3 text-left border rounded-none transition-all ${
                                tableArea === x.value
                                  ? 'bg-white/5 border-[#C5A059] text-white'
                                  : 'bg-[#161616] border-white/5 text-white/50 hover:border-white/10 hover:text-white/80'
                              }`}
                            >
                              <p className="text-xs font-serif font-semibold">{x.label}</p>
                              <p className="text-[9px] text-white/30 font-sans mt-0.5 leading-tight">{x.desc}</p>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Guest Count Counter */}
                      <div className="flex items-center justify-between bg-[#161616] border border-white/5 p-4 rounded-none">
                        <div className="space-y-0.5">
                          <label className="text-[10px] font-mono uppercase tracking-widest text-white/40 block">Diners / Covers count</label>
                          <span className="text-[11px] text-white/60 font-sans">For kitty parties or conferences, contact us directly.</span>
                        </div>
                        <div className="flex items-center space-x-3.5">
                          <button
                            type="button"
                            onClick={() => setGuests(prev => Math.max(1, prev - 1))}
                            className="p-1.5 border border-white/10 hover:border-white/20 hover:bg-white/5 text-white/70"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="text-sm font-mono text-white font-bold w-6 text-center">{guests}</span>
                          <button
                            type="button"
                            onClick={() => setGuests(prev => Math.min(10, prev + 1))}
                            className="p-1.5 border border-white/10 hover:border-white/20 hover:bg-white/5 text-white/70"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Special Notes (dietary/celebrations) */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-mono uppercase tracking-widest text-white/40">Special Custom Demands (Optional)</label>
                        <textarea
                          placeholder="Anniversaries, severe nut allergies, high-chair requirement for kids, or specific playlist vibes..."
                          rows={2}
                          value={specialRequests}
                          onChange={(e) => setSpecialRequests(e.target.value)}
                          className="bg-[#161616] border border-white/10 text-xs px-3.5 py-3 text-white placeholder-white/20 focus:outline-none focus:border-[#C5A059] resize-none"
                        />
                      </div>

                      {/* Submit */}
                      <div className="pt-2 border-t border-white/5">
                        <p className="text-[10px] text-white/40 font-sans text-center mb-3">
                          *Confirming represents a request. Tables are held for up to 15 minutes past target slot hour.
                        </p>
                        <button
                          type="submit"
                          className="w-full py-4 bg-[#C5A059] hover:bg-[#E0C184] text-black font-bold font-mono text-xs uppercase tracking-widest transition-colors shadow-lg shadow-[#C5A059]/10"
                        >
                          Confirm Table Seating Request
                        </button>
                      </div>
                    </>
                  )}

                </form>
              )}

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
