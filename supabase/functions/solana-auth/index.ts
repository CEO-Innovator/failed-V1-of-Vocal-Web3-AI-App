import { createClient } from 'npm:@supabase/supabase-js@2';
import { PublicKey } from 'npm:@solana/web3.js@1.95.4';
import nacl from 'npm:tweetnacl@1.0.3';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

interface SolanaAuthRequest {
  publicKey: string;
  message: string;
  signature: number[];
}

Deno.serve(async (req: Request) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Validate environment variables
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

    if (!supabaseUrl || !supabaseServiceKey) {
      console.error('Missing environment variables');
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Missing required environment variables' 
        }),
        { status: 500, headers: corsHeaders }
      );
    }

    // Initialize Supabase client with service role
    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: { autoRefreshToken: false, persistSession: false }
    });

    // Parse request body
    const { publicKey, message, signature }: SolanaAuthRequest = await req.json();

    if (!publicKey || !message || !signature) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Missing required fields' 
        }),
        { status: 400, headers: corsHeaders }
      );
    }

    // Verify the signature
    try {
      const publicKeyObj = new PublicKey(publicKey);
      const messageBytes = new TextEncoder().encode(message);
      const signatureUint8 = new Uint8Array(signature);

      const isValid = nacl.sign.detached.verify(
        messageBytes,
        signatureUint8,
        publicKeyObj.toBytes()
      );

      if (!isValid) {
        return new Response(
          JSON.stringify({ 
            success: false, 
            error: 'Invalid signature' 
          }),
          { status: 400, headers: corsHeaders }
        );
      }
    } catch (verifyError) {
      console.error('Signature verification error:', verifyError);
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Signature verification failed' 
        }),
        { status: 400, headers: corsHeaders }
      );
    }

    // Check if user exists
    const { data: existingUser, error: userError } = await supabase
      .from('users')
      .select('id')
      .eq('solana_public_key', publicKey)
      .single();

    let userId: string;

    if (existingUser) {
      // User exists, use their ID
      userId = existingUser.id;
    } else {
      // Create new user in auth.users table
      const { data: authUser, error: authError } = await supabase.auth.admin.createUser({
        email: `${publicKey}@solana.local`, // Temporary email format
        email_confirm: true,
        user_metadata: {
          solana_public_key: publicKey
        }
      });

      if (authError || !authUser.user) {
        console.error('Auth user creation error:', authError);
        return new Response(
          JSON.stringify({ 
            success: false, 
            error: 'Failed to create user' 
          }),
          { status: 500, headers: corsHeaders }
        );
      }

      userId = authUser.user.id;

      // Create corresponding entry in public.users table
      const { error: publicUserError } = await supabase
        .from('users')
        .insert({
          id: userId,
          solana_public_key: publicKey,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        });

      if (publicUserError) {
        console.error('Public user creation error:', publicUserError);
        // Continue anyway, as the auth user was created
      }
    }

    // Generate session for the user
    const { data: sessionData, error: sessionError } = await supabase.auth.admin.generateLink({
      type: 'magiclink',
      email: `${publicKey}@solana.local`,
      options: {
        redirectTo: `${req.headers.get('origin')}/dashboard`
      }
    });

    if (sessionError || !sessionData) {
      console.error('Session generation error:', sessionError);
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Failed to generate session' 
        }),
        { status: 500, headers: corsHeaders }
      );
    }

    // Create a manual session token
    const { data: signInData, error: signInError } = await supabase.auth.admin.createSession({
      userId: userId
    });

    if (signInError || !signInData) {
      console.error('Session creation error:', signInError);
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Failed to create session' 
        }),
        { status: 500, headers: corsHeaders }
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        session: signInData.session,
        user: signInData.user
      }),
      { status: 200, headers: corsHeaders }
    );

  } catch (error) {
    console.error('Error in solana-auth function:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: 'Internal server error' 
      }),
      { status: 500, headers: corsHeaders }
    );
  }
});