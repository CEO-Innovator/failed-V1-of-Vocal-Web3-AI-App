import React from 'react';

export const HowItWorks: React.FC = () => {
  return (
    <div className="section-wide">
      <h2 className="section-title">How It Works</h2>
      <div className="grid-responsive">
        <div className="card-responsive text-center">
          <div className="icon w-16 h-16 rounded-full mx-auto mb-4">
            <span className="font-bold">1</span>
          </div>
          <h3 className="title-subtitle mb-4">Sign Up</h3>
          <p className="section-text mb-3">Explore & test free trial solutions before committing to plan.</p>
          <p className="section-text mb-3">Choose from pay as you go or monthly plan.</p>
          <p className="section-text">Use your existing crypto to pay for the plan or pay as you go credits.</p>
        </div>
        <div className="card-responsive text-center">
          <div className="icon w-16 h-16 rounded-full mx-auto mb-4">
            <span className="font-bold">2</span>
          </div>
          <h3 className="title-subtitle mb-4">Connect Wallet</h3>
          <p className="section-text">Connect your private wallet such as MetaMask Wallet or Coinbase Wallet.</p>
        </div>
        <div className="card-responsive text-center">
          <div className="icon w-16 h-16 rounded-full mx-auto mb-4">
            <span className="font-bold">3</span>
          </div>
          <h3 className="title-subtitle mb-4">Call your Vocal Web3 AI</h3>
          <p className="section-text mb-3">Query about Real Time Web3 Insight or your Token Balance vs Total Balance.</p>
          <p className="text-cyan mb-3">Dive Deeper.</p>
          <p className="section-text">Become one of the First People on Earth that have been introduced to the Interface Less Web3 Era of Transacting powered by your Middle Man acting Voice-First AI sending your Voice Signature Request across to a Trusted Smart Contract Provider for Safe, Faster Execution.</p>
        </div>
      </div>
    </div>
  );
};
