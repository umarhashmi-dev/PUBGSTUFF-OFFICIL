
"use client";

import React, { createContext, useState, ReactNode, useEffect } from 'react';

export interface Banner {
  id: number;
  text: string;
  type: 'info' | 'discount' | 'warning';
  active: boolean;
}

interface BannerContextType {
  banners: Banner[];
  setBanners: React.Dispatch<React.SetStateAction<Banner[]>>;
}

export const BannerContext = createContext<BannerContextType | undefined>(undefined);

const initialBanners: Banner[] = [
    { id: 1, text: '🎉 Special 20% discount on all PC products this week!', type: 'discount', active: false },
    { id: 2, text: '📢 We will be undergoing scheduled maintenance this Sunday.', type: 'warning', active: false },
    { id: 3, text: '✨ New iOS products have just been added to our store!', type: 'info', active: false },
];

export const BannerProvider = ({ children }: { children: ReactNode }) => {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    try {
      const item = window.localStorage.getItem('banners');
      if (item) {
        setBanners(JSON.parse(item));
      } else {
        // If no banners in storage, initialize with default set
        setBanners(initialBanners);
      }
    } catch (error) {
      console.error("Failed to load banners from localStorage", error);
      // Fallback to initial state on error
      setBanners(initialBanners);
    }
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    // Only save to localStorage after the initial load to avoid overwriting
    if (isInitialized) {
        try {
            window.localStorage.setItem('banners', JSON.stringify(banners));
        } catch (error) {
            console.error("Failed to save banners to localStorage", error);
        }
    }
  }, [banners, isInitialized]);

  return (
    <BannerContext.Provider value={{ banners, setBanners }}>
      {children}
    </BannerContext.Provider>
  );
};
