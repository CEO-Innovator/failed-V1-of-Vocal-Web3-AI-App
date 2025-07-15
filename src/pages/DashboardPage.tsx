import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Users, DollarSign, Activity, Phone, Mail, PhoneCall, RefreshCw } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { PhoneService } from '../services/phoneService';

const statsData = [
  { title: 'Voice Commands', value: '2,345', change: '+12.5%', icon: Users, color: 'text-blue-400' },
  { title: 'CoinGecko Requests', value: '$45,678', change: '+8.2%', icon: DollarSign, color: 'text-green-400' },
  { title: 'Active Voice Sessions', value: '234', change: '+15.3%', icon: Activity, color: 'text-purple-400' },
  { title: 'Email Deliveries', value: '1,234', change: '+2.1%', icon: TrendingUp, color: 'text-orange-400' },
];

export const DashboardPage: React.FC = () => {
  const { user, phoneNumber, loadPhoneNumber } = useAuth();
  const [claimingPhone, setClaimingPhone] = useState(false);
  const [renewingPhone, setRenewingPhone] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  const [phoneSuccess, setPhoneSuccess] = useState('');

  const handleClaimPhone = async () => {
    setClaimingPhone(true);
    setPhoneError('');
    setPhoneSuccess('');

    try {
      const result = await PhoneService.claimPhoneNumber();
      if (result.success) {
        setPhoneSuccess(result.message || 'Phone number claimed successfully!');
        await loadPhoneNumber();
      } else {
        setPhoneError(result.error || 'Failed to claim phone number');
      }
    } catch (error) {
      setPhoneError(error instanceof Error ? error.message : 'Failed to claim phone number');
    } finally {
      setClaimingPhone(false);
    }
  };

  const handleRenewPhone = async () => {
    setRenewingPhone(true);
    setPhoneError('');
    setPhoneSuccess('');

    try {
      const result = await PhoneService.renewPhoneNumber();
      if (result.success) {
        setPhoneSuccess(result.message || 'Phone number renewed successfully!');
        await loadPhoneNumber();
      } else {
        setPhoneError(result.error || 'Failed to renew phone number');
      }
    } catch (error) {
      setPhoneError(error instanceof Error ? error.message : 'Failed to renew phone number');
    } finally {
      setRenewingPhone(false);
    }
  };

  useEffect(() => {
    if (user) {
      loadPhoneNumber();
    }
  }, [user, loadPhoneNumber]);

  return (
    <div className="px-8 py-12 font-montserrat">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-montserrat font-600 text-vocal-white mb-2">
            Welcome to Your Voice-First Web3 Dashboard
          </h1>
          <p className="text-vocal-white/80 font-montserrat text-base sm:text-lg overflow-hidden">
            Monitor your voice-activated cryptocurrency requests and manage your dedicated phone number.
          </p>
        </div>

        {/* Phone Number Management */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20 mb-8"
        >
          <div className="flex items-center mb-6">
            <PhoneCall className="w-4 h-4 sm:w-6 sm:h-6 text-white mr-3" />
            <h2 className="text-xl sm:text-2xl font-montserrat font-600 text-vocal-white">
              Your Voice-First Phone Number
            </h2>
          </div>

          {phoneError && (
            <div className="bg-vocal-warning/20 border border-vocal-warning/50 rounded-lg p-4 mb-4">
              <p className="text-vocal-warning font-montserrat text-xs sm:text-sm overflow-hidden">{phoneError}</p>
            </div>
          )}

          {phoneSuccess && (
            <div className="bg-green-500/20 border border-green-500/50 rounded-lg p-4 mb-4">
              <p className="text-green-200 font-montserrat text-xs sm:text-sm overflow-hidden">{phoneSuccess}</p>
            </div>
          )}

          {phoneNumber ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-vocal-white font-montserrat text-base sm:text-lg font-600">
                    {phoneNumber.phone_number}
                  </p>
                  <p className="text-vocal-white/80 font-montserrat text-xs sm:text-sm overflow-hidden">
                    Claimed: {new Date(phoneNumber.claimed_at).toLocaleDateString()}
                  </p>
                  {phoneNumber.renewed_at && (
                    <p className="text-vocal-white/80 font-montserrat text-xs sm:text-sm overflow-hidden">
                      Last Renewed: {new Date(phoneNumber.renewed_at).toLocaleDateString()}
                    </p>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <span className="px-3 py-1 bg-green-500/20 text-green-200 rounded-full text-sm font-montserrat">
                    Active
                  </span>
                  <button
                    onClick={handleRenewPhone}
                    disabled={renewingPhone}
                    className="flex items-center space-x-2 bg-white/20 hover:bg-white/30 text-vocal-white px-4 py-2 rounded-lg font-montserrat font-500 transition-colors disabled:opacity-50"
                  >
                    <RefreshCw className={`w-4 h-4 ${renewingPhone ? 'animate-spin' : ''}`} />
                    <span>{renewingPhone ? 'Renewing...' : 'Renew'}</span>
                  </button>
                </div>
              </div>
              
              <div className="bg-vocal-warning/10 border border-vocal-warning/30 rounded-lg p-4">
                <p className="text-vocal-warning font-montserrat text-xs sm:text-sm font-500 mb-2 overflow-hidden">
                  How to Use Your Voice-First Number:
                </p>
                <ul className="text-vocal-white/80 font-montserrat text-xs sm:text-sm space-y-1 overflow-hidden">
                  <li>• Call {phoneNumber.phone_number} to access voice commands</li>
                  <li>• Ask for real-time cryptocurrency data</li>
                  <li>• Receive instant email reports</li>
                  <li>• Experience human-like AI conversations</li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="text-center space-y-4">
              <div className="mb-4">
                <Phone className="w-16 h-16 text-vocal-white/40 mx-auto mb-4" />
                <p className="text-vocal-white/80 font-montserrat mb-2">
                  Claim your dedicated US phone number for voice-first Web3 experience
                </p>
                <p className="text-vocal-white/60 font-montserrat text-sm">
                  Get instant access to voice-activated cryptocurrency data
                </p>
              </div>
              
              <button
                onClick={handleClaimPhone}
                disabled={claimingPhone}
                className="bg-vocal-black text-vocal-white px-8 py-4 rounded-lg font-montserrat font-500 text-lg hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 mx-auto"
              >
                <PhoneCall className={`w-5 h-5 ${claimingPhone ? 'animate-pulse' : ''}`} />
                <span>{claimingPhone ? 'Claiming Phone Number...' : 'Claim Phone Number'}</span>
              </button>
            </div>
          )}
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statsData.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <stat.icon className={`w-6 h-6 sm:w-8 sm:h-8 ${stat.color}`} />
                <span className="text-green-400 text-xs sm:text-sm font-montserrat font-500 overflow-hidden">
                  {stat.change}
                </span>
              </div>
            <h3 className="text-xl sm:text-2xl font-montserrat font-600 text-vocal-white mb-1">
                {stat.value}
            </h3>
              <p className="text-vocal-white/80 font-montserrat text-sm">{stat.title}</p>
            </motion.div>
          ))}
        </div>

        {/* Chart Section */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20"
          >
            <div className="flex items-center mb-4">
              <BarChart3 className="w-6 h-6 text-vocal-white mr-2" />
              <h2 className="text-xl font-montserrat font-600 text-vocal-white">
                Voice-First Analytics Overview
              </h2>
            </div>
            <div className="h-64 bg-vocal-section rounded-lg flex items-center justify-center">
              <p className="text-vocal-white/80 font-montserrat">Voice Command Analytics & CoinGecko Integration</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20"
          >
            <div className="flex items-center mb-4">
              <TrendingUp className="w-6 h-6 text-vocal-white mr-2" />
              <h2 className="text-xl font-montserrat font-600 text-vocal-white">
                Voice-First Performance Metrics
              </h2>
            </div>
            <div className="space-y-4">
              {['Voice Recognition Accuracy', 'CoinGecko API Response Time', 'Email Delivery Success Rate', 'User Voice Satisfaction'].map((metric, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-vocal-white/80 font-montserrat">{metric}</span>
                  <div className="flex items-center">
                    <div className="w-20 bg-white/20 rounded-full h-2 mr-2">
                      <div 
                        className="bg-gradient-to-r from-green-400 to-blue-400 h-2 rounded-full"
                        style={{ width: `${93 + index * 2}%` }}
                      />
                    </div>
                    <span className="text-vocal-white text-sm font-montserrat font-500">
                      {93 + index * 2}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Beta Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="bg-vocal-warning/10 backdrop-blur-sm p-8 rounded-xl border border-vocal-warning/30 text-center"
        >
          <h2 className="text-3xl font-montserrat font-600 text-vocal-warning mb-6">
            You're Part of the Voice-First Web3 Revolution
          </h2>
          <p className="text-vocal-white/80 font-montserrat mb-8">
            Exclusive beta access to the world's first voice-command Web3 platform. Contact us for support or feedback.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <div className="flex items-center text-vocal-white/80 font-montserrat">
              <Mail className="w-5 h-5 mr-2" />
              giulianoaibot@gmail.com
            </div>
            <div className="flex items-center text-vocal-white/80 font-montserrat">
              <Phone className="w-5 h-5 mr-2" />
              +447437704827
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};