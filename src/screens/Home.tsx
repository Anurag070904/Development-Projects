import { Search, MapPin, Bell, Star, Heart, X, SlidersHorizontal, Home as HomeIcon, Stars, Check, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useState, useMemo } from 'react';
import { MOCK_PROPERTIES, MOCK_USER_SEEKER } from '../constants';
import { cn } from '../lib/utils';
import { useApp } from '../core/AppContext';

export function PropertyCard({ property }: any) {
  const navigate = useNavigate();
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      onClick={() => navigate(`/property/${property.id}`)}
      className="bg-surface-container rounded-2xl p-4 border border-white/5 cursor-pointer shadow-lg group h-full"
    >
      <div className="h-32 rounded-xl mb-3 relative overflow-hidden">
        <img src={property.thumbnail} alt={property.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold text-white shadow-lg">
          ★ {property.rating}
        </div>
      </div>
      <h3 className="font-bold text-base mb-1 line-clamp-1">{property.title}</h3>
      <div className="flex flex-col gap-1">
        <span className="text-[10px] text-white/40 font-bold uppercase tracking-wider">₹{property.price.toLocaleString()}/mo</span>
        <span className="text-[10px] text-primary font-bold uppercase tracking-widest">{property.category}</span>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const { saveSearch, searchQuery, setSearchQuery, filters, setFilters, favorites, savedSearches } = useApp();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [hasSaved, setHasSaved] = useState(false);
  const [aiRec, setAiRec] = useState<{ explanation: string; recommendedIds: string[] } | null>(null);
  const [isLoadingAI, setIsLoadingAI] = useState(false);

  const handleGetAIRecommendations = async () => {
    setIsLoadingAI(true);
    try {
      const res = await fetch('/api/ai/personalized-recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userContext: { favorites, savedSearches },
          properties: MOCK_PROPERTIES
        })
      });
      const data = await res.json();
      setAiRec(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoadingAI(false);
    }
  };

  const filteredProperties = useMemo(() => {
    return MOCK_PROPERTIES.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           p.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = filters.category === 'All' || p.category === filters.category;
      const matchesPrice = p.price <= filters.maxPrice;
      const matchesAmenities = p.amenities.length >= filters.minAmenities;
      
      return matchesSearch && matchesCategory && matchesPrice && matchesAmenities;
    });
  }, [searchQuery, filters]);

  const handleSaveSearch = () => {
    const name = searchQuery || `Search for ${filters.category}`;
    saveSearch({
      name: name || 'New Search',
      query: searchQuery,
      filters: { ...filters }
    });
    setHasSaved(true);
    setTimeout(() => setHasSaved(false), 2000);
  };

  const featured = filteredProperties.filter(p => p.featured);
  const recommended = filteredProperties.filter(p => !p.featured);

  return (
    <div className="space-y-8 animate-in fade-in duration-700 bg-surface min-h-screen">
      {/* TOP NAVIGATION BAR */}
      <header className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-surface sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg">
            <HomeIcon className="text-white" size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white/90">StayNest <span className="text-primary font-normal text-sm ml-1 uppercase tracking-widest">PRO</span></h1>
        </div>
        <div className="flex items-center gap-6">
          <div className="relative cursor-pointer hover:text-white transition-colors text-white/60">
            <div className="w-2 h-2 bg-red-500 rounded-full absolute -top-0.5 -right-0.5 border border-surface"></div>
            <Bell size={24} />
          </div>
          <div 
            onClick={() => navigate('/profile')}
            className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center overflow-hidden cursor-pointer hover:border-primary transition-colors"
          >
            <img src={MOCK_USER_SEEKER.avatar} alt="Avatar" className="w-full h-full object-cover" />
          </div>
        </div>
      </header>

      {/* Hero Search */}
      <section className="px-6">
        <div className="relative max-w-xl mx-auto">
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search premium PGs, Flats or Locations..." 
            className="w-full bg-surface-container border border-white/10 rounded-full py-3 px-12 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm transition-all shadow-xl text-white" 
          />
          <Search className="w-5 h-5 absolute left-4 top-3 text-white/40" />
          <div className="absolute right-4 top-2 flex items-center gap-3">
             { (searchQuery || filters.category !== 'All' || filters.maxPrice < 60000 || filters.minAmenities > 0) && (
                <button 
                  onClick={handleSaveSearch}
                  className={cn(
                    "p-1.5 rounded-lg transition-all",
                    hasSaved ? "bg-green-500 text-white" : "text-white/40 hover:text-primary hover:bg-white/5"
                  )}
                >
                  {hasSaved ? <Check size={16} /> : <Save size={16} />}
                </button>
             )}
            <button 
              onClick={() => setIsFilterOpen(true)}
              className="text-primary text-xs font-bold uppercase tracking-wider hover:text-secondary transition-colors"
            >
              FILTERS
            </button>
          </div>
        </div>
      </section>

      {/* Filter Drawer */}
      <AnimatePresence>
        {isFilterOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute bottom-0 left-0 right-0 max-h-[85vh] bg-surface-container-high rounded-t-[3rem] border-t border-white/10 p-8 shadow-2xl overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold tracking-tight">Advanced Filters</h2>
                <button onClick={() => setIsFilterOpen(false)} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:text-white transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-10">
                {/* Category Selection */}
                <div className="space-y-4">
                  <p className="text-[10px] text-white/30 font-bold uppercase tracking-[0.2em] px-1">Property Category</p>
                  <div className="flex flex-wrap gap-3">
                    {['All', 'PG', 'Flat', 'Apartment'].map(cat => (
                      <button
                        key={cat}
                        onClick={() => setFilters(prev => ({ ...prev, category: cat }))}
                        className={cn(
                          "px-6 py-2.5 rounded-2xl text-xs font-bold tracking-widest uppercase border transition-all",
                          filters.category === cat 
                            ? "bg-primary border-primary text-white shadow-lg shadow-primary/20" 
                            : "bg-surface border-white/5 text-white/40 hover:border-white/20"
                        )}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="space-y-4">
                  <div className="flex justify-between items-end px-1">
                    <p className="text-[10px] text-white/30 font-bold uppercase tracking-[0.2em]">Price Range</p>
                    <span className="text-primary font-bold text-lg">Up to ₹{filters.maxPrice.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" 
                    min="5000" 
                    max="60000" 
                    step="1000"
                    value={filters.maxPrice}
                    onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: parseInt(e.target.value) }))}
                    className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-[10px] font-bold text-white/20 uppercase tracking-widest px-1">
                    <span>₹5,000</span>
                    <span>₹60,000+</span>
                  </div>
                </div>

                {/* Amenities count */}
                <div className="space-y-4">
                  <p className="text-[10px] text-white/30 font-bold uppercase tracking-[0.2em] px-1">Minimum Amenities</p>
                  <div className="flex gap-4">
                    {[0, 1, 2, 3, 4].map(num => (
                      <button
                        key={num}
                        onClick={() => setFilters(prev => ({ ...prev, minAmenities: num }))}
                        className={cn(
                          "w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-bold border transition-all",
                          filters.minAmenities === num 
                            ? "bg-primary/20 border-primary text-primary shadow-inner" 
                            : "bg-surface border-white/5 text-white/40 hover:border-white/20"
                        )}
                      >
                        {num === 0 ? 'Any' : `${num}+`}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-6 grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => {
                      setFilters({ category: 'All', maxPrice: 60000, minAmenities: 0 });
                      setSearchQuery('');
                    }}
                    className="py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold uppercase tracking-widest text-xs hover:bg-white/10 transition-all"
                  >
                    Reset All
                  </button>
                  <button 
                    onClick={() => setIsFilterOpen(false)}
                    className="py-4 rounded-2xl bg-primary shadow-xl shadow-primary/20 text-white font-bold uppercase tracking-widest text-xs hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                  >
                    Apply Filters <Check size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Categories Horizontal */}
      <section className="px-6 flex items-center gap-3 shrink-0 overflow-x-auto no-scrollbar py-2">
        {['All Properties', 'PGs', 'Flats', 'Apartments'].map((catLabel) => {
          const mapping: Record<string, string> = {
            'All Properties': 'All',
            'PGs': 'PG',
            'Flats': 'Flat',
            'Apartments': 'Apartment'
          };
          const val = mapping[catLabel];
          const isActive = filters.category === val;
          
          return (
            <button 
              key={catLabel}
              onClick={() => setFilters(prev => ({ ...prev, category: val }))}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap border cursor-pointer",
                isActive 
                  ? "bg-primary text-white shadow-lg border-primary" 
                  : "bg-surface-container text-white/60 border-white/5 hover:border-white/20"
              )}
            >
              {catLabel}
            </button>
          );
        })}
      </section>

      {/* Featured Section */}
      <section className="px-6 space-y-6">
        <div className="flex justify-between items-end">
          <h2 className="text-2xl font-bold tracking-tight">Handpicked Selection</h2>
          <span className="text-primary text-[10px] font-bold tracking-widest uppercase cursor-pointer hover:underline">See All</span>
        </div>
        
        <div className="grid gap-6">
          {featured.map(item => (
            <motion.div 
              key={item.id}
              whileHover={{ y: -5 }}
              onClick={() => navigate(`/property/${item.id}`)}
              className="relative h-72 rounded-3xl bg-surface-container overflow-hidden group cursor-pointer border border-white/5 shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10"></div>
              <img src={item.thumbnail} alt={item.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute top-4 left-4 z-20 bg-primary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-lg">Featured Selection</div>
              <div className="absolute bottom-6 left-6 z-20">
                <h2 className="text-2xl font-bold mb-1">{item.title}</h2>
                <p className="text-white/60 text-sm flex items-center gap-2">
                  <MapPin size={14} className="text-primary" />
                  {item.location}
                </p>
              </div>
              <div className="absolute bottom-6 right-6 z-20 text-right">
                <span className="text-3xl font-bold text-primary">₹{item.price.toLocaleString()}</span>
                <span className="text-white/40 text-[10px] font-bold uppercase block tracking-wider">per month</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* AI Assistant Section */}
      <section className="px-6">
        <motion.div 
          layout
          className="bg-gradient-to-br from-[#2D1E5E] to-[#1E1E1E] rounded-3xl p-6 border border-purple-500/30 shadow-2xl space-y-4"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center">
                <Stars className={cn("w-6 h-6 text-purple-400", isLoadingAI && "animate-pulse")} />
              </div>
              <div>
                <p className="text-[10px] text-purple-300 font-bold uppercase tracking-widest leading-none">AI Assistant</p>
                <p className="text-sm font-semibold text-white">Smart Recommendations</p>
              </div>
            </div>
            {!aiRec && !isLoadingAI && (
              <button 
                onClick={handleGetAIRecommendations}
                className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-lg shadow-purple-500/20"
              >
                Get Personalized Picks
              </button>
            )}
          </div>

          {isLoadingAI ? (
            <div className="py-8 flex flex-col items-center justify-center gap-4">
              <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
              <p className="text-xs text-purple-300/60 font-bold uppercase tracking-widest">Analyzing your preferences...</p>
            </div>
          ) : aiRec ? (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="bg-black/20 p-4 rounded-2xl border border-white/5">
                <p className="text-xs text-white/80 leading-relaxed italic">"{aiRec.explanation}"</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {MOCK_PROPERTIES.filter(p => aiRec.recommendedIds.includes(p.id)).map(p => (
                  <div 
                    key={p.id}
                    onClick={() => navigate(`/property/${p.id}`)}
                    className="bg-white/5 border border-white/10 p-3 rounded-2xl cursor-pointer hover:bg-white/10 transition-all group"
                  >
                    <div className="h-20 rounded-xl mb-2 overflow-hidden">
                      <img src={p.thumbnail} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <p className="text-[10px] font-bold text-white truncate">{p.title}</p>
                    <p className="text-[10px] text-primary font-bold">₹{p.price.toLocaleString()}</p>
                  </div>
                ))}
              </div>
              <button 
                onClick={handleGetAIRecommendations}
                className="w-full py-2 text-[10px] text-purple-400 font-bold uppercase tracking-[0.2em] hover:text-purple-300 transition-colors"
              >
                Refresh Recommendations
              </button>
            </motion.div>
          ) : (
            <p className="text-xs text-white/40 leading-relaxed">
              Unlock personalized stays based on your favorites and search history with our premium AI model.
            </p>
          )}
        </motion.div>
      </section>

      {/* Grid Properties */}
      <section className="px-6 pb-12 space-y-4">
        <h3 className="text-xl font-bold tracking-tight">
          {recommended.length > 0 ? "Recent Discovery" : "No results matching your filters"}
        </h3>
        {recommended.length > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {recommended.map(item => (
              <PropertyCard key={item.id} property={item} />
            ))}
          </div>
        ) : (
          <div className="bg-surface-container rounded-3xl p-12 text-center border border-white/5">
            <Search size={48} className="mx-auto text-white/10 mb-4" />
            <p className="text-white/40 font-medium">Try adjusting your filters or search terms</p>
            <button 
              onClick={() => {
                setFilters({ category: 'All', maxPrice: 60000, minAmenities: 0 });
                setSearchQuery('');
              }}
              className="mt-6 text-primary font-bold text-xs uppercase tracking-widest hover:underline"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

