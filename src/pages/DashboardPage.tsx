import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Phone, 
  ChevronDown, 
  Loader2, 
  AlertCircle 
} from 'lucide-react';
import { VapiExample } from '../components/VapiExample';
import { fetchVapiPhoneNumbers, VapiPhoneNumber } from '../services/vapi';

const statsData = [
  { title: 'Voice Commands', value: '2,345', change: '+12.5%', icon: Users, color: 'text-blue-400' },
  { title: 'CoinGecko Requests', value: '$45,678', change: '+8.2%', icon: DollarSign, color: 'text-green-400' },
  { title: 'Active Voice Sessions', value: '234', change: '+15.3%', icon: Activity, color: 'text-purple-400' },
  { title: 'Email Deliveries', value: '1,234', change: '+2.1%', icon: TrendingUp, color: 'text-orange-400' },
];

// Vocal Web3 Assistant ID
const VOCAL_WEB3_ASSISTANT_ID = 'ee02c034-0a36-4748-bc3c-233b874eee42';

export const DashboardPage: React.FC = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedPhoneNumber, setSelectedPhoneNumber] = useState<VapiPhoneNumber | null>(null);
  const [availablePhoneNumbers, setAvailablePhoneNumbers] = useState<VapiPhoneNumber[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * Fetch live phone numbers connected to the Vocal Web3 assistant
   * Why: Provides dynamic, real-time data instead of hardcoded values
   * How: Uses Supabase Edge Function to securely call Vapi API
   */
  useEffect(() => {
    const loadPhoneNumbers = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        const response = await fetchVapiPhoneNumbers(VOCAL_WEB3_ASSISTANT_ID);
        setAvailablePhoneNumbers(response.phoneNumbers);
        
        // Set default selection to first phone number (preferably Vocal Web3)
        const vocalWeb3Phone = response.phoneNumbers.find(phone => 
          phone.name.toLowerCase().includes('vocal web3')
        );
        setSelectedPhoneNumber(vocalWeb3Phone || response.phoneNumbers[0] || null);
        
      } catch (err) {
        console.error('Failed to load phone numbers:', err);
        setError(err instanceof Error ? err.message : 'Failed to load phone numbers');
      } finally {
        setIsLoading(false);
      }
    };

    loadPhoneNumbers();
  }, []);

  return (
    <div className="min-h-screen bg-primary-gradient px-4 py-8 font-montserrat">
      <div
        className="max-w-7xl mx-auto"
      >
        <div className="mb-8">
          <h1 className="text-xl sm:text-2xl font-montserrat font-600 text-white mb-2">
            Welcome to Your Voice-First Web3 Dashboard
          </h1>
          <p className="text-white/80 font-montserrat text-sm overflow-hidden">
            Monitor your voice-activated cryptocurrency requests.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {statsData.map((stat, index) => (
            <div
              key={index}
              className="bg-black/50 p-4 rounded-lg hover:bg-black/70 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <stat.icon className={`w-6 h-6 sm:w-8 sm:h-8 ${stat.color}`} />
                <span className="text-green-400 text-xs sm:text-sm font-montserrat font-500 overflow-hidden">
                  {stat.change}
                </span>
              </div>
            <h3 className="text-lg font-montserrat font-600 text-white mb-1">
                {stat.value}
            </h3>
              <p className="text-white/80 font-montserrat text-xs">{stat.title}</p>
            </div>
          ))}
        </div>

        {/* Chart Section */}
        <div className="grid gap-6 mb-6">
          <div
            className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20"
          >
            <div className="flex items-center mb-4">
              <BarChart3 className="w-6 h-6 text-vocal-white mr-2" />
              <h2 className="text-xl font-montserrat font-600 text-vocal-white">
                Voice-First Analytics Overview
              </h2>
            </div>
            <div className="h-32 bg-black/50 rounded-lg flex items-center justify-center">
              <p className="text-white/80 font-montserrat text-sm">Analytics Overview</p>
            </div>
          </div>

          <div
            className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20"
          >
            <div className="flex items-center mb-4">
              <TrendingUp className="w-6 h-6 text-vocal-white mr-2" />
              <h2 className="text-xl font-montserrat font-600 text-vocal-white">
                Voice-First Performance Metrics
              </h2>
            </div>
            <div className="space-y-2">
              {['Voice Recognition Accuracy', 'CoinGecko API Response Time', 'Email Delivery Success Rate', 'User Voice Satisfaction'].map((metric, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-white/80 font-montserrat text-sm">{metric}</span>
                  <div className="flex items-center">
                    <div className="w-20 bg-white/20 rounded-full h-2 mr-2">
                      <div 
                        className="bg-gradient-to-r from-green-400 to-blue-400 h-2 rounded-full"
                        style={{ width: `${93 + index * 2}%` }}
                      />
                    </div>
                    <span className="text-white text-xs font-montserrat font-500">
                      {93 + index * 2}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Vapi Integration Section */}
        <div
          className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10"
        >
          <h2 className="text-lg font-montserrat font-600 text-white mb-2">
            Claim Your Vocal Web3 Agent
          </h2>
          <button
            className="btn mb-4" // Using new vivid black button class
            onClick={() => { /* Integrate with Vapi claim if API exists; simulate for now */ alert('Claiming your Vocal Web3 AI Agents Phone Number...'); }}
          >
            Claim Your Vocal Web3 AI Agents Phone Number
          </button>
          
          {/* Phone Numbers Dropdown */}
          <div className="mt-4">
            <h3 className="text-base font-montserrat font-500 text-white mb-2">
              Select Phone Number:
              {isLoading && (
                <Loader2 className="inline w-4 h-4 ml-2 animate-spin text-blue-400" />
              )}
            </h3>
            
            {error && (
              <div className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-lg flex items-center">
                <AlertCircle className="w-5 h-5 text-red-400 mr-2" />
                <span className="text-white font-montserrat text-sm">{error}</span> // White text
              </div>
            )}
            
            {!isLoading && !error && availablePhoneNumbers.length === 0 && (
              <div className="mb-4 p-3 bg-yellow-500/20 border border-yellow-500/30 rounded-lg flex items-center">
                <AlertCircle className="w-5 h-5 text-yellow-400 mr-2" />
                <span className="text-white font-montserrat text-sm"> // White text
                  No phone numbers found for this assistant
                </span>
              </div>
            )}
            
            {selectedPhoneNumber && (
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  disabled={isLoading || availablePhoneNumbers.length === 0}
                  className="btn w-full text-left flex items-center justify-between disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div className="flex items-center">
                    <Phone className="w-5 h-5 text-blue-400 mr-3" />
                    <div>
                      <span className="font-500 text-white">{selectedPhoneNumber.phoneNumber}</span>
                      <span className="text-white/80 ml-2">({selectedPhoneNumber.name})</span>
                    </div>
                  </div>
                  <ChevronDown 
                    className={`w-5 h-5 text-white/80 transition-transform duration-200 ${
                      isDropdownOpen ? 'rotate-180' : ''
                    }`} 
                  />
                </button>
                
                {/* Dropdown Menu */}
                {isDropdownOpen && availablePhoneNumbers.length > 0 && (
                  <div
                    className="absolute top-full left-0 right-0 mt-2 bg-black/80 border border-gray-700 rounded-lg shadow-xl z-10 max-h-64 overflow-y-auto"
                  >
                    {availablePhoneNumbers.map((phoneNumber) => (
                      <button
                        key={phoneNumber.id}
                        onClick={() => {
                          setSelectedPhoneNumber(phoneNumber);
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full px-4 py-3 text-left text-white hover:bg-gray-900 transition-all duration-200 flex items-center ${
                          selectedPhoneNumber.id === phoneNumber.id ? 'bg-gray-900' : ''
                        }`}
                      >
                        <Phone className="w-4 h-4 text-blue-400 mr-3" />
                        <div>
                          <span className="text-white font-montserrat font-500">
                            {phoneNumber.phoneNumber}
                          </span>
                          <span className="text-white/80 ml-2 font-montserrat">
                            ({phoneNumber.name})
                          </span>
                          <div className="text-xs text-white font-montserrat">
                            {phoneNumber.status}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
            
            {/* Selected Phone Number Info */}
            {selectedPhoneNumber && (
              <div className="mt-4 p-3 bg-black/50 rounded-lg border border-gray-700">
                <h4 className="text-xs font-montserrat font-500 text-white/80 mb-1">
                  Currently Selected:
                </h4>
                <div className="flex items-center">
                  <Phone className="w-4 h-4 text-blue-400 mr-2" />
                  <span className="text-white font-montserrat font-500">
                    {selectedPhoneNumber.phoneNumber}
                  </span>
                  <span className="text-white/80 ml-2 font-montserrat">
                    - {selectedPhoneNumber.name}
                  </span>
                  <span className="ml-auto text-xs text-white font-montserrat">
                    {selectedPhoneNumber.status}
                  </span>
                </div>
                <div className="mt-1 text-xs text-white/60 font-montserrat">
                  Connected to Vocal Web3 Assistant (ID: {VOCAL_WEB3_ASSISTANT_ID})
                </div>
              </div>
            )}
          </div>
        </div>

        <VapiExample />
      </div>
    </div>
  );
};