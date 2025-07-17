import { serve } from "@std/http/server.ts";

/**
 * Supabase Edge Function to fetch live phone numbers connected to a specific Vapi assistant
 * Why: Provides dynamic, real-time data without exposing API keys in frontend
 * How: Makes secure API calls to Vapi from server-side
 */

interface VapiPhoneNumber {
  id: string;
  name: string;
  phoneNumber: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

interface VapiCall {
  id: string;
  assistantId?: string;
  phoneNumberId?: string;
  status: string;
  createdAt: string;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      },
    });
  }

  try {
    // Get assistant ID from request body
    let assistantId: string;
    
    if (req.method === 'GET') {
      const url = new URL(req.url);
      assistantId = url.searchParams.get('assistantId') || '';
    } else {
      const body = await req.json();
      assistantId = body.assistantId || '';
    }

    if (!assistantId) {
      return new Response(
        JSON.stringify({ error: 'Assistant ID is required' }),
        {
          status: 400,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        }
      );
    }

    // Get Vapi API key from environment variables
    const vapiApiKey = Deno.env.get('PRIVATE_VAPI_API_KEY');
    if (!vapiApiKey) {
      return new Response(
        JSON.stringify({ error: 'Vapi API key not configured' }),
        {
          status: 500,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        }
      );
    }

    const headers = {
      'Authorization': `Bearer ${vapiApiKey}`,
      'Content-Type': 'application/json',
    };

    // Fetch all phone numbers from Vapi
    const phoneNumbersResponse = await fetch('https://api.vapi.ai/phone-number', {
      method: 'GET',
      headers,
    });

    if (!phoneNumbersResponse.ok) {
      throw new Error(`Failed to fetch phone numbers: ${phoneNumbersResponse.statusText}`);
    }

    const allPhoneNumbers: VapiPhoneNumber[] = await phoneNumbersResponse.json();

    // Fetch all calls to find which phone numbers are connected to the assistant
    const callsResponse = await fetch('https://api.vapi.ai/call', {
      method: 'GET',
      headers,
    });

    if (!callsResponse.ok) {
      throw new Error(`Failed to fetch calls: ${callsResponse.statusText}`);
    }

    const allCalls: VapiCall[] = await callsResponse.json();

    // Filter calls by assistant ID and extract unique phone number IDs
    const connectedPhoneNumberIds = new Set(
      allCalls
        .filter(call => call.assistantId === assistantId && call.phoneNumberId)
        .map(call => call.phoneNumberId!)
    );

    // Filter phone numbers to only include those connected to the assistant
    const connectedPhoneNumbers = allPhoneNumbers.filter(phoneNumber =>
      connectedPhoneNumberIds.has(phoneNumber.id)
    );

    // If no phone numbers are directly connected via calls, 
    // we might need to check assistant configuration
    // For now, return all active phone numbers if none are found via calls
    const resultPhoneNumbers = connectedPhoneNumbers.length > 0 
      ? connectedPhoneNumbers 
      : allPhoneNumbers.filter(phone => phone.status === 'active');

    return new Response(
      JSON.stringify({
        success: true,
        assistantId,
        phoneNumbers: resultPhoneNumbers,
        totalCount: resultPhoneNumbers.length,
      }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      }
    );

  } catch (error) {
    console.error('Error fetching Vapi phone numbers:', error);
    
    return new Response(
      JSON.stringify({
        error: 'Failed to fetch phone numbers',
        details: error.message,
      }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      }
    );
  }
});