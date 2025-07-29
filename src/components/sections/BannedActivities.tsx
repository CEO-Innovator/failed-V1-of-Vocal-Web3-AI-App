import React from 'react';
import { Ban, Target } from 'lucide-react';

export const BannedActivities: React.FC = () => {
  return (
    <div className="section-wide">
      <h2 className="section-title">Banned Activities & Our Mission</h2>
      <div className="grid-responsive">
        <div className="card-responsive">
          <div className="flex items-center gap-3 mb-6">
            <div className="icon rounded-lg">
              <Ban className="w-8 h-8" />
            </div>
            <h3 className="title-subtitle">Banned Activities</h3>
          </div>
          <p className="section-text">
            We've banned the use of our services for high-risk activities like <span className="text-cyan font-semibold">Interest-based DeFi protocols</span>, <span className="text-cyan font-semibold">NFT trading</span>, and <span className="text-cyan font-semibold">signal trading</span>.</p>
        </div>
        <div className="card-responsive">
          <div className="flex items-center gap-3 mb-6">
            <div className="icon rounded-lg">
              <Target className="w-8 h-8" />
            </div>
            <h3 className="title-subtitle">Our Mission</h3>
          </div>
          <p className="section-text">
            Our Focus is on serious stable decision makers demographic with no financial Gambling intentions, who value secure, faster assets access with the intentions of day to day transacting via our upcoming Web3 Debit Cards in physical locations around the World as well as Long Term Token holders that are in need of faster assets management in case of Emergency scenarios.<br />
We don't encourage or provide high risk financial advices
          </p>
        </div>
      </div>
    </div>
  );
};
