"use client";

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { PokemonCard } from '@/lib/pokemon-tcg-api';
import { useAuth } from './AuthContext';

interface UserDataContextType {
  collection: PokemonCard[];
  watchlist: PokemonCard[];
  addToCollection: (card: PokemonCard) => void;
  removeFromCollection: (cardId: string) => void;
  isInCollection: (cardId: string) => boolean;
  addToWatchlist: (card: PokemonCard) => void;
  removeFromWatchlist: (cardId: string) => void;
  isInWatchlist: (cardId: string) => boolean;
  loading: boolean;
}

const UserDataContext = createContext<UserDataContextType | undefined>(undefined);

export const UserDataProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [collection, setCollection] = useState<PokemonCard[]>([]);
  const [watchlist, setWatchlist] = useState<PokemonCard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    if (user) {
      try {
        const storedCollection = localStorage.getItem(`pocketdex-collection-${user.id}`);
        if (storedCollection) {
          setCollection(JSON.parse(storedCollection));
        } else {
          setCollection([]);
        }
        const storedWatchlist = localStorage.getItem(`pocketdex-watchlist-${user.id}`);
        if (storedWatchlist) {
          setWatchlist(JSON.parse(storedWatchlist));
        } else {
          setWatchlist([]);
        }
      } catch (error) {
        console.error("Failed to parse user data from localStorage", error);
        setCollection([]);
        setWatchlist([]);
      }
    } else {
      setCollection([]);
      setWatchlist([]);
    }
    setLoading(false);
  }, [user]);

  const updateAndStore = (
    key: string,
    setter: React.Dispatch<React.SetStateAction<PokemonCard[]>>,
    newData: PokemonCard[]
  ) => {
    setter(newData);
    if (user) {
      localStorage.setItem(key, JSON.stringify(newData));
    }
  };

  const addToCollection = (card: PokemonCard) => {
    if (!isInCollection(card.id)) {
      const newCollection = [...collection, card];
      updateAndStore(`pocketdex-collection-${user!.id}`, setCollection, newCollection);
    }
  };

  const removeFromCollection = (cardId: string) => {
    const newCollection = collection.filter(c => c.id !== cardId);
    updateAndStore(`pocketdex-collection-${user!.id}`, setCollection, newCollection);
  };

  const isInCollection = (cardId: string) => collection.some(c => c.id === cardId);

  const addToWatchlist = (card: PokemonCard) => {
    if (!isInWatchlist(card.id)) {
      const newWatchlist = [...watchlist, card];
      updateAndStore(`pocketdex-watchlist-${user!.id}`, setWatchlist, newWatchlist);
    }
  };

  const removeFromWatchlist = (cardId: string) => {
    const newWatchlist = watchlist.filter(c => c.id !== cardId);
    updateAndStore(`pocketdex-watchlist-${user!.id}`, setWatchlist, newWatchlist);
  };

  const isInWatchlist = (cardId: string) => watchlist.some(c => c.id === cardId);

  return (
    <UserDataContext.Provider value={{ collection, watchlist, addToCollection, removeFromCollection, isInCollection, addToWatchlist, removeFromWatchlist, isInWatchlist, loading }}>
      {children}
    </UserDataContext.Provider>
  );
};

export const useUserData = () => {
  const context = useContext(UserDataContext);
  if (context === undefined) {
    throw new Error('useUserData must be used within a UserDataProvider');
  }
  return context;
};
