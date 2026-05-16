import { createContext, useContext, useState, ReactNode } from 'react';
import { User, UserRole, SavedSearch } from '../types';
import { MOCK_USER_SEEKER } from '../constants';

interface AppState {
  user: User | null;
  role: UserRole | null;
  setRole: (role: UserRole) => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  savedSearches: SavedSearch[];
  saveSearch: (search: Omit<SavedSearch, 'id' | 'timestamp'>) => void;
  deleteSavedSearch: (id: string) => void;
  updateUser: (data: Partial<User>) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filters: {
    category: string;
    maxPrice: number;
    minAmenities: number;
  };
  setFilters: (filters: { category: string; maxPrice: number; minAmenities: number }) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRoleState] = useState<UserRole | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    category: 'All',
    maxPrice: 60000,
    minAmenities: 0
  });

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
    setUser(MOCK_USER_SEEKER); // Mocking login
  };

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const saveSearch = (search: Omit<SavedSearch, 'id' | 'timestamp'>) => {
    const newSearch: SavedSearch = {
      ...search,
      id: Math.random().toString(36).substring(7),
      timestamp: new Date().toISOString()
    };
    setSavedSearches(prev => [newSearch, ...prev]);
  };

  const deleteSavedSearch = (id: string) => {
    setSavedSearches(prev => prev.filter(s => s.id !== id));
  };

  const updateUser = (data: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...data } : null);
  };

  return (
    <AppContext.Provider value={{ 
      user, 
      role, 
      setRole, 
      favorites, 
      toggleFavorite,
      savedSearches,
      saveSearch,
      deleteSavedSearch,
      updateUser,
      searchQuery,
      setSearchQuery,
      filters,
      setFilters
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
