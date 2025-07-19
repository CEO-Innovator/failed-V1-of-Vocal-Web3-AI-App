import React, { useState } from 'react';
import { Shield, Eye, EyeOff, ArrowLeft, Settings, BarChart3, Users, Database } from 'lucide-react';
import '../styles/admin.css';

/**
 * AdminPage Component - Admin login and dashboard
 * Why: Provides secure admin access with enhanced controls
 * How: Simple login form with admin dashboard features
 */
export const AdminPage: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });

  /**
   * Handle admin login
   * Why: Validates admin credentials (demo purposes)
   */
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Demo credentials - in production, use proper authentication
    if (credentials.username === 'admin' && credentials.password === 'vocal2024') {
      setIsLoggedIn(true);
    } else {
      alert('Invalid credentials. Demo: admin / vocal2024');
    }
  };

  /**
   * Navigate back to home
   */
  const goHome = () => {
    window.location.href = '/';
  };

  /**
   * Navigate to user dashboard
   */
  const goToDashboard = () => {
    window.location.href = '/dashboard';
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-r from-[#2245C1] via-[#1a3a9e] to-[#2245C1] font-montserrat flex items-center justify-center px-4">
        {/* Back Button */}
        <button
          onClick={goHome}
          className="fixed top-6 left-6 z-50 flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-full hover:bg-white/20 transition-all duration-300"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>

        <div className="max-w-md w-full">
          <div className="bg-black/40 backdrop-blur-md rounded-3xl p-8 border border-white/30 shadow-2xl">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-2xl font-800 text-white mb-2">Admin Access</h1>
              <p className="text-white/80 text-sm">Secure login for administrators</p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-white/80 text-sm font-600 mb-2">
                  Username
                </label>
                <input
                  type="text"
                  value={credentials.username}
                  onChange={(e) => setCredentials(prev => ({ ...prev, username: e.target.value }))}
                  className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-blue-400 transition-colors"
                  placeholder="Enter admin username"
                  required
                />
              </div>

              <div>
                <label className="block text-white/80 text-sm font-600 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={credentials.password}
                    onChange={(e) => setCredentials(prev => ({ ...prev, password: e.target.value }))}
                    className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-blue-400 transition-colors pr-12"
                    placeholder="Enter admin password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg font-600 hover:scale-105 transition-all duration-300 shadow-lg"
              >
                Login as Admin
              </button>
            </form>

            {/* Demo Credentials */}
            <div className="mt-6 p-4 bg-blue-500/20 border border-blue-400/30 rounded-lg">
              <p className="text-blue-400 text-sm font-600 mb-2">Demo Credentials:</p>
              <p className="text-white/80 text-xs">Username: admin</p>
              <p className="text-white/80 text-xs">Password: vocal2024</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Admin Dashboard
  return (
    <div className="min-h-screen bg-gradient-to-r from-[#2245C1] via-[#1a3a9e] to-[#2245C1] font-montserrat px-4 py-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={goHome}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-full hover:bg-white/20 transition-all duration-300"
            >
              <ArrowLeft className="w-4 h-4" />
              Home
            </button>
            <h1 className="text-2xl font-800 text-white">Admin Dashboard</h1>
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={goToDashboard}
              className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-all duration-300"
            >
              User Dashboard
            </button>
            <button
              onClick={() => setIsLoggedIn(false)}
              className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-all duration-300"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Admin Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Animation Controls */}
          <div className="bg-black/40 backdrop-blur-md rounded-3xl p-6 border border-white/30 shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <Settings className="w-6 h-6 text-purple-400" />
              <h3 className="text-lg font-700 text-white">Animation Controls</h3>
            </div>
            <p className="text-white/80 text-sm mb-4">
              Control GSAP horizontal scroll animations in real-time.
            </p>
            <button
              onClick={goHome}
              className="w-full py-2 bg-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/30 transition-all duration-300"
            >
              Go to Home (Ctrl+Shift+G)
            </button>
          </div>

          {/* User Analytics */}
          <div className="bg-black/40 backdrop-blur-md rounded-3xl p-6 border border-white/30 shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <BarChart3 className="w-6 h-6 text-blue-400" />
              <h3 className="text-lg font-700 text-white">Analytics</h3>
            </div>
            <p className="text-white/80 text-sm mb-4">
              View detailed user engagement and voice command analytics.
            </p>
            <button className="w-full py-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-all duration-300">
              View Analytics
            </button>
          </div>

          {/* User Management */}
          <div className="bg-black/40 backdrop-blur-md rounded-3xl p-6 border border-white/30 shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-6 h-6 text-green-400" />
              <h3 className="text-lg font-700 text-white">User Management</h3>
            </div>
            <p className="text-white/80 text-sm mb-4">
              Manage user accounts, permissions, and voice access.
            </p>
            <button className="w-full py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-all duration-300">
              Manage Users
            </button>
          </div>

          {/* Database Management */}
          <div className="bg-black/40 backdrop-blur-md rounded-3xl p-6 border border-white/30 shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <Database className="w-6 h-6 text-orange-400" />
              <h3 className="text-lg font-700 text-white">Database</h3>
            </div>
            <p className="text-white/80 text-sm mb-4">
              Monitor Supabase database, Edge Functions, and API usage.
            </p>
            <button className="w-full py-2 bg-orange-500/20 text-orange-400 rounded-lg hover:bg-orange-500/30 transition-all duration-300">
              Database Console
            </button>
          </div>

          {/* System Status */}
          <div className="bg-black/40 backdrop-blur-md rounded-3xl p-6 border border-white/30 shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-red-400" />
              <h3 className="text-lg font-700 text-white">System Status</h3>
            </div>
            <p className="text-white/80 text-sm mb-4">
              Monitor system health, API status, and security alerts.
            </p>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-white/80">API Status</span>
                <span className="text-green-400">✓ Online</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/80">Database</span>
                <span className="text-green-400">✓ Connected</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/80">Voice AI</span>
                <span className="text-green-400">✓ Active</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-black/40 backdrop-blur-md rounded-3xl p-6 border border-white/30 shadow-2xl">
            <h3 className="text-lg font-700 text-white mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-all duration-300 text-sm">
                Clear Cache
              </button>
              <button className="w-full py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-all duration-300 text-sm">
                Restart Services
              </button>
              <button className="w-full py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-all duration-300 text-sm">
                Export Logs
              </button>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-8 bg-blue-500/20 border border-blue-400/30 rounded-lg p-4">
          <h4 className="text-blue-400 font-600 mb-2">Animation Control Instructions:</h4>
          <ul className="text-white/80 text-sm space-y-1">
            <li>• Go to Home page and press <kbd className="bg-white/20 px-2 py-1 rounded text-xs">Ctrl+Shift+G</kbd> to open animation controls</li>
            <li>• Use the settings button in the top-right corner of the home page</li>
            <li>• Control scroll speed, snap behavior, easing, and visual markers</li>
            <li>• Real-time preview of animation changes</li>
          </ul>
        </div>
      </div>
    </div>
  );
};