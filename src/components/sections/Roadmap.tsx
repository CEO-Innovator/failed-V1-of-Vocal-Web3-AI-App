import React from 'react';
import { Wallet, Rocket, Settings, CreditCard } from 'lucide-react';

export const Roadmap: React.FC = () => {
  return (
    <div className="section-wide">
      <h2 className="section-title">Development Roadmap</h2>
      <div className="grid-responsive">
        <div className="card-responsive">
          <div className="icon w-12 h-12 mb-4">
            <Wallet className="w-8 h-8" />
          </div>
          <h3 className="title-subtitle">Beta V2 Released</h3>
          <p className="text-cyan font-semibold mb-2">July 26th, 2025</p>
          <p className="section-text">Connect, Chat with your AI Metamask Wallet.</p>
          <p className="section-text">Alpha V1 Early Access Waitlist opens.</p>
        </div>
        <div className="card-responsive">
          <div className="icon w-12 h-12 mb-4">
            <Rocket className="w-8 h-8" />
          </div>
          <h3 className="title-subtitle">Alpha V1 Launch</h3>
          <p className="text-cyan font-semibold mb-2">August 1st, 2025</p>
          <p className="section-text">The Premiere of The World's only Voice-First Web3 AI Banking.</p>
        </div>
        <div className="card-responsive">
          <div className="icon w-12 h-12 mb-4">
            <Settings className="w-8 h-8" />
          </div>
          <h3 className="title-subtitle">Automations</h3>
          <p className="text-cyan font-semibold mb-2">August 8th, 2025</p>
          <p className="section-text">For Beta & Alpha Plans.</p>
        </div>
        <div className="card-responsive">
          <div className="icon w-12 h-12 mb-4">
            <CreditCard className="w-8 h-8" />
          </div>
          <h3 className="title-subtitle">Pay with your Crypto Anywhere via Stable Coin powered Visa Debit Cards</h3>
          <p className="text-cyan font-semibold mb-2">August 15th, 2025</p>
          <p className="section-text">Coming to both Beta & Alpha Plans.</p>
        </div>
        
      </div>
    </div>
  );
};
