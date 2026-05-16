import { Heart, Home, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { MOCK_PROPERTIES } from '../constants';
import { useApp } from '../core/AppContext';
import { PropertyCard } from './Home';

export default function Saved() {
  const { favorites } = useApp();
  const navigate = useNavigate();
  
  const savedProperties = MOCK_PROPERTIES.filter(p => favorites.includes(p.id));

  const handleBack = () => {
    if (window.history.length > 2) {
      navigate(-1);
    } else {
      navigate('/home');
    }
  };

  return (
    <div className="min-h-screen bg-surface pb-40 animate-in fade-in duration-500">
      <header className="sticky top-0 z-40 bg-surface/80 backdrop-blur-2xl border-b border-white/5 px-6 py-4 flex items-center gap-4">
        <button 
          onClick={handleBack}
          className="p-2 rounded-xl bg-white/5 text-white/60 hover:text-white transition-colors cursor-pointer active:scale-95"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-bold tracking-tight text-white/90">Saved Properties</h1>
      </header>

      <main className="px-6 py-8">
        {savedProperties.length > 0 ? (
          <div className="grid grid-cols-1 gap-6">
            {savedProperties.map((property, idx) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <PropertyCard property={property} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
            <div className="w-20 h-20 bg-white/5 rounded-[2.5rem] flex items-center justify-center mb-4">
              <Heart size={32} className="text-white/10" />
            </div>
            <h2 className="text-2xl font-bold text-white/80">Nothing saved yet</h2>
            <p className="text-sm text-white/40 max-w-[240px]">
              Tap the heart icon on any property to keep track of it here.
            </p>
            <button 
              onClick={() => navigate('/home')}
              className="mt-6 px-8 py-3 bg-primary text-white font-bold text-xs uppercase tracking-widest rounded-2xl shadow-lg shadow-primary/20 active:scale-95 transition-all"
            >
              Explore Properties
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
