import React from 'react';
import { Wallet, Rocket, Settings, CreditCard, User } from 'lucide-react';

export const Roadmap: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="text-3xl font-bold text-white mb-12 text-center">Web3 Innovation Road Map</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="bg-[#0A2540] rounded-xl p-6">
          <div className="bg-white rounded-lg p-2 w-12 h-12 flex items-center justify-center mb-4">
            <Wallet className="w-8 h-8 text-black" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Beta V2 Released</h3>
          <p className="text-cyan-400 font-semibold mb-2">July 26th, 2025</p>
          <p className="text-white">Connect, Chat with your AI Metamask Wallet.</p>
          <p className="text-white">Alpha V1 Early Access Waitlist opens.</p>
        </div>
        <div className="bg-[#0A2540] rounded-xl p-6">
          <div className="bg-white rounded-lg p-2 w-12 h-12 flex items-center justify-center mb-4">
            <Rocket className="w-8 h-8 text-black" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Alpha V1 Launch</h3>
          <p className="text-cyan-400 font-semibold mb-2">August 1st, 2025</p>
          <p className="text-white">The Premiere of The World's only Voice-First Web3 AI Banking.</p>
        </div>
        <div className="bg-[#0A2540] rounded-xl p-6">
          <div className="bg-white rounded-lg p-2 w-12 h-12 flex items-center justify-center mb-4">
            <Settings className="w-8 h-8 text-black" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Automations</h3>
          <p className="text-cyan-400 font-semibold mb-2">August 8th, 2025</p>
          <p className="text-white">For Beta & Alpha Plans.</p>
        </div>
        <div className="bg-[#0A2540] rounded-xl p-6">
          <div className="bg-white rounded-lg p-2 w-12 h-12 flex items-center justify-center mb-4">
            <CreditCard className="w-8 h-8 text-black" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Pay with your Crypto Anywhere via Stable Coin powered Visa Debit Cards</h3>
          <p className="text-cyan-400 font-semibold mb-2">August 15th, 2025</p>
          <p className="text-white">Coming to both Beta & Alpha Plans.</p>
        </div>
        
      </div>
    </div>
  );
};
