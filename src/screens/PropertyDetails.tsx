import { ArrowLeft, MapPin, Star, Wifi, Wind, Speaker, Car, Share2, Heart, ShieldCheck, Zap, MessageSquare, X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useParams, useNavigate } from 'react-router-dom';
import React, { useState } from 'react';
import { MOCK_PROPERTIES, MOCK_OWNER } from '../constants';
import { cn } from '../lib/utils';
import { useApp } from '../core/AppContext';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';

const API_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

export default function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = useApp();
  const property = MOCK_PROPERTIES.find(p => p.id === id) || MOCK_PROPERTIES[0];
  const isFavorite = favorites.includes(property.id);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const images = property.images && property.images.length > 0 ? property.images : [property.thumbnail];

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const MapContent = () => {
    if (!hasValidKey) {
      return (
        <div className="absolute inset-0 flex items-center justify-center bg-surface-container-low p-6 text-center">
          <div className="space-y-4">
            <MapPin size={40} className="text-white/20 mx-auto" />
            <div className="space-y-2">
              <h4 className="text-sm font-bold text-white/60">Google Maps Setup Required</h4>
              <p className="text-[10px] text-white/30 leading-relaxed max-w-[220px] mx-auto">
                1. Add <strong>GOOGLE_MAPS_PLATFORM_KEY</strong> to your Secrets in Settings.<br/>
                2. Ensure <strong>Maps JavaScript API</strong> is enabled in your Google Cloud Console.
              </p>
            </div>
          </div>
        </div>
      );
    }

    return (
      <APIProvider apiKey={API_KEY} version="weekly">
        <Map
          defaultCenter={property.coordinates || { lat: 28.6139, lng: 77.2090 }}
          defaultZoom={15}
          mapId="DEAL_DETAILS_MAP"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          className="w-full h-full"
          disableDefaultUI={true}
          gestureHandling={'greedy'}
        >
          {property.coordinates && (
            <AdvancedMarker position={property.coordinates}>
              <Pin background="#2563eb" glyphColor="#fff" borderColor="#1e4ed8" />
            </AdvancedMarker>
          )}
        </Map>
      </APIProvider>
    );
  };

  const handleBack = () => {
    if (window.history.length > 2) {
      navigate(-1);
    } else {
      navigate('/home');
    }
  };

  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');

  const handleShare = async () => {
    const shareData = {
      title: property.title,
      text: `Check out this listing on StayNest: ${property.title} at ${property.location}`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert('Listing link copied to clipboard!');
      }
    } catch (err) {
      if ((err as Error).name !== 'AbortError') {
        console.error('Share failed:', err);
      }
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-500 pb-40 bg-surface min-h-screen">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 backdrop-blur-xl bg-surface/80 border-b border-white/5 px-6 py-4 flex justify-between items-center text-white">
        <button onClick={handleBack} className="p-2 -ml-2 text-white/80 hover:text-white transition-colors cursor-pointer active:scale-90">
          <ArrowLeft size={24} />
        </button>
        <div className="flex items-center gap-4">
          <button 
            onClick={handleShare}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors cursor-pointer text-white/80 border-none shadow-none"
          >
            <Share2 size={20} />
          </button>
          <button 
            className={cn(
              "p-2 rounded-full transition-all cursor-pointer shadow-lg border-none",
              isFavorite ? "bg-red-500 text-white" : "bg-white/5 text-white/80 hover:bg-white/10"
            )}
            onClick={() => toggleFavorite(property.id)}
          >
            <Heart size={20} className={cn(isFavorite && "fill-current")} />
          </button>
        </div>
      </header>

      {/* Hero Image Carousel */}
      <section className="h-[450px] relative group overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeImageIndex}
            src={images[activeImageIndex]}
            alt={`${property.title} - ${activeImageIndex + 1}`}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full h-full object-cover cursor-zoom-in"
            onClick={() => setIsLightboxOpen(true)}
          />
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-black/20 pointer-events-none" />

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button 
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/30 backdrop-blur-md text-white border border-white/10 opacity-0 group-hover:opacity-100 transition-all hover:bg-black/50"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/30 backdrop-blur-md text-white border border-white/10 opacity-0 group-hover:opacity-100 transition-all hover:bg-black/50"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}

        {/* Indicators & Fullscreen Toggle */}
        <div className="absolute bottom-12 left-6 right-6 z-20 flex justify-between items-end">
          <div className="space-y-2">
            <div className="bg-primary px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-xl inline-block">
              Premier Property
            </div>
            <h1 className="text-4xl font-bold text-white tracking-tight drop-shadow-lg">{property.title}</h1>
          </div>
          <button 
            onClick={() => setIsLightboxOpen(true)}
            className="p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all"
          >
            <Maximize2 size={20} />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {images.map((_, i) => (
            <div 
              key={i}
              onClick={(e) => {
                e.stopPropagation();
                setActiveImageIndex(i);
              }}
              className={cn(
                "h-1.5 rounded-full transition-all cursor-pointer",
                i === activeImageIndex ? "w-8 bg-primary" : "w-1.5 bg-white/30"
              )}
            />
          ))}
        </div>

        <div className="absolute bottom-6 right-6 backdrop-blur-xl bg-black/40 px-6 py-3 rounded-2xl border border-white/10 shadow-2xl z-20">
          <span className="text-primary font-bold text-2xl tracking-tight">₹{property.price.toLocaleString()}</span>
          <span className="text-white/40 text-[10px] font-bold uppercase block tracking-widest mt-0.5">Monthly Rent</span>
        </div>
      </section>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black backdrop-blur-2xl flex items-center justify-center p-4 md:p-10"
            onClick={() => setIsLightboxOpen(false)}
          >
            <button 
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-6 right-6 p-4 rounded-2xl bg-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-all"
            >
              <X size={24} />
            </button>

            <div className="w-full h-full flex items-center justify-center relative">
              <motion.img
                key={`lb-${activeImageIndex}`}
                src={images[activeImageIndex]}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="max-w-full max-h-full object-contain rounded-3xl"
              />

              <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-4">
                 <button 
                  onClick={prevImage}
                  className="p-5 rounded-full bg-white/5 text-white border border-white/10 hover:bg-white/10 transition-all"
                >
                  <ChevronLeft size={32} />
                </button>
              </div>

              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-4">
                <button 
                  onClick={nextImage}
                  className="p-5 rounded-full bg-white/5 text-white border border-white/10 hover:bg-white/10 transition-all"
                >
                  <ChevronRight size={32} />
                </button>
              </div>

              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/5 px-4 py-2 rounded-full border border-white/10">
                <span className="text-xs font-bold text-white/60 tracking-widest uppercase">
                  {activeImageIndex + 1} / {images.length}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content */}
      <main className="px-6 mt-8 relative z-10 space-y-10">
        <div className="flex justify-between items-center bg-surface-container p-6 rounded-3xl border border-white/5 shadow-xl">
          <div className="space-y-1">
             <div className="flex items-center gap-2 text-white/60">
              <MapPin size={16} className="text-primary" />
              <span className="text-sm font-medium">{property.location}</span>
            </div>
            <p className="text-xs text-white/40 font-bold uppercase tracking-widest">{property.category} • Fully Furnished</p>
          </div>
          <div className="bg-white/5 px-4 py-2 rounded-2xl flex items-center gap-2 border border-white/10 shadow-inner">
            <Star size={16} className="text-yellow-400 fill-current" />
            <span className="font-bold text-lg">{property.rating}</span>
          </div>
        </div>

        {/* Categories / Badges */}
        <section className="flex flex-wrap gap-2">
          <Badge label="Student Friendly" color="primary" />
          <Badge label="Instant Move-in" color="secondary" />
          <Badge label="No Brokerage" />
          <Badge label="Verified Owner" />
        </section>

        {/* Amenities Grid */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold tracking-tight">Amenities</h3>
          <div className="grid grid-cols-4 gap-4">
            <Amenity icon={<Wifi size={24} />} label="Wi-Fi" />
            <Amenity icon={<Wind size={24} />} label="AC" />
            <Amenity icon={<Speaker size={24} />} label="Sound" />
            <Amenity icon={<Car size={24} />} label="Parking" />
          </div>
        </section>

        {/* Description */}
        <section className="space-y-4 bg-surface-container p-6 rounded-3xl border border-white/5">
          <h3 className="text-xl font-bold tracking-tight">About Property</h3>
          <p className="text-white/60 leading-relaxed font-medium">
            Experience luxury living in the heart of the city. This premium accommodation offers fully furnished rooms with contemporary interior design, high-speed fiber internet, and 24/7 security. Perfect for students and professionals.
          </p>
        </section>

        {/* User Reviews */}
        <section className="space-y-6">
          <div className="flex justify-between items-center px-2">
            <div className="space-y-1">
              <h3 className="text-xl font-bold tracking-tight">User Reviews</h3>
              <div className="flex items-center gap-1.5">
                <Star size={12} className="text-yellow-400 fill-current" />
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{property.rating} • 12 Reviews</span>
              </div>
            </div>
            <button 
              onClick={() => setIsReviewModalOpen(true)}
              className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-white/60 hover:bg-white/10 transition-all active:scale-95"
            >
              Leave Review
            </button>
          </div>

          <div className="space-y-4">
            {[
              { id: 1, name: "Arjun Mehta", rating: 5, text: "Absolutely stunning property! The view from the balcony is even better in person. The host was very accommodating.", date: "2 days ago" },
              { id: 2, name: "Priya Singh", rating: 4, text: "Great location and very clean. The Wi-Fi is super fast. Only downside was the parking is a bit tight for SUVs.", date: "1 week ago" }
            ].map(review => (
              <div key={review.id} className="bg-surface-container/50 p-5 rounded-3xl border border-white/5 space-y-3">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                      {review.name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{review.name}</p>
                      <p className="text-[10px] text-white/30 font-medium">{review.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-black/20 px-2 py-1 rounded-lg">
                    <Star size={10} className="text-yellow-400 fill-current" />
                    <span className="text-[10px] font-bold text-white">{review.rating}</span>
                  </div>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">{review.text}</p>
              </div>
            ))}
            
            <button className="w-full py-4 text-[10px] font-bold text-white/20 uppercase tracking-[0.3em] hover:text-white/40 transition-colors">
              Read all 12 reviews
            </button>
          </div>
        </section>

        {/* Owner Card */}
        <section className="bg-gradient-to-r from-surface-container to-surface-container-high rounded-3xl p-6 border border-white/5 flex items-center justify-between shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl border-2 border-primary/20 overflow-hidden shadow-lg">
              <img src={MOCK_OWNER.avatar} alt={MOCK_OWNER.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <h4 className="font-bold text-xl">{MOCK_OWNER.name}</h4>
              <p className="text-[10px] text-primary font-bold tracking-[0.2em] uppercase mt-1">Premium Host</p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2 text-primary">
            <ShieldCheck size={24} fill="currentColor" className="opacity-20 absolute scale-150 -translate-x-4" />
            <span className="text-xs font-bold relative z-10">12+ Listings</span>
            <ShieldCheck size={24} className="relative z-10" />
          </div>
        </section>

        {/* Map Section */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold tracking-tight">Location</h3>
          <div className="h-64 rounded-3xl overflow-hidden border border-white/5 relative bg-surface-container-low shadow-2xl overflow-hidden">
             <MapContent />
             
             <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] bg-black/80 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/10 flex items-center justify-between shadow-2xl overflow-hidden z-10">
                <div>
                  <p className="text-[10px] text-white/40 uppercase font-bold tracking-wider">Exact Address</p>
                  <p className="text-xs font-bold text-white line-clamp-1">{property.location}</p>
                </div>
                <button className="bg-primary p-2.5 rounded-xl shadow-lg active:scale-95 transition-all text-white">
                  <MapPin size={18} fill="currentColor" />
                </button>
             </div>
          </div>
        </section>
      </main>

      {/* Review Modal */}
      <AnimatePresence>
        {isReviewModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-md flex items-center justify-center p-6"
            onClick={() => setIsReviewModalOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="w-full max-w-md bg-surface-container rounded-[2.5rem] border border-white/10 p-8 space-y-8 shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold">Write a Review</h3>
                <button 
                  onClick={() => setIsReviewModalOpen(false)}
                  className="p-2 rounded-full bg-white/5 text-white/40 hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-4">
                <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Rate your experience</p>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button 
                      key={star}
                      onClick={() => setReviewRating(star)}
                      className="transition-transform active:scale-90"
                    >
                      <Star 
                        size={32} 
                        className={cn(
                          "transition-colors",
                          star <= reviewRating ? "text-yellow-400 fill-current" : "text-white/10"
                        )} 
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Your thoughts</p>
                <textarea 
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Tell us what you liked about this place..."
                  className="w-full h-32 bg-white/5 border border-white/10 rounded-2xl p-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all resize-none"
                />
              </div>

              <button 
                onClick={() => {
                  alert('Thank you for your review!');
                  setIsReviewModalOpen(false);
                  setReviewText('');
                }}
                className="w-full py-4 bg-primary text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-primary/20 active:scale-95 transition-all"
              >
                Submit Review
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Persistent Bottom Actions */}
      <footer className="fixed bottom-0 w-full p-6 bg-surface/90 backdrop-blur-2xl border-t border-white/10 z-50 flex gap-4">
        <button 
          onClick={() => navigate(`/chat?room=${property.id}`)}
          className="flex-1 bg-surface-container px-6 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-all border border-white/10 shadow-lg"
        >
          <MessageSquare size={18} /> Chat
        </button>
        <button className="flex-[1.5] bg-gradient-to-r from-primary to-secondary px-6 py-4 rounded-2xl font-bold text-white shadow-[0_10px_30px_rgba(37,99,235,0.4)] hover:shadow-primary/60 transition-all flex items-center justify-center gap-2 active:scale-95">
          <Zap size={18} fill="currentColor" /> Book Now
        </button>
      </footer>
    </div>
  );
}

function Amenity({ icon, label }: any) {
  return (
    <div className="bg-surface-container p-4 rounded-3xl flex flex-col items-center justify-center gap-2 border border-white/5 shadow-lg hover:border-primary/30 transition-colors group">
      <div className="text-primary group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <span className="text-[9px] font-bold text-white/40 uppercase tracking-[0.15em]">{label}</span>
    </div>
  );
}

function Badge({ label, color }: any) {
  return (
    <span className={cn(
      "px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase border transition-all shadow-md",
      color === 'primary' ? "border-primary/40 text-primary bg-primary/5 hover:border-primary hover:bg-primary/10" :
      color === 'secondary' ? "border-secondary/40 text-secondary bg-secondary/5 hover:border-secondary hover:bg-secondary/10" :
      "border-white/10 text-white/30 bg-white/5 hover:border-white/30 hover:text-white/60"
    )}>
      {label}
    </span>
  );
}
