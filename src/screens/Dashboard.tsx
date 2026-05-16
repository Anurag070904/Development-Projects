import { BarChart3, TrendingUp, Users, Edit3, Trash2, Plus, LayoutDashboard, Eye, MessageSquare, ArrowUpRight, Activity, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { useNavigate } from 'react-router-dom';
import { MOCK_PROPERTIES, MOCK_OWNER } from '../constants';
import { cn } from '../lib/utils';
import { useApp } from '../core/AppContext';

const INITIAL_CHART_DATA = [
  { name: 'Mon', views: 400, inquiries: 24, bookings: 12 },
  { name: 'Tue', views: 300, inquiries: 13, bookings: 8 },
  { name: 'Wed', views: 900, inquiries: 98, bookings: 45 },
  { name: 'Thu', views: 1480, inquiries: 39, bookings: 23 },
  { name: 'Fri', views: 1890, inquiries: 48, bookings: 28 },
  { name: 'Sat', views: 2390, inquiries: 38, bookings: 32 },
  { name: 'Sun', views: 3490, inquiries: 43, bookings: 38 },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const { role } = useApp();
  const listings = MOCK_PROPERTIES.filter(p => p.ownerId === MOCK_OWNER.id);
  const [chartData, setChartData] = useState(INITIAL_CHART_DATA);
  const [liveViews, setLiveViews] = useState(1284);
  const [activeLeads, setActiveLeads] = useState(42);
  const [recentEvents, setRecentEvents] = useState([
    { id: 1, type: 'view', text: 'New view from Delhi', time: 'Just now' },
    { id: 2, type: 'inquiry', text: 'Inquiry on Urban Loft', time: '2m ago' },
  ]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveViews(v => v + Math.floor(Math.random() * 3));
      
      if (Math.random() > 0.8) {
        const eventType = Math.random() > 0.7 ? 'inquiry' : 'view';
        const newEvent = {
          id: Date.now(),
          type: eventType,
          text: eventType === 'inquiry' ? 'New lead captured!' : 'Property viewed in Noida',
          time: 'Just now'
        };
        setRecentEvents(prev => [newEvent, ...prev.slice(0, 4)]);
        
        if (eventType === 'inquiry') {
          setActiveLeads(l => l + 1);
        }
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleBack = () => {
    if (window.history.length > 2) {
      navigate(-1);
    } else {
      navigate('/home');
    }
  };

  if (role !== 'owner') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
        <LayoutDashboard size={64} className="text-white/10 mb-4" />
        <h2 className="text-2xl font-bold">Access Denied</h2>
        <p className="text-white/40 mt-2">This section is only available for property owners.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-40 animate-in fade-in slide-in-from-bottom-4 duration-500 bg-surface min-h-screen">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-surface/80 backdrop-blur-2xl border-b border-white/5 flex gap-4 items-center px-6 py-4 shadow-xl">
        <button 
          onClick={handleBack}
          className="p-2 rounded-xl bg-white/5 text-white/60 hover:text-white transition-colors cursor-pointer active:scale-95"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="flex flex-col flex-1">
          <h1 className="text-xl font-bold tracking-tight text-white/90 uppercase">
            Owner Dashboard 
          </h1>
          <div className="flex items-center gap-1.5 ">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-black text-green-500 uppercase tracking-widest">System Live</span>
          </div>
        </div>
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
          <Activity size={20} className="text-primary animate-pulse" />
        </div>
      </header>

      {/* Quick Stats */}
      <section className="px-6 grid grid-cols-2 gap-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-surface-container p-6 rounded-[2rem] border border-white/5 relative overflow-hidden group shadow-2xl shadow-black/40"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 blur-3xl" />
          <div className="flex items-center gap-2 text-white/30 mb-4">
            <Eye size={14} />
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase">Instant Views</span>
          </div>
          <div className="flex items-end gap-2">
            <AnimatePresence mode="wait">
              <motion.span 
                key={liveViews}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-4xl font-bold text-white tracking-tighter tabular-nums"
              >
                {liveViews.toLocaleString()}
              </motion.span>
            </AnimatePresence>
            <span className="text-green-400 text-xs font-bold mb-1 flex items-center gap-0.5">
              <ArrowUpRight size={12} />14%
            </span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-surface-container p-6 rounded-[2rem] border border-white/5 relative overflow-hidden group shadow-2xl shadow-black/40"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/5 blur-3xl" />
          <div className="flex items-center gap-2 text-white/30 mb-4">
            <MessageSquare size={14} />
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase">Active Leads</span>
          </div>
          <div className="flex items-end gap-2">
            <AnimatePresence mode="wait">
              <motion.span 
                key={activeLeads}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-4xl font-bold text-white tracking-tighter tabular-nums"
              >
                {activeLeads}
              </motion.span>
            </AnimatePresence>
            <span className="text-primary text-[10px] font-black uppercase tracking-widest mb-1.5 ml-1">Today</span>
          </div>
        </motion.div>
      </section>

      {/* Engagement Analytics Chart */}
      <section className="px-6">
        <div className="bg-surface-container p-8 rounded-[2.5rem] border border-white/5 space-y-6 shadow-2xl shadow-black/40 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-20" />
          
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <BarChart3 size={20} className="text-primary" /> Engagement Trends
              </h3>
              <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em]">Real-time activity tracking</p>
            </div>
            <div className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-lg">
               <span className="text-[8px] font-black text-primary uppercase tracking-widest">Pro Analytics</span>
            </div>
          </div>
          
          <div className="h-64 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10, fontWeight: 700 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10, fontWeight: 700 }}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e1e1e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', fontSize: '12px' }}
                  itemStyle={{ fontWeight: 700 }}
                />
                <Area 
                  type="monotone" 
                  dataKey="views" 
                  stroke="#2563eb" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorViews)" 
                  animationDuration={2000}
                />
                <Area 
                  type="monotone" 
                  dataKey="bookings" 
                  stroke="#c084fc" 
                  strokeWidth={2}
                  fill="transparent"
                  strokeDasharray="5 5"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
             <div className="text-center">
                <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-1">Conversion</p>
                <p className="text-sm font-bold text-white">4.2%</p>
             </div>
             <div className="text-center border-x border-white/5">
                <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-1">Avg. Price</p>
                <p className="text-sm font-bold text-white">₹85k</p>
             </div>
             <div className="text-center">
                <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-1">Drop-off</p>
                <p className="text-sm font-bold text-red-400">12%</p>
             </div>
          </div>
        </div>
      </section>

      {/* Live Activity Feed */}
      <section className="px-6 space-y-4">
        <div className="flex items-center justify-between">
           <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white/40">Live Activity Feed</h3>
           <span className="text-[8px] font-black text-primary uppercase">See All</span>
        </div>
        <div className="space-y-3">
          <AnimatePresence initial={false}>
            {recentEvents.map((event) => (
              <motion.div 
                key={event.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-surface-container/50 p-4 rounded-2xl border border-white/5 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                   <div className={cn(
                     "w-8 h-8 rounded-full flex items-center justify-center",
                     event.type === 'inquiry' ? "bg-primary/20 text-primary" : "bg-white/5 text-white/40"
                   )}>
                     {event.type === 'inquiry' ? <MessageSquare size={14} /> : <Eye size={14} />}
                   </div>
                   <div className="space-y-0.5">
                      <p className="text-xs font-bold text-white/80">{event.text}</p>
                      <p className="text-[10px] text-white/20">{event.time}</p>
                   </div>
                </div>
                <div className="w-6 h-6 rounded-lg bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <ArrowUpRight size={12} className="text-white/40" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Inventory & Performance Mix */}
      <section className="px-6 space-y-6">
        <div className="flex justify-between items-center">
          <div className="space-y-1">
             <h3 className="text-xl font-bold tracking-tight text-white">Listing Performance</h3>
             <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">{listings.length} Active Objects</p>
          </div>
          <button className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20 active:scale-95 transition-all">
             <Plus size={24} className="text-white" />
          </button>
        </div>

        <div className="space-y-4">
          {listings.map((item, idx) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 + 0.5 }}
              className="bg-surface-container rounded-3xl p-5 flex gap-5 items-center border border-white/5 shadow-xl hover:border-primary/20 transition-all group"
            >
              <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-lg flex-shrink-0 relative">
                <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <TrendingUp size={16} className="text-white" />
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-sm text-white group-hover:text-primary transition-colors truncate pr-2">{item.title}</h4>
                  <span className="text-primary font-bold text-xs tabular-nums whitespace-nowrap">₹{item.price.toLocaleString()}</span>
                </div>
                
                <div className="flex items-center gap-4 mt-3">
                   <div className="space-y-0.5">
                      <p className="text-[8px] font-black text-white/20 uppercase tracking-widest leading-none">Views</p>
                      <p className="text-xs font-bold text-white/60">{(80 + idx * 45).toLocaleString()}</p>
                   </div>
                   <div className="space-y-0.5 border-l border-white/5 pl-4">
                      <p className="text-[8px] font-black text-white/20 uppercase tracking-widest leading-none">Leads</p>
                      <p className="text-xs font-bold text-white/60">{(12 + idx * 3).toLocaleString()}</p>
                   </div>
                   <div className="ml-auto">
                      <div className="flex items-center gap-1 bg-green-500/10 px-2 py-0.5 rounded-full">
                         <div className="w-1 h-1 bg-green-500 rounded-full" />
                         <span className="text-[8px] font-black text-green-500 uppercase">Top 5%</span>
                      </div>
                   </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <button className="p-2.5 rounded-xl bg-white/5 hover:bg-primary/20 hover:text-primary transition-all shadow-md active:scale-90 border border-white/5">
                  <Edit3 size={16} />
                </button>
                <button className="p-2.5 rounded-xl bg-white/5 hover:bg-red-500/20 hover:text-red-500 transition-all shadow-md active:scale-90 border border-white/5">
                  <Trash2 size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Strategic Insight Card */}
      <section className="px-6">
         <div className="bg-gradient-to-tr from-secondary/10 to-primary/10 p-6 rounded-[2rem] border border-white/10 relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-primary/5 blur-3xl" />
            <div className="flex items-start gap-4">
               <div className="w-10 h-10 bg-white/5 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <TrendingUp size={20} className="text-primary" />
               </div>
               <div className="space-y-2">
                  <h4 className="font-bold text-md text-white">Strategic Insight</h4>
                  <p className="text-xs text-white/50 leading-relaxed">Your listings in <span className="text-white font-bold">South Delhi</span> are outperforming market average by <span className="text-green-400 font-bold">22.4%</span> this week. Consider increasing price floor for the weekend.</p>
                  <button className="text-[10px] font-black text-primary uppercase tracking-[0.2em] pt-2 hover:underline">Apply Smart Pricing</button>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}

