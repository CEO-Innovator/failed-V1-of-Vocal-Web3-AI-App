import React from 'react';
import { VapiButton } from './VapiButton';

export const VapiExample: React.FC = () => {
  return (
    <div style={{padding: '15px'}}>
      <h2 className="text-2xl font-bold mb-2 text-left">Vapi Voice Assistant Example</h2>
      <p className="mb-4 text-left">Click the button below to start a voice conversation:</p>
      
      <VapiButton assistantId={import.meta.env.VITE_VAPI_ASSISTANT_ID || ''} />
      
      <div className="mt-5">
        <h3 className="text-xl font-semibold mb-2 text-left">How it works:</h3>
        <ol className="list-decimal text-left" style={{paddingLeft: '15px'}}>
          <li>Make sure you have set up your environment variables</li>
          <li>Click "Start Call" to begin the conversation</li>
          <li>Speak naturally with the assistant</li>
          <li>Click "End Call" when finished</li>
        </ol>
      </div>
    </div>
  );
};
