import React from 'react';

export const HowItWorks: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="text-3xl font-bold text-white mb-12 text-center">How It Works</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="text-center">
          <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-black font-bold text-xl">1</span>
          </div>
          <h3 className="text-xl font-semibold text-white mb-3">Sign Up</h3>
          <p className="text-white">Explore & test free trial solutions before committing to plan.</p>
          <p className="text-white">Choose from pay as you go or monthly plan.</p>
          <p className="text-white">Use your existing crypto to pay for the plan or pay as you go credits.</p>
        </div>
        <div className="text-center">
          <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-black font-bold text-xl">2</span>
          </div>
          <h3 className="text-xl font-semibold text-white mb-3">Connect Wallet</h3>
          <p className="text-white">Connect your private wallet such as MetaMask Wallet or Coinbase Wallet.</p>
        </div>
        <div className="text-center">
          <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-black font-bold text-xl">3</span>
          </div>
          <h3 className="text-xl font-semibold text-white mb-3">Call your Vocal Web3 AI</h3>
          <p className="text-white">Query about Real Time Web3 Insight or your Token Balance vs Total Balance.</p>
          <p className="text-white">Dive Deeper.</p>
          <p className="text-white">Become one of the First People on Earth that have been introduced to the Interface Less Web3 Era of Transacting powered by your Middle Man acting Voice-First AI sending your Voice Signature Request across to a Trusted Smart Contract Provider for Safe, Faster Execution.</p>
        </div>
      </div>
    </div>
  );
};
