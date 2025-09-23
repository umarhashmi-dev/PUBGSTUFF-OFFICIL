import { serve } from 'https://deno.land/std@0.177.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { corsHeaders } from '../_shared/cors.ts';

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { text, type } = await req.json();

    if (!text || !type) {
      throw new Error('Missing required fields: text and type are required.');
    }

    // Create a Supabase client with the Auth context of the logged-in user.
    // This is for checking if the user is authenticated.
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { global: { headers: { Authorization: req.headers.get('Authorization')! } } }
    );

    const { data: { user } } = await supabaseClient.auth.getUser();
    if (!user) {
      throw new Error('User not authenticated.');
    }
    
    // Create a Supabase client with the service role key to bypass RLS for insertion.
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SERVICE_ROLE_KEY')!
    );

    const { data: newBanner, error } = await supabaseAdmin
      .from('banners')
      .insert({
        text,
        type,
        active: true, // Banners are active by default
      })
      .select()
      .single();

    if (error) {
      throw error;
    }

    return new Response(JSON.stringify(newBanner), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 400,
    });
  }
});
