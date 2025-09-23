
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
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
        // This is a crucial check. If the header is missing, the user is not logged in.
        return new Response(JSON.stringify({ error: "You must be logged in to create a banner." }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
            status: 401,
        });
    }
    
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { global: { headers: { Authorization: authHeader } } }
    );

    // Now, verify the user.
    const { data: { user }, error: userError } = await supabaseClient.auth.getUser();
    if (userError || !user) {
      // If getUser() fails, it means the token is invalid or expired.
      return new Response(JSON.stringify({ error: "Authentication failed. Please log in again." }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 401,
      });
    }
    
    // Use the admin client to perform the insert, bypassing RLS.
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SERVICE_ROLE_KEY')!
    );

    const { data: newBanner, error: insertError } = await supabaseAdmin
      .from('banners')
      .insert({
        text,
        type,
        active: true, // Banners are active by default
      })
      .select()
      .single();

    if (insertError) {
      // Pass database errors back to the client.
      throw insertError;
    }

    // Return the newly created banner object.
    return new Response(JSON.stringify(newBanner), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    });
  } catch (error) {
    // Generic error handler for any other issues.
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 400,
    });
  }
});
