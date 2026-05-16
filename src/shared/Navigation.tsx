import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, Heart, MessageSquare, User, Plus, LayoutDashboard } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { useApp } from '../core/AppContext';

export function Navigation() {
  const location = useLocation();
  const { role } = useApp();

  const navItems = [
    { label: 'Home', icon: Home, path: '/home' },
    { label: 'Search', icon: Search, path: '/search' },
    { label: role === 'owner' ? 'Dashboard' : 'Saved', icon: role === 'owner' ? LayoutDashboard : Heart, path: role === 'owner' ? '/dashboard' : '/saved' },
    { label: 'Chat', icon: MessageSquare, path: '/chat' },
    { label: 'Profile', icon: User, path: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-surface-container border-t border-white/10 flex items-center justify-around px-8 z-50">
      {navItems.map((item, index) => {
        const isActive = location.pathname === item.path;
        // Central item is special in the design for "Add New"
        if (index === 2) {
          return (
            <div key={item.path} className="flex flex-col items-center gap-1">
              <Link
                to={item.path}
                className={cn(
                  "flex flex-col items-center gap-1 transition-all",
                  isActive ? "text-primary" : "text-white/40 hover:text-white"
                )}
              >
                <div className="w-12 h-12 bg-gradient-to-tr from-primary to-secondary rounded-full flex items-center justify-center -translate-y-6 border-4 border-surface shadow-xl hover:scale-110 transition-transform">
                  <Plus className="text-white" size={24} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest -mt-4">{item.label}</span>
              </Link>
            </div>
          );
        }

        return (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex flex-col items-center gap-1 transition-all text-xs font-bold uppercase tracking-widest",
              isActive ? "text-primary" : "text-white/40 hover:text-white"
            )}
          >
            <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} fill={isActive ? "currentColor" : "none"} className={cn(isActive && "opacity-100", !isActive && "opacity-60")} />
            <span className="text-[10px]">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function FloatingActionButton() {
  return null; // Integrated into Nav in this theme
}

export function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const showNav = location.pathname !== '/';

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <main className="pb-32">{children}</main>
      {showNav && (
        <>
          <Navigation />
          <FloatingActionButton />
        </>
      )}
    </div>
  );
}
