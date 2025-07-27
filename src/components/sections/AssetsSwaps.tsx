import React from 'react';
import { DollarSign, TrendingUp, Zap, Clock, Phone, Shield } from 'lucide-react';
import { FeatureItem } from './features/FeatureItem';

export const AssetsSwaps: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="bg-[#0A2540] rounded-xl p-8">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Assets & Swaps</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="space-y-4">
            <FeatureItem 
              icon={<DollarSign className="w-6 h-6 text-black" />} 
              title="Government-Backed Stablecoins" 
              description="We are ready for government-backed USD stablecoins." 
            />
            <FeatureItem 
              icon={<TrendingUp className="w-6 h-6 text-black" />} 
              title="Lower Volatility" 
              description="We encourage storing and transacting in stablecoins for lower volatility." 
            />
          </div>
          <div className="space-y-4">
            <FeatureItem 
              icon={<Zap className="w-6 h-6 text-black" />} 
              title="Fast Token Swaps" 
              description="You are free to use our AI to swap your existing tokens with speed." 
            />
            <FeatureItem 
              icon={<Clock className="w-6 h-6 text-black" />} 
              title="Transaction Automations" 
              description="Set up transaction automations from within the interface (coming soon)." 
            />
          </div>
          <div className="space-y-4">
            <FeatureItem 
              icon={<Phone className="w-6 h-6 text-black" />} 
              title="Voice-First" 
              description="Interface-less trading." 
            />
            <FeatureItem 
              icon={<Shield className="w-6 h-6 text-black" />} 
              title="Non-Custodial" 
              description="Your Crypto remains in your existing private wallet we are just providers of the Bridge Between Voice-First AI Technology & Web3 Transacting" 
            />
          </div>
        </div>
      </div>
    </div>
  );
};
