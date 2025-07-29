import React from 'react';
import { CheckCircle } from 'lucide-react';

export const BetaPlan: React.FC = () => {
  return (
    <div className="card-responsive relative">
      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
        <span className="bg-cyan-500 text-black px-3 py-1 rounded-full font-semibold text-sm whitespace-nowrap">
          Elegant Web3 Deal
        </span>
      </div>
      <h3 className="title-subtitle mt-4">Beta Plan</h3>
      <p className="text-cyan font-semibold mb-6">$50/month</p>
      <ul className="space-y-3 mb-8">
        <li className="flex items-start gap-3">
          <div className="icon rounded-lg flex-shrink-0">
            <CheckCircle className="w-5 h-5" />
          </div>
          <span className="section-text">Includes a free dedicated phone number.</span>
        </li>
        <li className="flex items-start gap-3">
          <div className="icon rounded-lg flex-shrink-0">
            <CheckCircle className="w-5 h-5" />
          </div>
          <span className="section-text">Includes 100 minutes of free calls per month.</span>
        </li>
        <li className="flex items-start gap-3">
          <div className="icon rounded-lg flex-shrink-0">
            <CheckCircle className="w-5 h-5" />
          </div>
          <span className="section-text">Additional minutes at $0.25 per minute.</span>
        </li>
        <li className="flex items-start gap-3">
          <div className="icon rounded-lg flex-shrink-0">
            <CheckCircle className="w-5 h-5" />
          </div>
          <span className="section-text">Higher Call limits per day to use Vocal Web3 AI researcher.</span>
        </li>
        <li className="flex items-start gap-3">
          <div className="icon rounded-lg flex-shrink-0">
            <CheckCircle className="w-5 h-5" />
          </div>
          <span className="section-text">Connect & chat to transact with your MetaMask Wallet, powered by AI.</span>
        </li>
      </ul>
      <div className="flex justify-center">
        <button>
          Sign up for free now
        </button>
      </div>
    </div>
  );
};
