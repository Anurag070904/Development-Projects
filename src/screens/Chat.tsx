import { useState, useRef, useEffect } from 'react';
import { Send, Plus, Image as ImageIcon, Stars, Sparkles, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_OWNER, MOCK_USER_SEEKER } from '../constants';
import { cn } from '../lib/utils';
import { io, Socket } from 'socket.io-client';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useApp } from '../core/AppContext';

let socket: Socket;

export default function Chat() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const roomId = searchParams.get('room') || 'general';
  const { user } = useApp();
  const activeUser = user || MOCK_USER_SEEKER;

  const [messages, setMessages] = useState([
    { 
      id: '1', 
      text: "Hello! I saw you were interested in the property. Would you like to schedule a virtual tour for this evening?", 
      senderId: MOCK_OWNER.id, 
      timestamp: '10:24 AM' 
    }
  ]);
  const [input, setInput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Request notification permission
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }

    // Initialize socket connection
    socket = io(window.location.origin);

    socket.emit('join-room', roomId);

    socket.on('receive-message', (data) => {
      if (data.senderId !== activeUser.id) {
        setMessages(prev => [...prev, {
          id: data.id,
          text: data.text,
          senderId: data.senderId,
          timestamp: data.timestamp
        }]);

        // Trigger browser notification
        if ("Notification" in window && Notification.permission === "granted" && document.visibilityState !== 'visible') {
          new Notification(`StayNest: ${data.senderName || 'New Message'}`, {
            body: data.text,
            icon: data.senderAvatar || MOCK_OWNER.avatar
          });
        }
      }
    });

    return () => {
      socket.disconnect();
    };
  }, [roomId, activeUser.id]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const msgData = {
      id: Math.random().toString(36).substring(7),
      text: input,
      senderId: activeUser.id,
      senderName: activeUser.name,
      senderAvatar: activeUser.avatar,
      timestamp,
      roomId
    };

    // Optimistic update
    setMessages(prev => [...prev, {
      id: msgData.id,
      text: msgData.text,
      senderId: msgData.senderId,
      timestamp: msgData.timestamp
    }]);
    
    // Send via socket
    socket.emit('send-message', msgData);
    
    setInput('');

    // AI Trigger if starts with 'ai'
    if (input.toLowerCase().startsWith('ai')) {
      setIsAiLoading(true);
      try {
        const res = await fetch('/api/ai/recommend', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt: input.substring(2) })
        });
        const data = await res.json();
        
        const aiMsg = {
          id: (Date.now() + 1).toString(),
          text: data.text,
          senderId: 'ai',
          senderName: 'StayNest AI',
          senderAvatar: "https://images.unsplash.com/photo-1675271591211-126ad5cc0625?auto=format&fit=crop&q=80&w=200",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          roomId
        };

        setMessages(prev => [...prev, aiMsg]);
        socket.emit('send-message', aiMsg);
      } catch (err) {
        console.error(err);
      } finally {
        setIsAiLoading(false);
      }
    }
  };

  const handleBack = () => {
    if (window.history.length > 2) {
      navigate(-1);
    } else {
      navigate('/home');
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] animate-in slide-in-from-bottom-4 duration-500 bg-surface">
      {/* Header */}
      <header className="bg-surface/80 backdrop-blur-2xl border-b border-white/5 p-4 flex items-center gap-4 sticky top-0 z-30 shadow-xl">
        <button 
          onClick={handleBack}
          className="p-2 rounded-xl bg-white/5 text-white/60 hover:text-white transition-colors cursor-pointer active:scale-95"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="relative">
          <div className="w-12 h-12 rounded-2xl border-2 border-primary/20 overflow-hidden shadow-lg">
             <img src={MOCK_OWNER.avatar} alt={MOCK_OWNER.name} className="w-full h-full object-cover" />
          </div>
          <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-4 border-surface rounded-full shadow-lg" />
        </div>
        <div className="flex-1">
          <h1 className="font-bold text-white text-lg tracking-tight leading-none">{MOCK_OWNER.name}</h1>
          <p className="text-[10px] text-primary font-bold tracking-[0.2em] uppercase mt-1">Premium Host • Active</p>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-8 space-y-8 flex flex-col no-scrollbar">
        <div className="flex justify-center">
          <span className="px-5 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold tracking-[0.3em] text-white/30 uppercase shadow-inner">StayNest Secure Message</span>
        </div>
        
        {messages.map((msg) => {
          const isMe = msg.senderId === activeUser.id;
          const isAi = msg.senderId === 'ai';
          
          return (
            <motion.div 
              key={msg.id}
              initial={{ scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              className={cn(
                "max-w-[85%] flex flex-col gap-2",
                isMe ? "self-end items-end" : "self-start items-start"
              )}
            >
              <div className={cn(
                "p-5 rounded-[2.5rem] shadow-2xl border transition-all duration-300",
                isMe 
                  ? "bg-gradient-to-br from-primary to-primary-container text-white rounded-tr-none border-primary/20 shadow-primary/30" 
                  : isAi 
                    ? "bg-gradient-to-br from-[#2D1E5E] to-[#1E1E1E] border-purple-500/30 rounded-tl-none text-white/90"
                    : "bg-surface-container-high border-white/5 rounded-tl-none text-white/80"
              )}>
                {isAi && (
                  <div className="flex items-center gap-2 text-[10px] font-bold text-purple-400 mb-2 tracking-[0.2em] uppercase leading-none">
                    <Stars size={12} fill="currentColor" className="animate-pulse" /> Smart Insight
                  </div>
                )}
                {msg.image && (
                  <img src={msg.image} alt="Upload" className="rounded-3xl mb-4 w-full h-56 object-cover border border-white/10 shadow-lg" />
                )}
                <p className="text-sm leading-relaxed font-medium">{msg.text}</p>
              </div>
              <div className="flex items-center gap-2 px-2 text-[10px] font-bold text-white/30 uppercase tracking-widest">
                <span>{msg.timestamp}</span>
                {isMe && <span className="text-primary">Sent</span>}
              </div>
            </motion.div>
          );
        })}
        {isAiLoading && (
           <div className="self-start bg-surface-container px-6 py-3 rounded-full border border-purple-500/30 animate-pulse text-purple-400 text-[10px] font-bold uppercase tracking-widest flex items-center gap-3 shadow-xl">
             <Sparkles size={16} className="animate-spin text-purple-400" /> AI is drafting a response...
           </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Input */}
      <footer className="p-6 pt-0 bg-surface">
        <div className="bg-surface-container rounded-[2rem] p-2 flex items-center gap-2 border border-white/10 shadow-2xl focus-within:border-primary/50 transition-all">
          <div className="flex gap-1 pl-2">
            <button className="w-10 h-10 flex items-center justify-center rounded-full text-white/40 hover:text-primary hover:bg-white/5 transition-all">
              <Plus size={20} />
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-full text-white/40 hover:text-primary hover:bg-white/5 transition-all">
              <ImageIcon size={20} />
            </button>
          </div>
          <div className="flex-1">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask anything or use 'ai ...'" 
              className="w-full bg-transparent border-none focus:ring-0 text-sm py-2 text-white placeholder:text-white/20 font-medium"
            />
          </div>
          <motion.button 
            whileTap={{ scale: 0.9 }}
            onClick={handleSend}
            className="w-12 h-12 rounded-2xl bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-white shadow-xl hover:shadow-primary/40 transition-all"
          >
            <Send size={20} fill="currentColor" />
          </motion.button>
        </div>
      </footer>
    </div>
  );
}
