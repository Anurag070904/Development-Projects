import { Plus, Bookmark, Clock, MapPin, Search, ChevronRight, Camera, Trash2, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import React, { useRef } from 'react';
import { MOCK_PROPERTIES, MOCK_OWNER, MOCK_USER_SEEKER } from '../constants';
import { cn } from '../lib/utils';
import { useApp } from '../core/AppContext';

export default function Profile() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { role, savedSearches, deleteSavedSearch, user, setFilters, setSearchQuery, updateUser } = useApp();
  const listings = MOCK_PROPERTIES.filter(p => p.ownerId === MOCK_OWNER.id);
  
  const activeUser = user || (role === 'owner' ? MOCK_OWNER : MOCK_USER_SEEKER);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateUser({ avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-8 pb-40 animate-in fade-in slide-in-from-left-4 duration-500 bg-surface min-h-screen">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-surface/80 backdrop-blur-2xl border-b border-white/5 flex justify-between items-center px-6 py-4 shadow-xl">
        <h1 className="text-xl font-bold tracking-tight text-white/90 uppercase">
          {role === 'owner' ? 'Owner Dashboard' : 'My Profile'} 
          <span className="text-primary font-normal text-xs ml-1">v2.0</span>
        </h1>
        <div className="w-10 h-10 rounded-xl border-2 border-primary/20 overflow-hidden shadow-lg">
          <img src={activeUser.avatar} alt="Profile" className="w-full h-full object-cover" />
        </div>
      </header>

      {/* Profile Info Summary */}
      <section className="px-6">
        <div className="bg-surface-container rounded-3xl p-6 border border-white/5 flex items-center gap-6 shadow-2xl">
           <div className="relative group/avatar">
              <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-white/10 shadow-xl">
                 <img src={activeUser.avatar} alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="absolute inset-0 bg-black/60 opacity-0 group-hover/avatar:opacity-100 flex items-center justify-center transition-opacity rounded-2xl cursor-pointer"
              >
                <Camera size={24} className="text-white" />
              </button>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileUpload} 
                className="hidden" 
                accept="image/*"
              />
           </div>
           <div className="space-y-1">
              <h2 className="text-2xl font-bold text-white">{activeUser.name}</h2>
              <p className="text-xs text-white/40 font-medium">{activeUser.email}</p>
              <div className="flex gap-2 mt-2">
                <span className="px-3 py-0.5 bg-primary/10 border border-primary/20 rounded-full text-[8px] font-bold text-primary uppercase tracking-widest">{role}</span>
                <span className="px-3 py-0.5 bg-green-500/10 border border-green-500/20 rounded-full text-[8px] font-bold text-green-400 uppercase tracking-widest">Verified</span>
              </div>
           </div>
        </div>
      </section>

      {role === 'owner' ? (
        <section className="px-6 space-y-6">
          <div className="bg-surface-container rounded-3xl p-8 border border-white/5 border-dashed text-center">
             <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest mb-4">Quick Links</p>
             <div className="space-y-4">
                <button 
                  onClick={() => navigate('/dashboard')}
                  className="w-full py-4 bg-primary/10 border border-primary/20 rounded-2xl text-primary font-bold text-xs uppercase tracking-widest hover:bg-primary/20 transition-all"
                >
                  Go to Dashboard
                </button>
             </div>
          </div>
        </section>
      ) : (
        <div className="space-y-8">
           {/* Quick Access Section */}
           <section className="px-6 space-y-4">
             <div className="grid grid-cols-2 gap-4">
               <button 
                onClick={() => navigate('/saved')}
                className="bg-surface-container-high p-6 rounded-[2rem] border border-white/5 flex flex-col items-center justify-center gap-3 group hover:border-primary/20 transition-all shadow-xl"
               >
                 <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                   <Bookmark size={20} className="fill-current" />
                 </div>
                 <p className="font-bold text-white text-xs uppercase tracking-widest">Saved</p>
               </button>

               <button 
                onClick={() => navigate('/search')}
                className="bg-surface-container-high p-6 rounded-[2rem] border border-white/5 flex flex-col items-center justify-center gap-3 group hover:border-secondary/20 transition-all shadow-xl"
               >
                 <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                   <Search size={20} />
                 </div>
                 <p className="font-bold text-white text-xs uppercase tracking-widest">Search</p>
               </button>
             </div>
           </section>

           {/* Saved Searches Section */}
          <section className="px-6 space-y-6">
            <div className="flex justify-between items-center text-white">
              <h3 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <Bookmark size={20} className="text-primary" /> Saved Searches
              </h3>
              <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">{savedSearches.length} items</span>
            </div>
            
            {savedSearches.length > 0 ? (
              <div className="space-y-4">
                {savedSearches.map(search => (
                  <motion.div 
                    key={search.id}
                    whileHover={{ scale: 1.01 }}
                    className="bg-surface-container rounded-3xl p-6 border border-white/5 shadow-xl relative overflow-hidden group cursor-pointer"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[40px] group-hover:bg-primary/10 transition-all" />
                    
                    <div className="flex justify-between items-start mb-4">
                       <div className="space-y-1">
                          <h4 className="font-bold text-lg text-white group-hover:text-primary transition-colors">{search.name}</h4>
                          <div className="flex items-center gap-4">
                             <div className="flex items-center gap-1.5 text-white/40">
                                <Clock size={12} />
                                <span className="text-[10px] font-bold uppercase tracking-widest">
                                  {new Date(search.timestamp).toLocaleDateString()}
                                </span>
                             </div>
                             {search.query && (
                               <div className="flex items-center gap-1.5 text-white/40">
                                  <Search size={12} />
                                  <span className="text-[10px] font-bold uppercase tracking-widest">"{search.query}"</span>
                               </div>
                             )}
                          </div>
                       </div>
                       <button 
                         onClick={() => deleteSavedSearch(search.id)}
                         className="p-2.5 rounded-xl bg-white/5 hover:bg-red-500/20 hover:text-red-500 transition-all text-white/20"
                       >
                         <Trash2 size={16} />
                       </button>
                    </div>

                    <div className="flex flex-wrap gap-2 mt-4">
                       <span className="px-2.5 py-1 bg-white/5 rounded-lg text-[9px] font-bold text-white/40 uppercase tracking-widest border border-white/10">₹{search.filters.maxPrice.toLocaleString()} limit</span>
                       <span className="px-2.5 py-1 bg-primary/10 rounded-lg text-[9px] font-bold text-primary uppercase tracking-widest border border-primary/20">{search.filters.category}</span>
                       {search.filters.minAmenities > 0 && (
                         <span className="px-2.5 py-1 bg-white/5 rounded-lg text-[9px] font-bold text-white/40 uppercase tracking-widest border border-white/10">{search.filters.minAmenities}+ Amenities</span>
                       )}
                    </div>
                    
                    <div className="mt-6 flex justify-end">
                       <button 
                         onClick={() => {
                           setFilters(search.filters);
                           setSearchQuery(search.query);
                           navigate('/');
                         }}
                         className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-primary hover:text-secondary transition-colors"
                       >
                         Apply & View Results <ChevronRight size={14} />
                       </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="bg-surface-container rounded-3xl p-12 text-center border border-white/5 shadow-2xl">
                 <Bookmark size={48} strokeWidth={1} className="mx-auto text-white/10 mb-4" />
                 <p className="text-white/40 font-medium">No saved searches yet.</p>
                 <button 
                   onClick={() => navigate('/')}
                   className="mt-6 px-8 py-3 bg-primary/10 border border-primary/20 rounded-2xl text-primary font-bold text-xs uppercase tracking-widest hover:bg-primary/20 transition-all active:scale-95"
                 >
                   Explore Properties
                 </button>
              </div>
            )}
          </section>

          {/* Favorited Section (Optional but good) */}
          <section className="px-6 space-y-6 opacity-60">
             <div className="flex justify-between items-center text-white">
                <h3 className="text-xl font-bold tracking-tight flex items-center gap-2">
                  <TrendingUp size={20} className="text-secondary" /> Activity Feed
                </h3>
             </div>
             <div className="bg-surface-container-low rounded-3xl p-8 border border-white/5 border-dashed text-center">
                <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Feed is currently private</p>
             </div>
          </section>
        </div>
      )}
    </div>
  );
}
