
"use client";

import React, { createContext, useState, ReactNode, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

// Create a separate client for public banner fetching using the anon key
const supabaseAnon = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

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
        // Use the dedicated anon client to bypass user-specific RLS for public data
        const { data, error } = await supabaseAnon
          .from('banners')
          .select('*')
          .eq('active', true); // We only want to show active banners publicly
        
        if (error) throw error;
        
        setBanners(data || []);
      } catch (error) {
        console.error("Failed to load banners from Supabase", error);
        setBanners([]);
      }
    };
    
    fetchBanners();

    // Note: Real-time updates might require a more complex setup if RLS is strict.
    // This setup fetches initial banners correctly. For real-time, we will re-use the fetch function.
    const channel = supabaseAnon.channel('realtime-banners')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'banners' }, (payload) => {
        fetchBanners(); // Refetch on any change
      })
      .subscribe();

    return () => {
        supabaseAnon.removeChannel(channel);
    };
  }, []);

  return (
    <BannerContext.Provider value={{ banners }}>
      {children}
    </BannerContext.Provider>
  );
};
