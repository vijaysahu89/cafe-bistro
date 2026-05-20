import { useState, useMemo } from 'react';
import { Search, Info, Plus, Sparkles, Filter, Leaf, X, Flame, Minus, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_ITEMS } from '../data/menu';
import { MenuItem } from '../types';

export default function MenuSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [vegOnly, setVegOnly] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  // Custom Platter Builder Local State
  const [platter, setPlatter] = useState<{ item: MenuItem; quantity: number }[]>([]);
  const [isPlatterOpen, setIsPlatterOpen] = useState(false);

  const categories = [
    { id: 'all', label: 'All Delicacies' },
    { id: 'coffee', label: 'Specialty Coffee' },
    { id: 'beverages', label: 'Refreshers' },
    { id: 'breakfast', label: 'All-Day Breakfast' },
    { id: 'mains', label: 'Artisan Pizza & Mains' },
    { id: 'desserts', label: 'Sweet Delights' }
  ];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesSearch = 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesVeg = !vegOnly || item.isVeg;
      
      return matchesSearch && matchesCategory && matchesVeg;
    });
  }, [searchQuery, activeCategory, vegOnly]);

  const addToPlatter = (item: MenuItem) => {
    setPlatter((prev) => {
      const existing = prev.find((i) => i.item.id === item.id);
      if (existing) {
        return prev.map((i) => i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { item, quantity: 1 }];
    });
    // Open the drawer on first addition
    if (platter.length === 0) {
      setIsPlatterOpen(true);
    }
  };

  const removeFromPlatter = (itemId: string) => {
    setPlatter((prev) => {
      const existing = prev.find((i) => i.item.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map((i) => i.item.id === itemId ? { ...i, quantity: i.quantity - 1 } : i);
      }
      return prev.filter((i) => i.item.id !== itemId);
    });
  };

  const clearPlatter = () => setPlatter([]);

  const platterTotal = useMemo(() => {
    return platter.reduce((sum, current) => sum + current.item.price * current.quantity, 0);
  }, [platter]);

  return (
    <section id="menu" className="py-24 bg-[#0A0A0A] border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-left max-w-xl mb-12">
          <span className="text-[11px] font-mono font-medium tracking-[0.3em] text-[#C5A059] uppercase block mb-2">Menus & Pairings</span>
          <h2 className="text-3xl font-serif font-light tracking-tight text-white sm:text-4xl">
            Explore <span className="italic text-[#C5A059]">Handcrafted</span> Plates
          </h2>
          <div className="w-12 h-0.5 bg-[#C5A059] mt-4" />
          <p className="mt-4 text-xs sm:text-sm text-white/40 font-sans leading-relaxed">
            Freshly pulled single-estate espresso, signature sourdough fermentations, and premium eggless desserts prepared with meticulous hygiene standards.
          </p>
        </div>

        {/* Dynamic Filters Bar */}
        <div className="bg-[#0D0D0D] rounded-none border border-white/10 p-5 mb-10 space-y-4 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Search inputs */}
            <div className="md:col-span-5 relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C5A059]">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Search sourdough, saffron latte, cardamom..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#161616] border border-white/10 rounded-none py-3 pl-10 pr-4 text-xs font-mono text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-[#C5A059] focus:border-[#C5A059] transition-colors"
                id="menu-search-input"
              />
            </div>

            {/* Veg toggle action */}
            <div className="md:col-span-4 flex items-center justify-start md:justify-center">
              <button
                onClick={() => setVegOnly(!vegOnly)}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-none border text-[11px] font-mono uppercase tracking-widest transition-all ${
                  vegOnly 
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                    : 'bg-[#161616] border-white/10 text-white/70 hover:bg-white/5'
                }`}
                id="menu-veg-toggle"
              >
                <Leaf className={`w-3.5 h-3.5 ${vegOnly ? 'text-emerald-400 fill-emerald-400/20' : 'text-emerald-500'}`} />
                <span>Vegetarian Only</span>
                {vegOnly && <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />}
              </button>
            </div>

            {/* Quick Summary count */}
            <div className="md:col-span-3 text-left md:text-right text-[10px] font-mono tracking-wider uppercase text-white/40">
              Showing <span className="font-bold text-[#C5A059]">{filteredItems.length}</span> specialties
            </div>

          </div>

          {/* Categories Horizontal Scroll lists */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none border-t border-white/5 pt-4">
            <span className="text-[10px] font-mono font-bold tracking-widest text-[#C5A059] uppercase mr-2 flex items-center shrink-0">
              <Filter className="w-3.5 h-3.5 mr-1" /> Filters:
            </span>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-none text-[10px] uppercase tracking-widest font-mono transition-all focus:outline-none ${
                  activeCategory === cat.id
                    ? 'bg-[#C5A059] text-black font-semibold shadow-lg shadow-[#C5A059]/10'
                    : 'bg-[#161616] text-white/50 border border-white/5 hover:text-white hover:bg-white/5'
                }`}
                id={`cat-filter-btn-${cat.id}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-[#0D0D0D] rounded-none border border-white/10 max-w-md mx-auto">
            <p className="font-serif italic text-white/50 text-base">No items match your curation criteria</p>
            <p className="text-xs text-white/30 mt-1 font-mono">Try adjusting labels or veg selections</p>
            <button
              onClick={() => { setSearchQuery(''); setActiveCategory('all'); setVegOnly(false); }}
              className="mt-4 text-xs font-semibold text-[#C5A059] underline hover:text-white font-mono uppercase tracking-widest"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                className="bg-[#0D0D0D] border border-white/5 hover:border-white/15 rounded-none overflow-hidden flex flex-col group transition-all duration-300 shadow-xl"
                id={`menu-card-${item.id}`}
              >
                {/* Image Section */}
                <div className="relative h-44 overflow-hidden bg-white/5">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  {/* Overlay Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                    {item.isVeg && (
                      <span className="inline-flex items-center space-x-1 bg-[#0A0A0A]/90 backdrop-blur-md border border-emerald-500/40 px-2.5 py-1 rounded-none text-[9px] font-mono font-bold tracking-widest text-[#4ade80]">
                        <span className="w-1.5 h-1.5 bg-[#4ade80] rounded-full shrink-0 animate-pulse" />
                        <span>VEG</span>
                      </span>
                    )}
                    {item.isChefSpecial && (
                      <span className="inline-flex items-center space-x-1 bg-[#0A0A0A]/90 backdrop-blur-md border border-[#C5A059] px-2.5 py-1 rounded-none text-[9px] font-mono font-bold tracking-widest text-[#C5A059]">
                        <Sparkles className="w-2.5 h-2.5 text-[#C5A059] fill-current" />
                        <span>SIGNATURE</span>
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-2.5 right-2.5">
                    <span className="bg-[#C5A059] text-black px-2.5 py-1 rounded-none text-xs font-mono font-bold tracking-wider">
                      ₹{item.price}
                    </span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-1">
                      <h3 className="font-serif font-light text-[15px] text-white tracking-wide group-hover:text-[#C5A059] transition-colors leading-tight">
                        {item.name}
                      </h3>
                      {item.spicyLevel && item.spicyLevel > 0 ? (
                        <div className="flex shrink-0 gap-0.5 mt-1">
                          {[...Array(item.spicyLevel)].map((_, i) => (
                            <Flame key={i} className="w-3 h-3 text-rose-500 fill-rose-500" />
                          ))}
                        </div>
                      ) : null}
                    </div>
                    <p className="mt-2 text-xs text-white/40 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
                    {/* Secondary interactive button */}
                    <button
                      onClick={() => setSelectedItem(item)}
                      className="inline-flex items-center space-x-1 text-[9px] font-mono font-bold uppercase text-[#C5A059] hover:text-white tracking-widest focus:outline-none"
                    >
                      <Info className="w-3.5 h-3.5" />
                      <span>Plated Info</span>
                    </button>

                    {/* Quick Platter trigger */}
                    <button
                      onClick={() => addToPlatter(item)}
                      className="p-1 px-3 bg-white/5 border border-white/10 text-[#C5A059] hover:bg-[#C5A059] hover:text-black rounded-none text-[9px] font-mono font-bold uppercase tracking-wider transition-all flex items-center space-x-1"
                      title="Add to personal platter"
                    >
                      <Plus className="w-2.5 h-2.5" />
                      <span>Estimate</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Gallery Section requested - embedded neatly inside the Sophisticated Dark style matrix */}
        <div id="gallery" className="mt-24 border-t border-white/5 pt-16 max-w-6xl mx-auto">
          <div className="text-left mb-10 max-w-md">
            <span className="text-[11px] font-mono font-medium tracking-[0.3em] text-[#C5A059] uppercase block mb-2">Ambiance Gallery</span>
            <h3 className="text-2xl font-serif font-light text-white">Cafe Bistro Aesthetic Layout</h3>
            <div className="w-12 h-0.5 bg-[#C5A059] mt-3" />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { id: 'g1', title: 'Hand-Pulled Lattes', url: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=400&q=80' },
              { id: 'g2', title: 'Artisanal Baked Goods', url: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=400&q=80' },
              { id: 'g3', title: 'Warm Velvet Lighting', url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=400&q=80' },
              { id: 'g4', title: 'Authentic Deck Oven', url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80' }
            ].map((img, i) => (
              <div key={img.id} className="relative group overflow-hidden rounded-none border border-white/10 p-1 bg-[#161616] h-44">
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-x-1 bottom-1 bg-black/90 p-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all border-t border-white/10">
                  <p className="text-[8px] font-mono text-[#C5A059] uppercase tracking-widest">Spotlight {i+1}</p>
                  <p className="text-xs font-serif text-white font-light">{img.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Floating Platter Estimator Widget */}
      <AnimatePresence>
        {platter.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 50 }}
            className="fixed bottom-6 right-6 z-30 max-w-sm w-96 max-h-[85vh] bg-[#0D0D0D] border border-white/10 shadow-2xl rounded-none p-4 overflow-hidden flex flex-col"
            id="platter-widget-container"
          >
            {/* Header / Collapse toggler */}
            <div className="flex items-center justify-between border-b pb-3 border-white/5">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 bg-[#C5A059] text-black rounded-none relative">
                  <ShoppingBag className="w-4 h-4" />
                  <span className="absolute -top-1.5 -right-1.5 bg-[#FFF] text-black text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center font-mono animate-bounce">
                    {platter.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                </div>
                <div>
                  <h4 className="font-serif text-xs text-white uppercase tracking-wider">Plate Builder</h4>
                  <p className="text-[9px] font-mono text-white/40 uppercase tracking-widest">Instant Bill Estimator</p>
                </div>
              </div>
              <button
                onClick={() => setIsPlatterOpen(!isPlatterOpen)}
                className="text-[10px] font-mono font-bold uppercase text-[#C5A059] hover:text-white"
              >
                {isPlatterOpen ? 'Collapse [-]' : 'Expand [+]'}
              </button>
            </div>

            {/* List details if expanded */}
            {isPlatterOpen && (
              <div className="flex-1 overflow-y-auto py-3 space-y-2 divide-y divide-white/5 max-h-56 pr-1">
                {platter.map((item) => (
                  <div key={item.item.id} className="flex items-center justify-between pt-2">
                    <div className="min-w-0 pr-2">
                      <p className="font-serif text-xs text-white truncate">{item.item.name}</p>
                      <p className="text-[10px] font-mono text-white/40">₹{item.item.price} each</p>
                    </div>
                    <div className="flex items-center space-x-1 shrink-0">
                      <button
                        onClick={() => removeFromPlatter(item.item.id)}
                        className="p-1 hover:bg-white/5 rounded-none border border-white/10"
                        title="Reduce"
                      >
                        <Minus className="w-3 h-3 text-white/50" />
                      </button>
                      <span className="font-mono text-xs w-4 text-center text-white font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => addToPlatter(item.item.id ? item.item : item.item)}
                        className="p-1 hover:bg-white/5 rounded-none border border-white/10"
                        title="Add"
                      >
                        <Plus className="w-3 h-3 text-white/50" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Total and Actions */}
            <div className="border-t pt-3 border-white/5 mt-2 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-white/40 uppercase tracking-widest">Est. Platters Total:</span>
                <span className="font-bold text-lg text-[#C5A059]">₹{platterTotal}</span>
              </div>
              <p className="text-[9px] text-white/40 font-sans italic leading-tight">
                *Taxes are illustrative. Reserve a table to experience them prepared live in Akota.
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1.5">
                <button
                  onClick={clearPlatter}
                  className="py-2.5 hover:bg-white/5 text-white/40 border border-white/10 rounded-none text-[9px] font-mono uppercase tracking-widest"
                >
                  Clear Platter
                </button>
                <a
                  href="#testimonials"
                  onClick={() => setIsPlatterOpen(false)}
                  className="py-2.5 bg-[#C5A059] text-black text-center rounded-none text-[9px] font-mono uppercase tracking-widest font-bold hover:bg-[#E0C184]"
                >
                  Confirm List
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dish Detailed Info Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg bg-[#0D0D0D] rounded-none overflow-hidden shadow-2xl z-10 border border-white/10"
            >
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-20 p-2 bg-black/80 shadow-md text-white/80 hover:text-white hover:scale-105 active:scale-95 transition-all border border-white/10"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Picture Header */}
              <div className="relative h-56 bg-[#161616]">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="text-[9px] uppercase font-mono tracking-widest text-[#C5A059] bg-black/95 px-2.5 py-1 rounded-none border border-white/10 shadow-sm font-bold">
                    {selectedItem.category.toUpperCase()}
                  </span>
                  <h3 className="font-serif font-light text-2xl text-white mt-2 leading-tight tracking-wide">
                    {selectedItem.name}
                  </h3>
                </div>
              </div>

              {/* Data Specifications */}
              <div className="p-6 space-y-4">
                <div>
                  <h4 className="text-[9px] font-mono uppercase tracking-widest text-white/40">Gourmet Description</h4>
                  <p className="text-sm font-sans text-white/70 mt-1 leading-relaxed">
                    {selectedItem.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Nutrients details */}
                  <div className="bg-[#161616] p-3 rounded-none border border-white/5">
                    <span className="text-[8px] font-mono text-white/40 uppercase tracking-widest block">Metabolic Estimate</span>
                    <span className="text-xs font-semibold text-white font-mono mt-1 block">
                      {selectedItem.calories ? `~${selectedItem.calories} Kcal` : 'Healthy Selection'}
                    </span>
                  </div>

                  <div className="bg-[#161616] p-3 rounded-none border border-white/5">
                    <span className="text-[8px] font-mono text-white/40 uppercase tracking-widest block">Preparation Grade</span>
                    <span className="text-xs font-semibold text-emerald-400 font-mono mt-1 block">
                      {selectedItem.isVeg ? '🌱 100% Pure Veg' : 'Crafted Veg'}
                    </span>
                  </div>
                </div>

                {/* Allergens tag */}
                {selectedItem.allergens && selectedItem.allergens.length > 0 ? (
                  <div>
                    <h4 className="text-[9px] font-mono uppercase tracking-widest text-white/40 mb-1.5">Disclosed Allergens</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedItem.allergens.map((alg) => (
                        <span key={alg} className="bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-mono px-2.5 py-0.5 rounded-none font-medium uppercase tracking-wider">
                          ⚠ {alg}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <h4 className="text-[9px] font-mono uppercase tracking-widest text-white/40 mb-0.5">Allergen Notice</h4>
                    <span className="text-xs text-emerald-400 font-sans font-medium">✨ Prepared inside a certified pure vegetarian environment.</span>
                  </div>
                )}

                {/* Confirm additions */}
                <div className="pt-5 border-t border-white/5 flex items-center justify-between">
                  <div>
                    <p className="text-[9px] font-mono text-white/40 uppercase tracking-widest leading-none">Aesthetic Value</p>
                    <p className="text-xl font-mono font-bold text-white mt-1">₹{selectedItem.price}</p>
                  </div>
                  <button
                    onClick={() => {
                      addToPlatter(selectedItem);
                      setSelectedItem(null);
                    }}
                    className="bg-[#C5A059] hover:bg-[#E0C184] text-black px-5 py-3 rounded-none font-bold text-xs tracking-widest uppercase font-mono shadow-md"
                  >
                    Add to Platter
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
