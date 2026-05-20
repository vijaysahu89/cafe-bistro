import { useState, useMemo, FormEvent } from 'react';
import { Star, MessageSquarePlus, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RATING_STATS, REVIEWS_DATA } from '../data/testimonials';
import { Testimonial } from '../types';

export default function TestimonialsSection() {
  const [reviews, setReviews] = useState<Testimonial[]>(REVIEWS_DATA);
  const [showForm, setShowForm] = useState(false);
  
  // Custom Review Form State
  const [userRating, setUserRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [userText, setUserText] = useState('');
  const [userName, setUserName] = useState('');
  const [userSubtitle, setUserSubtitle] = useState('Local Dine-in Guest');
  const [formSuccess, setFormSuccess] = useState(false);

  const averageScore = useMemo(() => {
    const sum = reviews.reduce((acc, curr) => acc + curr.rating, 0);
    return Number((sum / reviews.length).toFixed(1));
  }, [reviews]);

  const ratingFrequency = useMemo(() => {
    const counts = [0, 0, 0, 0, 0];
    reviews.forEach((r) => {
      if (r.rating >= 1 && r.rating <= 5) {
        counts[r.rating - 1]++;
      }
    });
    return counts.reverse(); // Give array index order: 5-stars, 4-stars, etc.
  }, [reviews]);

  const handlePublishReview = (e: FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !userText.trim()) return;

    const newReview: Testimonial = {
      id: `custom-r-${Date.now()}`,
      rating: userRating,
      text: userText,
      author: userName,
      authorSubtitle: userSubtitle || 'Verified Diner',
      date: 'Just now'
    };

    setReviews([newReview, ...reviews]);
    setFormSuccess(true);
    
    // Clear inputs
    setUserText('');
    setUserName('');
    setUserSubtitle('Local Dine-in Guest');
    setUserRating(5);

    setTimeout(() => {
      setFormSuccess(false);
      setShowForm(false);
    }, 2800);
  };

  return (
    <section id="testimonials" className="py-24 bg-[#0D0D0D] border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-left mb-16 max-w-xl">
          <span className="text-[11px] font-mono font-medium tracking-[0.3em] text-[#C5A059] uppercase block mb-2">Guest Sentiment</span>
          <h2 className="text-3xl font-serif font-light tracking-tight text-white sm:text-4xl">
            Verified Ratings Only
          </h2>
          <div className="w-12 h-0.5 bg-[#C5A059] mt-4" />
          <p className="mt-4 text-xs sm:text-sm text-white/40 font-sans leading-relaxed">
            Unbiased feedback parsed straight from Google Reviews, showing strict rating-verified dine-in responses.
          </p>
        </div>

        {/* Aggregate Stats Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch max-w-6xl mx-auto mb-14">
          
          {/* Main Average Card */}
          <div className="lg:col-span-4 bg-[#111] border border-white/10 p-8 flex flex-col justify-between rounded-none text-center lg:text-left">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">Verified Grade</p>
              <div className="flex items-baseline justify-center lg:justify-start space-x-2 mt-4">
                <span className="text-6xl font-serif font-light text-white">{averageScore}</span>
                <span className="text-xl font-mono text-white/30">/ 5.0</span>
              </div>
              <div className="flex text-[#C5A059] gap-1 my-3 justify-center lg:justify-start">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 ${i < Math.floor(averageScore) ? 'fill-[#C5A059] text-[#C5A059]' : 'text-white/20'}`} 
                  />
                ))}
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-white/5">
              <p className="text-xs text-white/50 leading-relaxed font-sans">
                Calculated across <span className="font-bold text-[#C5A059]">{reviews.length + 1889}</span> authentic verified global visits to Vadodara.
              </p>
            </div>
          </div>

          {/* Distribution Graph Card */}
          <div className="lg:col-span-4 bg-[#111] border border-white/10 p-8 flex flex-col justify-center rounded-none">
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-4 text-left">Distribution Trend</h4>
            <div className="space-y-3.5">
              {[5, 4, 3, 2, 1].map((stars, idx) => {
                const totalItemReviews = reviews.filter((r) => r.rating === stars).length;
                const baselineReview = RATING_STATS.distribution.find((d) => d.stars === stars)?.count || 0;
                const finalReviewCount = totalItemReviews + baselineReview;
                const percentage = Math.round((finalReviewCount / (reviews.length + 1889)) * 100);

                return (
                  <div key={stars} className="flex items-center text-xs space-x-3 text-white/60 font-mono">
                    <span className="w-3 text-right">{stars}★</span>
                    <div className="flex-1 bg-white/5 h-2 rounded-none overflow-hidden border border-white/5">
                      <div 
                        className="bg-[#C5A059] h-full transition-all duration-500" 
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="w-10 text-right text-white/40">{percentage}%</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Core Categories Score scorecard */}
          <div className="lg:col-span-4 bg-[#111] border border-white/10 p-8 flex flex-col justify-between rounded-none">
            <div>
              <h4 className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-4 text-left">Internal Excellence Scores</h4>
              <div className="space-y-4">
                {RATING_STATS.categories.map((c) => (
                  <div key={c.name} className="flex items-center justify-between text-xs font-mono">
                    <span className="text-white/60">{c.name}</span>
                    <div className="flex items-center space-x-1.5 font-bold">
                      <Star className="w-3 h-3 text-[#C5A059] fill-[#C5A059]" />
                      <span className="text-white">{c.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="mt-6 w-full py-3 border border-[#C5A059] text-[#C5A059] hover:bg-[#C5A059] hover:text-black font-mono text-[10px] uppercase font-bold tracking-widest transition-all inline-flex items-center justify-center space-x-2"
              id="btn-testimonials-form-reveal"
            >
              <MessageSquarePlus className="w-3.5 h-3.5" />
              <span>Leave a Rating Review</span>
            </button>
          </div>

        </div>

        {/* Dynamic Add Review Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-[#111] border border-white/10 p-6 sm:p-8 max-w-3xl mx-auto mb-14 overflow-hidden rounded-none"
            >
              {formSuccess ? (
                <div className="text-center py-8 space-y-3">
                  <CheckCircle className="w-12 h-12 text-[#C5A059] mx-auto animate-bounce" />
                  <h4 className="font-serif text-lg text-white">Sentiment Registered!</h4>
                  <p className="text-xs text-white/40 font-mono">Thank you for rating Cafe Bistro. Your review has been updated live.</p>
                </div>
              ) : (
                <form onSubmit={handlePublishReview} className="space-y-4">
                  <div className="text-center sm:text-left">
                    <h3 className="font-serif text-base text-white tracking-wide">Share Your Bistro Culinary Rating</h3>
                    <p className="text-xs text-white/40 mt-0.5">Your honest, star-verified rating keeps us improving.</p>
                  </div>
                  
                  {/* Interactive Stars Selector */}
                  <div className="flex items-center space-x-1 justify-center sm:justify-start py-2">
                    {[1, 2, 3, 4, 5].map((starValue) => (
                      <button
                        key={starValue}
                        type="button"
                        onClick={() => setUserRating(starValue)}
                        onMouseEnter={() => setHoverRating(starValue)}
                        onMouseLeave={() => setHoverRating(null)}
                        className="p-1 focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                        aria-label={`Rate ${starValue} star`}
                      >
                        <Star 
                          className={`w-7 h-7 transition-all ${
                            starValue <= (hoverRating ?? userRating)
                              ? 'fill-[#C5A059] text-[#C5A059]' 
                              : 'text-white/20'
                          }`} 
                        />
                      </button>
                    ))}
                    <span className="text-xs font-mono text-[#C5A059] ml-2 uppercase font-semibold">
                      {userRating === 5 ? 'Perfect - 5/5' : `${userRating} Stars`}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-widest text-white/40">Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Priyesh Varma"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        className="bg-[#161616] border border-white/10 text-xs font-sans text-white placeholder-white/20 p-3 h-11 rounded-none focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-widest text-white/40">Affiliation / Tagline</label>
                      <input
                        type="text"
                        placeholder="e.g. Local Guide, Vadodara Citizen"
                        value={userSubtitle}
                        onChange={(e) => setUserSubtitle(e.target.value)}
                        className="bg-[#161616] border border-white/10 text-xs font-sans text-white placeholder-white/20 p-3 h-11 rounded-none focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-widest text-white/40">Your Experience</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Comment on our food, Saffron & Pistachio Latte, or general service comfort..."
                      value={userText}
                      onChange={(e) => setUserText(e.target.value)}
                      className="bg-[#161616] border border-white/10 text-xs font-sans text-white placeholder-white/20 p-3 rounded-none focus:outline-none focus:border-[#C5A059] resize-none"
                    />
                  </div>

                  <div className="pt-2 flex justify-end gap-3.5">
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="px-4 py-2.5 bg-transparent border border-white/10 text-white/50 hover:text-white font-mono text-[10px] uppercase tracking-widest"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-[#C5A059] text-black font-mono text-[10px] uppercase font-bold tracking-widest hover:bg-[#E0C184]"
                    >
                      Publish Rating
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Testimonial Feed Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {reviews.map((r) => (
            <div 
              key={r.id} 
              className="bg-[#0D0D0D] border border-white/5 p-6 hover:border-white/15 transition-all flex flex-col justify-between rounded-none"
              id={`review-feed-card-${r.id}`}
            >
              <div>
                {/* Rating only requirement - rating is primary indicator */}
                <div className="flex text-[#C5A059] gap-0.5 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-3.5 h-3.5 ${i < r.rating ? 'fill-[#C5A059] text-[#C5A059]' : 'text-white/10'}`} 
                    />
                  ))}
                </div>
                <p className="text-xs text-white/60 leading-relaxed italic font-serif">
                  "{r.text}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-white/40">
                <div>
                  <p className="font-semibold text-white/80">{r.author}</p>
                  <p className="text-[9px] text-white/30">{r.authorSubtitle}</p>
                </div>
                <span>{r.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
