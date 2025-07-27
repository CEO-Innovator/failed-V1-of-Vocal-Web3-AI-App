import React from 'react';
import { Gavel, AlertTriangle, Mic, Globe } from 'lucide-react';

export const SecurityResponsibility: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="text-3xl font-bold text-white mb-12 text-center">Security & Responsibility</h2>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-[#0A2540] rounded-xl p-6" style={{fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', maxWidth: 'clamp(300px, 50vw, 600px)', margin: '0 auto'}}>
          <div className="flex items-start gap-3">
            <div className="bg-white rounded-lg p-2 flex-shrink-0 mt-1">
              <Gavel className="w-6 h-6 text-black" />
            </div>
            <p className="text-white">We perform AML analysis on all wallets at sign-up to protect our community from high-risk activity.</p>
          </div>
        </div>
        <div className="bg-[#0A2540] rounded-xl p-6" style={{fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', maxWidth: 'clamp(300px, 50vw, 600px)', margin: '0 auto'}}>
          <div className="flex items-start gap-3">
            <div className="bg-white rounded-lg p-2 flex-shrink-0 mt-1">
              <AlertTriangle className="w-6 h-6 text-black" />
            </div>
            <p className="text-white">We are working to develop systems where you'd get warned about Web3 scams you've been exposed to prevent you from becoming a scam victim.</p>
          </div>
        </div>
        <div className="bg-[#0A2540] rounded-xl p-6" style={{fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', maxWidth: 'clamp(300px, 50vw, 600px)', margin: '0 auto'}}>
          <div className="flex items-start gap-3">
            <div className="bg-white rounded-lg p-2 flex-shrink-0 mt-1">
              <Mic className="w-6 h-6 text-black" />
            </div>
            <p className="text-white">Be a responsible decision maker while we provide the security, the tools. Voice Request is your Signature which is irreversible.</p>
          </div>
        </div>
        <div className="bg-[#0A2540] rounded-xl p-6" style={{fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', maxWidth: 'clamp(300px, 50vw, 600px)', margin: '0 auto'}}>
          <div className="flex items-start gap-3">
            <div className="bg-white rounded-lg p-2 flex-shrink-0 mt-1">
              <Globe className="w-6 h-6 text-black" />
            </div>
            <p className="text-white">We actively monitor public wallet activity for legal compliance and will instantly ban any account suspected of criminal abuse.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
