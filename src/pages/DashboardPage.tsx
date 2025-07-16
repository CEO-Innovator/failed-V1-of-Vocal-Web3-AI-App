import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Users, DollarSign, Activity } from 'lucide-react';

const statsData = [
  { title: 'Voice Commands', value: '2,345', change: '+12.5%', icon: Users, color: 'text-blue-400' },
  { title: 'CoinGecko Requests', value: '$45,678', change: '+8.2%', icon: DollarSign, color: 'text-green-400' },
  { title: 'Active Voice Sessions', value: '234', change: '+15.3%', icon: Activity, color: 'text-purple-400' },
  { title: 'Email Deliveries', value: '1,234', change: '+2.1%', icon: TrendingUp, color: 'text-orange-400' },
];

export const DashboardPage: React.FC = () => {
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
            Monitor your voice-activated cryptocurrency requests.
          </p>
        </div>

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
      </motion.div>
    </div>
  );
};