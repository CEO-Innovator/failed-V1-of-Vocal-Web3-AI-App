import { supabase } from './supabase';

/**
 * Vapi service for making API calls through Supabase Edge Functions
 * Why: Keeps API keys secure on server-side, provides live data
 * How: Uses Supabase Edge Functions as a proxy to Vapi API
 */

export interface VapiPhoneNumber {
  id: string;
  name: string;
  phoneNumber: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface VapiPhoneNumbersResponse {
  success: boolean;
  assistantId: string;
  phoneNumbers: VapiPhoneNumber[];
  totalCount: number;
}

/**
 * Fetches live phone numbers connected to a specific Vapi assistant
 * @param assistantId - The Vapi assistant ID to fetch phone numbers for
 * @returns Promise with phone numbers data or error
 */
export async function fetchVapiPhoneNumbers(assistantId: string): Promise<VapiPhoneNumbersResponse> {
  try {
    // Call the Supabase Edge Function with query parameters
    const { data, error } = await supabase.functions.invoke('vapi-phone-numbers', {
      body: { assistantId },
    });

    if (error) {
      throw new Error(`Supabase function error: ${error.message}`);
    }

    if (!data || !data.success) {
      throw new Error(data?.error || 'Failed to fetch phone numbers');
    }

    return data;
  } catch (error) {
    console.error('Error fetching Vapi phone numbers:', error);
    throw error;
  }
}

/**
 * Claims a Vocal Web3 agent by creating a call with the selected phone number
 * @param phoneNumberId - The phone number ID to use for the call
 * @param assistantId - The assistant ID to use for the call
 * @param customerNumber - The customer's phone number
 * @returns Promise with call creation result
 */
export async function claimVocalWeb3Agent(
  phoneNumberId: string,
  assistantId: string,
  customerNumber: string
): Promise<any> {
  try {
    const { data, error } = await supabase.functions.invoke('vapi-create-call', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        phoneNumberId,
        assistantId,
        customer: {
          number: customerNumber,
        },
      }),
    });

    if (error) {
      throw new Error(`Failed to create call: ${error.message}`);
    }

    return data;
  } catch (error) {
    console.error('Error claiming Vocal Web3 agent:', error);
    throw error;
  }
}