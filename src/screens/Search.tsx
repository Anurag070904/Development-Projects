import { Search as SearchIcon, Filter, X, ArrowRight, MapPin, Star, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_PROPERTIES, CATEGORIES } from '../constants';
import { cn } from '../lib/utils';

export default function Search() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const navigate = useNavigate();

  const filteredProperties = useMemo(() => {
    return MOCK_PROPERTIES.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(query.toLowerCase()) || 
                           p.location.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [query, selectedCategory]);

  const handleBack = () => {
    if (window.history.length > 2) {
      navigate(-1);
    } else {
      navigate('/home');
    }
  };

  return (
    <div className="min-h-screen bg-surface pb-40 animate-in fade-in duration-500">
      {/* Search Header */}
      <div className="sticky top-0 z-40 bg-surface/80 backdrop-blur-3xl border-b border-white/5 p-6 space-y-6 shadow-2xl">
        <div className="flex items-center gap-4">
          <button 
            onClick={handleBack}
            className="p-2 rounded-xl bg-white/5 text-white/60 hover:text-white transition-colors cursor-pointer active:scale-95"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="relative group flex-1">
            <SearchIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-primary transition-colors" size={20} />
            <input 
              type="text"
              placeholder="Search by location or name..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-[2rem] py-5 pl-14 pr-14 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-all font-medium"
            />
            {query && (
              <button 
                onClick={() => setQuery('')}
                className="absolute right-5 top-1/2 -translate-y-1/2 p-1 rounded-full bg-white/10 text-white/40 hover:text-white transition-colors"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
          {['All', ...CATEGORIES].map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all border",
                selectedCategory === cat 
                  ? "bg-primary border-primary text-white shadow-lg shadow-primary/20" 
                  : "bg-white/5 border-white/5 text-white/40 hover:bg-white/10"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <main className="px-6 py-8 space-y-6">
        <div className="flex justify-between items-end">
          <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">
            {filteredProperties.length} Properties found
          </p>
          <button className="flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-widest hover:underline">
            <Filter size={14} /> Sort & Filter
          </button>
        </div>

        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredProperties.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={() => navigate(`/property/${item.id}`)}
                className="bg-surface-container rounded-3xl p-4 flex gap-4 items-center border border-white/5 hover:border-white/10 transition-all group cursor-pointer"
              >
                <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                  <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-white group-hover:text-primary transition-colors truncate pr-2">{item.title}</h4>
                    </div>
                    <div className="flex items-center gap-1 text-white/30 truncate mt-0.5">
                      <MapPin size={10} />
                      <p className="text-[10px] font-bold uppercase tracking-widest">{item.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-3">
                       <span className="text-primary font-bold text-sm">₹{item.price.toLocaleString()}</span>
                       <div className="flex items-center gap-1 bg-white/5 px-2 py-0.5 rounded-lg border border-white/5">
                          <Star size={10} className="fill-yellow-400 text-yellow-400" />
                          <span className="text-[10px] font-bold text-white/60">{item.rating}</span>
                       </div>
                    </div>
                    <div className="p-2 rounded-xl bg-white/5 text-white/20 group-hover:bg-primary group-hover:text-white transition-all">
                      <ArrowRight size={14} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {filteredProperties.length === 0 && (
            <div className="text-center py-20 bg-white/5 rounded-[2.5rem] border border-white/5 border-dashed">
              <SearchIcon size={48} className="text-white/5 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white/40 tracking-tight">No properties found</h3>
              <p className="text-xs text-white/20 mt-2">Try adjusting your filters or search query</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
