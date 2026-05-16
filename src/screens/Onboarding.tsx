import { motion } from 'motion/react';
import { useApp } from '../core/AppContext';
import { Search, Home, ArrowRight } from 'lucide-react';

export default function Onboarding() {
  const { setRole } = useApp();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden bg-[#0A0A0A]">
      {/* Mesh Gradient Background */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-[60%] bg-[radial-gradient(at_0%_0%,rgba(37,99,235,0.15)_0px,transparent_50%)]" />
        <div className="absolute bottom-0 right-0 w-full h-[60%] bg-[radial-gradient(at_100%_100%,rgba(147,51,234,0.15)_0px,transparent_50%)]" />
      </div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center text-center space-y-12 max-w-lg relative z-10"
      >
        <div className="space-y-6">
          <motion.div 
             animate={{ y: [0, -10, 0] }}
             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
             className="w-24 h-24 rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(37,99,235,0.3)] mx-auto border border-white/10"
          >
            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=300" alt="StayNest" className="w-full h-full object-cover" />
          </motion.div>
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">Find your perfect home.</h1>
            <p className="text-white/60 text-lg max-w-sm mx-auto">StayNest connects you with the best living spaces in the city.</p>
          </div>
        </div>

        <div className="grid gap-6 w-full max-w-md">
          <RoleCard 
            title="Rent Seeker" 
            desc="Find premium PGs, flats, and studios that fit your lifestyle."
            icon={<Search className="text-primary" />}
            onClick={() => setRole('seeker')}
          />
          <RoleCard 
            title="Property Owner" 
            desc="List your property with ease and find verified tenants quickly."
            icon={<Home className="text-secondary" />}
            onClick={() => setRole('owner')}
            isSecondary
          />
        </div>

        <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold max-w-xs mt-8">
          By continuing, you agree to StayNest's 
          <span className="text-white/80 px-1 border-b border-white/20">Terms of Service</span> and 
          <span className="text-white/80 px-1 border-b border-white/20">Privacy Policy</span>.
        </p>
      </motion.div>
    </div>
  );
}

function RoleCard({ title, desc, icon, onClick, isSecondary }: any) {
  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        "p-8 rounded-3xl bg-[#1E1E1E] border border-white/5 text-left flex flex-col gap-6 group transition-all duration-300 backdrop-blur-md shadow-2xl",
        isSecondary ? "hover:border-secondary/30" : "hover:border-primary/30"
      )}
    >
      <div className={cn(
        "w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-300",
        isSecondary ? "bg-secondary/10 group-hover:bg-secondary group-hover:text-white" : "bg-primary/10 group-hover:bg-primary group-hover:text-white"
      )}>
        {icon}
      </div>
      <div className="space-y-2">
        <h3 className="text-2xl font-bold text-white/90">{title}</h3>
        <p className="text-sm text-white/50 leading-relaxed font-medium">{desc}</p>
      </div>
      <div className={cn(
        "flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase",
        isSecondary ? "text-secondary" : "text-primary"
      )}>
        {title === 'Rent Seeker' ? 'EXPLORE HOMES' : 'START LISTING'} <ArrowRight size={14} />
      </div>
    </motion.button>
  );
}

import { cn } from '../lib/utils';
