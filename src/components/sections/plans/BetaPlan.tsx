import React from 'react';
import { CheckCircle } from 'lucide-react';

export const BetaPlan: React.FC = () => {
  return (
    <div className="bg-[#0A2540] rounded-2xl p-8 relative">
      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
        <span className="bg-white text-black px-4 py-2 rounded-full text-sm font-semibold">
          Elegant Web3 Deal
        </span>
      </div>
      <h3 className="text-2xl font-bold text-white mb-4">Beta Plan</h3>
      <p className="text-cyan-400 text-lg font-semibold mb-6">$50/month</p>
      <ul className="space-y-3 text-gray-300 mb-8">
        <li className="flex items-center">
          <div className="bg-white rounded-lg p-1 flex-shrink-0 mr-3">
            <CheckCircle className="w-5 h-5 text-black" />
          </div>
          Includes a free dedicated phone number.
        </li>
        <li className="flex items-center">
          <div className="bg-white rounded-lg p-1 flex-shrink-0 mr-3">
            <CheckCircle className="w-5 h-5 text-black" />
          </div>
          Includes 100 minutes of free calls per month.
        </li>
        <li className="flex items-center">
          <div className="bg-white rounded-lg p-1 flex-shrink-0 mr-3">
            <CheckCircle className="w-5 h-5 text-black" />
          </div>
          Additional minutes at $0.25 per minute.
        </li>
        <li className="flex items-center">
          <div className="bg-white rounded-lg p-1 flex-shrink-0 mr-3">
            <CheckCircle className="w-5 h-5 text-black" />
          </div>
          Higher Call limits per day to use Vocal Web3 AI researcher.
        </li>
        <li className="flex items-center">
          <div className="bg-white rounded-lg p-1 flex-shrink-0 mr-3">
            <CheckCircle className="w-5 h-5 text-black" />
          </div>
          Connect & chat to transact with your MetaMask Wallet, powered by AI.
        </li>
      </ul>
      <div className="flex justify-center">
        <button 
          className="bg-white hover:bg-gray-100 text-black rounded-lg px-6 py-3 font-bold transition-all duration-200 inline-flex items-center justify-center"
        >
          Sign up for free now
        </button>
      </div>
    </div>
  );
};
