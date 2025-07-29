import React from 'react';
import { Gavel, AlertTriangle, Mic, Globe } from 'lucide-react';

export const SecurityResponsibility: React.FC = () => {
  return (
    <div className="section-wide">
      <h2 className="section-title">Security & Responsibility</h2>
      <div className="grid-responsive">
        <div className="card-responsive">
          <div className="flex items-start gap-3">
            <div className="icon rounded-lg flex-shrink-0">
              <Gavel className="w-6 h-6" />
            </div>
            <p className="section-text">We perform AML analysis on all wallets at sign-up to protect our community from high-risk activity.</p>
          </div>
        </div>
        <div className="card-responsive">
          <div className="flex items-start gap-3">
            <div className="icon rounded-lg flex-shrink-0">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <p className="section-text">We are working to develop systems where you'd get warned about Web3 scams you've been exposed to prevent you from becoming a scam victim.</p>
          </div>
        </div>
        <div className="card-responsive">
          <div className="flex items-start gap-3">
            <div className="icon rounded-lg flex-shrink-0">
              <Mic className="w-6 h-6" />
            </div>
            <p className="section-text">Be a responsible decision maker while we provide the security, the tools. Voice Request is your Signature which is irreversible.</p>
          </div>
        </div>
        <div className="card-responsive">
          <div className="flex items-start gap-3">
            <div className="icon rounded-lg flex-shrink-0">
              <Globe className="w-6 h-6" />
            </div>
            <p className="section-text">We actively monitor public wallet activity for legal compliance and will instantly ban any account suspected of criminal abuse.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
