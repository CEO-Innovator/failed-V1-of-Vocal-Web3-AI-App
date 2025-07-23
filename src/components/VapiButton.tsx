import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Phone, PhoneOff } from 'lucide-react';
import Vapi from '@vapi-ai/web';

interface VapiButtonProps {
  assistantId: string;
  className?: string;
}

export const VapiButton: React.FC<VapiButtonProps> = ({ assistantId, className = '' }) => {
  const [vapi, setVapi] = useState<Vapi | null>(null);
  const [isCallActive, setIsCallActive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const vapiInstance = new Vapi(import.meta.env.VITE_VAPI_PUBLIC_KEY);
    setVapi(vapiInstance);

    const handleCallStart = () => {
      setIsCallActive(true);
      setIsLoading(false);
      setError(null);
    };

    const handleCallEnd = () => {
      setIsCallActive(false);
      setIsLoading(false);
    };

    const handleError = (error: any) => {
      console.error('Vapi error:', error);
      setError('Call failed. Please try again.');
      setIsLoading(false);
      setIsCallActive(false);
    };

    vapiInstance.on('call-start', handleCallStart);
    vapiInstance.on('call-end', handleCallEnd);
    vapiInstance.on('error', handleError);

    return () => {
      vapiInstance.stop();
    };
  }, []);

  const startCall = async () => {
    if (!vapi || isLoading) return;

    setIsLoading(true);
    setError(null);

    try {
      await vapi.start(assistantId);
    } catch (err) {
      console.error('Failed to start call:', err);
      setError('Failed to start call. Please try again.');
      setIsLoading(false);
    }
  };

  const endCall = () => {
    if (!vapi) return;
    vapi.stop();
  };

  if (error) {
    return (
      <div className={`text-red-400 text-sm text-left ${className}`}>
        {error}
      </div>
    );
  }

  return (
    <button
      onClick={isCallActive ? endCall : startCall}
      disabled={isLoading}
      className={`
        flex items-center justify-center
        bg-green-400 hover:bg-green-500 
        text-black font-bold rounded-lg
        transition-all duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        text-left
        ${className}
      `}
      style={{padding: '15px'}}
    >
      {isLoading ? (
        <>
          <div className="animate-spin rounded-full h-5 w-5 border-2 border-black border-t-transparent mr-2" style={{padding: '5px'}} />
          <span>Connecting...</span>
        </>
      ) : isCallActive ? (
        <>
          <PhoneOff className="w-5 h-5 mr-2" style={{padding: '5px'}} />
          <span>End Call</span>
        </>
      ) : (
        <>
          <Phone className="w-5 h-5 mr-2" style={{padding: '5px'}} />
          <span>Start Voice Call</span>
        </>
      )}
    </button>
  );
};
