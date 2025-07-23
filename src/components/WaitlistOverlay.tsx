import React, { useState } from 'react';
import { X, Mail, Phone, DollarSign, CheckCircle } from 'lucide-react';
import { supabase } from '../services/supabase';

interface WaitlistOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WaitlistOverlay: React.FC<WaitlistOverlayProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    monthlyPayment: ''
  });
  const [customAmount, setCustomAmount] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const paymentOptions = [
    { value: '50', label: '$50 USD' },
    { value: '100', label: '$100 USD' },
    { value: '140', label: '$140 USD' },
    { value: '500', label: '$500 USD' },
    { value: 'custom', label: 'Custom Amount' }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handlePaymentChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      monthlyPayment: value
    }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      // Validate form
      if (!formData.email || !formData.phone || !formData.monthlyPayment) {
        throw new Error('Please fill in all fields');
      }

      // Prepare data for submission
      const finalAmount = formData.monthlyPayment === 'custom' ? customAmount : formData.monthlyPayment;
      
      if (formData.monthlyPayment === 'custom' && !customAmount) {
        throw new Error('Please enter a custom amount');
      }

      const waitlistData = {
        email: formData.email,
        phone: formData.phone,
        monthly_payment: finalAmount,
        created_at: new Date().toISOString(),
        early_access_friday: true
      };

      // Insert into Supabase
      const { error: supabaseError } = await supabase
        .from('waitlist')
        .insert([waitlistData]);

      if (supabaseError) {
        throw supabaseError;
      }

      setIsSubmitted(true);
      
      // Auto close after 3 seconds
      setTimeout(() => {
        onClose();
        setIsSubmitted(false);
        setFormData({ email: '', phone: '', monthlyPayment: '' });
        setCustomAmount('');
      }, 3000);

    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#181C2F] border border-green-400/30 rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-green-400/20" style={{padding: '15px'}}>
          <h2 className="text-2xl font-bold text-white text-left">
            🎉 Early Access Waitlist
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
            style={{padding: '5px'}}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div style={{padding: '15px'}}>
          {isSubmitted ? (
            <div className="text-left py-8">
              <CheckCircle className="w-16 h-16 text-green-400 mb-4" style={{padding: '5px'}} />
              <h3 className="text-xl font-bold text-white mb-2 text-left">
                Welcome to the Waitlist! 🚀
              </h3>
              <p className="text-gray-300 text-left">
                You're all set for early access this Friday!
              </p>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-2 text-left">
                  Get Early Access This Friday! 🗓️
                </h3>
                <p className="text-gray-300 text-sm text-left">
                  Join our exclusive early access program. Cancel anytime, no commitments.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Email Field */}
                <div>
                  <label className="block text-sm font-medium text-white mb-2 text-left">
                    <Mail className="w-4 h-4 inline mr-2" style={{padding: '5px'}} />
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-black/50 border border-green-400/30 rounded-lg text-white placeholder-gray-400 focus:border-green-400 focus:outline-none transition-colors text-left"
                    style={{padding: '15px'}}
                    placeholder="your@email.com"
                    required
                  />
                </div>

                {/* Phone Field */}
                <div>
                  <label className="block text-sm font-medium text-white mb-2 text-left">
                    <Phone className="w-4 h-4 inline mr-2" style={{padding: '5px'}} />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-black/50 border border-green-400/30 rounded-lg text-white placeholder-gray-400 focus:border-green-400 focus:outline-none transition-colors text-left"
                    style={{padding: '15px'}}
                    placeholder="+1 (555) 123-4567"
                    required
                  />
                </div>

                {/* Payment Options */}
                <div>
                  <label className="block text-sm font-medium text-white mb-3 text-left">
                    <DollarSign className="w-4 h-4 inline mr-2" style={{padding: '5px'}} />
                    How much would you pay monthly for early access?
                  </label>
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    {paymentOptions.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => handlePaymentChange(option.value)}
                        className={`rounded-lg border transition-all text-sm font-medium text-left ${
                          formData.monthlyPayment === option.value
                            ? 'border-green-400 bg-green-400/10 text-green-400'
                            : 'border-gray-600 bg-black/30 text-gray-300 hover:border-green-400/50'
                        }`}
                        style={{padding: '15px'}}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>

                  {/* Custom Amount Input */}
                  {formData.monthlyPayment === 'custom' && (
                    <input
                      type="number"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      className="w-full bg-black/50 border border-green-400/30 rounded-lg text-white placeholder-gray-400 focus:border-green-400 focus:outline-none transition-colors text-left"
                      style={{padding: '15px'}}
                      placeholder="Enter amount in USD"
                      min="1"
                      required
                    />
                  )}
                </div>

                {/* Error Message */}
                {error && (
                  <div className="text-red-400 text-sm text-left">
                    {error}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-green-400 text-black rounded-lg font-bold hover:bg-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-left"
                  style={{padding: '15px'}}
                >
                  {isSubmitting ? 'Joining...' : 'Join Early Access Waitlist'}
                </button>

                {/* Terms */}
                <p className="text-xs text-gray-400 text-left">
                  By joining, you agree to receive updates about our early access program. 
                  You can unsubscribe at any time.
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};