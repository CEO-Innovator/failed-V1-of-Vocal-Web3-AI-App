import React from 'react';
import { CheckCircle } from 'lucide-react';

export const AlphaPlan: React.FC = () => {
  return (
    <div className="card-responsive">
      <h3 className="title-subtitle">Alpha Plan</h3>
      <p className="text-cyan font-semibold mb-6">Coming Soon</p>
      <ul className="space-y-3 mb-8">
        <li className="flex items-start gap-3">
          <div className="icon rounded-lg flex-shrink-0">
            <CheckCircle className="w-5 h-5" />
          </div>
          <span className="section-text">Everything in Beta, plus:</span>
        </li>
        <li className="flex items-start gap-3">
          <div className="icon rounded-lg flex-shrink-0">
            <CheckCircle className="w-5 h-5" />
          </div>
          <span className="section-text">Voice-first AI acts as middle man to leverage smart contracts powered by Safe Wallet Global, Other Well Known Smart Contract providers.</span>
        </li>
        <li className="flex items-start gap-3">
          <div className="icon rounded-lg flex-shrink-0">
            <CheckCircle className="w-5 h-5" />
          </div>
          <span className="section-text">Up to $50/month in gas fees covered ($4 per transaction).</span>
        </li>
        <li className="flex items-start gap-3">
          <div className="icon rounded-lg flex-shrink-0">
            <CheckCircle className="w-5 h-5" />
          </div>
          <span className="section-text">Aggressive gas for high success rate.</span>
        </li>
        <li className="flex items-start gap-3">
          <div className="icon rounded-lg flex-shrink-0">
            <CheckCircle className="w-5 h-5" />
          </div>
          <span className="section-text">KYC required for higher limits.</span>
        </li>
      </ul>
    </div>
  );
};
