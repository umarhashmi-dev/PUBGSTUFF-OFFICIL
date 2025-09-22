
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
  // Start with an empty array or a non-interactive default to avoid hydration mismatch
  const [banners, setBanners] = useState<Banner[]>([]);

  useEffect(() => {
    // Load banners from localStorage only on the client side
    try {
      const item = window.localStorage.getItem('banners');
      // If localStorage is empty, initialize it with default banners
      if (item) {
        setBanners(JSON.parse(item));
      } else {
        setBanners(initialBanners);
      }
    } catch (error) {
      console.error("Failed to load banners from localStorage", error);
      setBanners(initialBanners); // Fallback to initial state on error
    }
  }, []);

  useEffect(() => {
    // Save banners to localStorage whenever they change, but only on the client
    if (typeof window !== 'undefined' && banners.length > 0) {
        try {
            window.localStorage.setItem('banners', JSON.stringify(banners));
        } catch (error) {
            console.error("Failed to save banners to localStorage", error);
        }
    }
  }, [banners]);

  return (
    <BannerContext.Provider value={{ banners, setBanners }}>
      {children}
    </BannerContext.Provider>
  );
};
