import { serve } from 'https://deno.land/std@0.177.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { corsHeaders } from '../_shared/cors.ts';

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { orderDetails } = await req.json();
    const { amount, customer, items } = orderDetails;

    if (!amount || !customer || !items) {
      throw new Error("Missing required order details.");
    }

    const supabaseAdmin = createClient(
      Deno.env.get('NEXT_PUBLIC_SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );
    
    const {
      data: { user },
    } = await supabaseAdmin.auth.getUser();

    if (!user) {
      throw new Error("User not authenticated.");
    }

    // 1. Get PayPro Auth Token
    const authResponse = await fetch(`${Deno.env.get('PAYPRO_BASE_URL')}/v2/merchants/auth`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CLIENT-ID': Deno.env.get('PAYPRO_CLIENT_ID')!,
        'X-CLIENT-SECRET': Deno.env.get('PAYPRO_CLIENT_SECRET')!,
      },
    });

    if (!authResponse.ok) {
      const errorBody = await authResponse.text();
      throw new Error(`PayPro Auth Failed: ${authResponse.status} ${errorBody}`);
    }

    const { 'X-AUTH-TOKEN': authToken } = Object.fromEntries(authResponse.headers.entries());

    if (!authToken) {
      throw new Error("Auth token not found in PayPro response.");
    }
    
    // 2. Create PayPro Single Order
    const orderNumber = `ORD-${Date.now()}`;
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 1); // 24 hours from now

    const payproOrderPayload = {
      orderAmount: amount,
      customerName: customer.name,
      customerMobile: customer.mobile,
      customerEmail: customer.email,
      customerAddress: customer.address,
      orderMerchantId: orderNumber,
      dueDate: dueDate.toISOString().split('T')[0],
    };

    const createOrderResponse = await fetch(`${Deno.env.get('PAYPRO_BASE_URL')}/v2/single-order`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-AUTH-TOKEN': authToken,
      },
      body: JSON.stringify(payproOrderPayload),
    });

    if (!createOrderResponse.ok) {
        const errorBody = await createOrderResponse.text();
        throw new Error(`PayPro Order Creation Failed: ${createOrderResponse.status} ${errorBody}`);
    }

    const payproResult = await createOrderResponse.json();

    if (!payproResult.PayProId || !payproResult.Click2Pay) {
        throw new Error("Invalid response from PayPro order creation.");
    }

    // 3. Save Order to Supabase
    const { data: newOrder, error: dbError } = await supabaseAdmin
      .from('orders')
      .insert({
        order_number: orderNumber,
        amount: amount,
        customer_name: customer.name,
        customer_mobile: customer.mobile,
        customer_email: customer.email,
        customer_address: customer.address || 'N/A',
        paypro_id: payproResult.PayProId,
        status: 'PENDING',
        click2pay_url: payproResult.Click2Pay,
        due_date: dueDate.toISOString().split('T')[0],
        user_id: user.id,
        items: items,
      })
      .select()
      .single();

    if (dbError) {
      throw dbError;
    }

    return new Response(JSON.stringify({ click2pay_url: newOrder.click2pay_url }), {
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
