import React from 'react';
import { CheckCircle } from 'lucide-react';

export const AlphaPlan: React.FC = () => {
  return (
    <div className="bg-[#0A2540] rounded-2xl p-8">
      <h3 className="text-2xl font-bold text-white mb-4">Alpha Plan</h3>
      <p className="text-cyan-400 text-lg font-semibold mb-6">Coming Soon</p>
      <ul className="space-y-3 mb-8">
        <li className="flex items-start gap-3">
          <div className="bg-white rounded-lg p-1 flex-shrink-0 mt-0.5">
            <CheckCircle className="w-5 h-5 text-black" />
          </div>
          <span className="text-white">Everything in Beta, plus:</span>
        </li>
        <li className="flex items-start gap-3">
          <div className="bg-white rounded-lg p-1 flex-shrink-0 mt-0.5">
            <CheckCircle className="w-5 h-5 text-black" />
          </div>
          <span className="text-white block">Voice-first AI acts as middle man to leverage smart contracts powered by Safe Wallet Global, Other Well Known Smart Contract providers.</span>
        </li>
        <li className="flex items-start gap-3">
          <div className="bg-white rounded-lg p-1 flex-shrink-0 mt-0.5">
            <CheckCircle className="w-5 h-5 text-black" />
          </div>
          <span className="text-white">Up to $50/month in gas fees covered ($4 per transaction).</span>
        </li>
        <li className="flex items-start gap-3">
          <div className="bg-white rounded-lg p-1 flex-shrink-0 mt-0.5">
            <CheckCircle className="w-5 h-5 text-black" />
          </div>
          <span className="text-white">Aggressive gas for high success rate.</span>
        </li>
        <li className="flex items-start gap-3">
          <div className="bg-white rounded-lg p-1 flex-shrink-0 mt-0.5">
            <CheckCircle className="w-5 h-5 text-black" />
          </div>
          <span className="text-white">KYC required for higher limits.</span>
        </li>
      </ul>
    </div>
  );
};
