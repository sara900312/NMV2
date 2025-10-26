import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // Get order details
    const { orderId } = await req.json();
    
    const { data: order, error } = await supabase
      .from('research_orders')
      .select('*')
      .eq('id', orderId)
      .single();

    if (error) throw error;

    console.log(`🔔 New order from: ${order.full_name}`);
    console.log(`🎓 Level: ${order.level}`);
    console.log(`🏫 University: ${order.university}`);
    console.log(`📧 Email: ${order.email}`);
    console.log(`📄 Topic: ${order.topic}`);

    return new Response(
      JSON.stringify({ success: true, message: 'Notification logged' }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});