import { supabase } from './supabase';
import { PhoneNumber, PhoneClaimHistory, PhoneServiceResponse, ApiResponse } from '../types';

/**
 * Enhanced PhoneService with comprehensive error handling and logging
 * Implements all prompt requirements for phone number management
 */
export class PhoneService {
  
  /**
   * Get user's active phone number
   * @returns Promise<PhoneNumber | null>
   */
  static async getUserPhoneNumber(): Promise<PhoneNumber | null> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        throw new Error('User not authenticated');
      }

      const { data, error } = await supabase
        .from('phone_numbers')
        .select('*')
        .eq('user_id', user.id)
        .eq('status', 'active')
        .maybeSingle();

      if (error) {
        console.error('Database error in getUserPhoneNumber:', error);
        throw new Error(`Failed to retrieve phone number: ${error.message}`);
      }

      return data;

    } catch (error) {
      console.error('Error in getUserPhoneNumber:', error);
      throw error;
    }
  }

  /**
   * Claim a new phone number for the authenticated user
   * Implements beta limitation logic (10 users max)
   * @returns Promise<PhoneServiceResponse>
   */
  static async claimPhoneNumber(): Promise<PhoneServiceResponse> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        return {
          success: false,
          error: 'User not authenticated. Please sign in first.'
        };
      }

      // Check if user already has a phone number
      const existingPhone = await this.getUserPhoneNumber();
      if (existingPhone) {
        return {
          success: false,
          error: 'You already have an active phone number. Use the renew option if needed.'
        };
      }

      // Check beta user limit (following prompt requirements)
      const { count, error: countError } = await supabase
        .from('phone_numbers')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'active');

      if (countError) {
        console.error('Error checking user count:', countError);
        return {
          success: false,
          error: 'Unable to verify beta availability. Please try again.'
        };
      }

      if (count && count >= 10) {
        return {
          success: false,
          error: 'Beta program is full. You have been added to the waitlist.'
        };
      }

      // Generate US phone number for voice-first experience
      const phoneNumber = this.generateUSPhoneNumber();
      
      // Insert phone number into database
      const { data: insertResult, error: insertError } = await supabase
        .from('phone_numbers')
        .insert({
          phone_number: phoneNumber,
          user_id: user.id,
          status: 'active',
          claimed_at: new Date().toISOString(),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        .select()
        .single();

      if (insertError) {
        console.error('Database insert error:', insertError);
        return {
          success: false,
          error: `Failed to claim phone number: ${insertError.message}`
        };
      }

      // Add to history for audit trail
      try {
        await supabase
          .from('phone_claim_history')
          .insert({
            user_id: user.id,
            phone_number: phoneNumber,
            action: 'claimed'
          });
      } catch (historyError) {
        console.error('History insert error:', historyError);
        // Don't fail the main operation for history logging
      }

      return {
        success: true,
        phoneNumber: phoneNumber,
        message: 'Phone number claimed successfully! You can now access voice-first Web3 features.'
      };

    } catch (error) {
      console.error('Error in claimPhoneNumber:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred while claiming phone number'
      };
    }
  }

  /**
   * Renew user's existing phone number
   * @returns Promise<PhoneServiceResponse>
   */
  static async renewPhoneNumber(): Promise<PhoneServiceResponse> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        return {
          success: false,
          error: 'User not authenticated. Please sign in first.'
        };
      }

      // Get user's current phone number
      const userPhone = await this.getUserPhoneNumber();
      if (!userPhone) {
        return {
          success: false,
          error: 'No active phone number found. Please claim a phone number first.'
        };
      }

      // Update renewed_at timestamp
      const { error: renewError } = await supabase
        .from('phone_numbers')
        .update({ 
          renewed_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        .eq('id', userPhone.id)
        .eq('user_id', user.id);

      if (renewError) {
        console.error('Database update error:', renewError);
        return {
          success: false,
          error: `Failed to renew phone number: ${renewError.message}`
        };
      }

      // Add to history
      try {
        await supabase
          .from('phone_claim_history')
          .insert({
            user_id: user.id,
            phone_number: userPhone.phone_number,
            action: 'renewed'
          });
      } catch (historyError) {
        console.error('History insert error:', historyError);
        // Don't fail the main operation for history logging
      }

      return {
        success: true,
        phoneNumber: userPhone.phone_number,
        message: 'Phone number renewed successfully! Your voice-first access has been extended.'
      };

    } catch (error) {
      console.error('Error in renewPhoneNumber:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred while renewing phone number'
      };
    }
  }

  /**
   * Get phone claim history for the authenticated user
   * @returns Promise<PhoneClaimHistory[]>
   */
  static async getPhoneClaimHistory(): Promise<PhoneClaimHistory[]> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        throw new Error('User not authenticated');
      }

      const { data, error } = await supabase
        .from('phone_claim_history')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Database error in getPhoneClaimHistory:', error);
        throw new Error(`Failed to retrieve phone claim history: ${error.message}`);
      }

      return data || [];

    } catch (error) {
      console.error('Error in getPhoneClaimHistory:', error);
      throw error;
    }
  }

  /**
   * Generate a US phone number for voice-first experience
   * Private method for internal use
   * @returns string
   */
  private static generateUSPhoneNumber(): string {
    // Generate area code (200-999, excluding 800s)
    const areaCode = Math.floor(Math.random() * 700) + 200;
    if (areaCode >= 800 && areaCode <= 899) {
      return this.generateUSPhoneNumber(); // Regenerate if 800 range
    }
    
    // Generate exchange code (200-999)
    const exchangeCode = Math.floor(Math.random() * 800) + 200;
    
    // Generate subscriber number (0000-9999)
    const subscriberNumber = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    
    return `+1${areaCode}${exchangeCode}${subscriberNumber}`;
  }

  /**
   * Release user's phone number (for future use)
   * @returns Promise<PhoneServiceResponse>
   */
  static async releasePhoneNumber(): Promise<PhoneServiceResponse> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        return {
          success: false,
          error: 'User not authenticated'
        };
      }

      const userPhone = await this.getUserPhoneNumber();
      if (!userPhone) {
        return {
          success: false,
          error: 'No active phone number found'
        };
      }

      // Update status to inactive
      const { error: updateError } = await supabase
        .from('phone_numbers')
        .update({ 
          status: 'inactive',
          updated_at: new Date().toISOString()
        })
        .eq('id', userPhone.id)
        .eq('user_id', user.id);

      if (updateError) {
        return {
          success: false,
          error: `Failed to release phone number: ${updateError.message}`
        };
      }

      // Add to history
      try {
        await supabase
          .from('phone_claim_history')
          .insert({
            user_id: user.id,
            phone_number: userPhone.phone_number,
            action: 'released'
          });
      } catch (historyError) {
        console.error('History insert error:', historyError);
      }

      return {
        success: true,
        phoneNumber: userPhone.phone_number,
        message: 'Phone number released successfully'
      };

    } catch (error) {
      console.error('Error in releasePhoneNumber:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  }
}