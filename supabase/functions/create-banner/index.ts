// supabase/functions/create-banner/index.ts
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { corsHeaders } from '../_shared/cors.ts';

serve(async (req) => {
  // Handle preflight request for CORS
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
      { global: { headers: { Authorization: req.headers.get("Authorization")! } } }
    );
    
    const { data: { user }, error: userError } = await supabaseClient.auth.getUser();

    if (userError) throw userError;
    if (!user) throw new Error('You must be logged in to create a banner.');
    
    // Check if the user is an admin
    // In a real-world scenario, you might have a roles table. For this, we check metadata.
    // Ensure you've set this metadata for your admin user in Supabase.
    if (user.user_metadata?.is_admin !== true) {
        throw new Error('Only admins can perform this action.');
    }

    const { text, type } = await req.json();
    if (!text || !type) {
      return new Response(JSON.stringify({ error: 'Missing required fields: text and type are required.' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      });
    }

    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    const { data: newBanner, error: insertError } = await supabaseAdmin
      .from('banners')
      .insert({
        text,
        type,
        active: true, // Banners are active by default
        user_id: user.id
      })
      .select()
      .single();

    if (insertError) throw insertError;

    return new Response(JSON.stringify(newBanner), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });

  } catch (error) {
    console.error('Function Error:', error.message);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 401,
    });
  }
});
