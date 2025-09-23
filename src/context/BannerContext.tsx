
"use client";

import React, { createContext, useState, ReactNode, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export interface Banner {
  id: number;
  text: string;
  type: 'info' | 'discount' | 'warning';
  active: boolean;
}

interface BannerContextType {
  banners: Banner[];
}

export const BannerContext = createContext<BannerContextType | undefined>(undefined);

export const BannerProvider = ({ children }: { children: ReactNode }) => {
  const [banners, setBanners] = useState<Banner[]>([]);

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        // RLS policy filters for active banners for non-admin users.
        // We use the main supabase client which will use the user's session if available
        // or the anon key if not.
        const { data, error } = await supabase
          .from('banners')
          .select('*');
        
        if (error) throw error;
        
        setBanners(data || []);
      } catch (error) {
        console.error("Failed to load banners from Supabase", error);
        setBanners([]);
      }
    };
    
    fetchBanners();

    const channel = supabase.channel('realtime-banners')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'banners' }, (payload) => {
        fetchBanners(); // Refetch on any change
      })
      .subscribe();

    return () => {
        supabase.removeChannel(channel);
    };
  }, []);

  return (
    <BannerContext.Provider value={{ banners }}>
      {children}
    </BannerContext.Provider>
  );
};
