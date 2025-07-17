import React from 'react';
import { VapiButton } from './VapiButton';

export const VapiExample: React.FC = () => {
  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold mb-2">Vapi Voice Assistant Example</h2>
      <p className="mb-4">Click the button below to start a voice conversation:</p>
      
      <VapiButton />
      
      <div className="mt-5">
        <h3 className="text-xl font-semibold mb-2">How it works:</h3>
        <ol className="list-decimal pl-5">
          <li>Make sure you have set up your environment variables</li>
          <li>Click "Start Call" to begin the conversation</li>
          <li>Speak naturally with the assistant</li>
          <li>Click "End Call" when finished</li>
        </ol>
      </div>
    </div>
  );
};
