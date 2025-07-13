import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Home, 
  Settings, 
  User, 
  CreditCard, 
  HelpCircle, 
  Menu, 
  X, 
  BarChart3, 
  LogOut,
  Zap,
  Lightbulb,
  Phone
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const navigationItems = [
  { id: 'features', label: 'Features', path: '/features', icon: Zap, requiresAuth: false },
  { id: 'solutions', label: 'Solutions', path: '/solutions', icon: Lightbulb, requiresAuth: false },
  { id: 'how-it-works', label: 'How It Works', path: '/how-it-works', icon: HelpCircle, requiresAuth: false },
  { id: 'pricing', label: 'Pricing', path: '/pricing', icon: CreditCard, requiresAuth: false },
  { id: 'dashboard', label: 'Dashboard', path: '/dashboard', icon: BarChart3, requiresAuth: true },
  { id: 'profile', label: 'Profile', path: '/profile', icon: User, requiresAuth: true },
];

/**
 * Enhanced Left Navigation Bar with full design system compliance
 * Implements responsive design, proper spacing, and accessibility
 */
export const LeftNavBar: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();
  const { user, signOut, error } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const filteredItems = navigationItems.filter(item => 
    !item.requiresAuth || (item.requiresAuth && user)
  );

  return (
    <>
      {/* Mobile Overlay */}
      {!isCollapsed && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsCollapsed(true)}
        />
      )}

      {/* Navigation Sidebar */}
      <motion.nav
        initial={{ width: 280 }}
        animate={{ 
          width: isCollapsed ? 0 : 280,
          x: isCollapsed ? -280 : 0
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="fixed left-0 top-0 h-full bg-white/10 backdrop-blur-sm z-50 shadow-2xl border-r border-white/20 lg:translate-x-0"
      >
        <div className="p-6 h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: isCollapsed ? 0 : 1 }}
              transition={{ duration: 0.2 }}
              className="flex items-center space-x-3"
            >
              <Phone className="w-8 h-8 text-text-primary" />
              <h1 className="text-text-primary text-2xl font-montserrat font-600">
                Vocal Web3
              </h1>
            </motion.div>
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="text-text-primary hover:bg-white/10 p-2 rounded-lg transition-colors touch-target lg:hidden"
              aria-label={isCollapsed ? 'Open navigation' : 'Close navigation'}
            >
              {isCollapsed ? <Menu size={20} /> : <X size={20} />}
            </button>
          </div>

          {/* Error Display */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-error/20 border border-error/50 rounded-lg p-3 mb-4"
            >
              <p className="text-error font-montserrat text-sm">
                {error}
              </p>
            </motion.div>
          )}

          {/* Home Button */}
          <div className="mb-8">
            <Link
              to="/"
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 touch-target ${
                location.pathname === '/'
                  ? 'bg-white/20 text-text-primary border-l-4 border-text-primary'
                  : 'text-text-primary/80 hover:bg-white/10 hover:text-text-primary'
              }`}
            >
              <Home size={20} />
              <motion.span
                initial={{ opacity: 1 }}
                animate={{ opacity: isCollapsed ? 0 : 1 }}
                transition={{ duration: 0.2 }}
                className="font-montserrat font-500"
              >
                Home
              </motion.span>
            </Link>
          </div>

          {/* Menu Section */}
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: isCollapsed ? 0 : 1 }}
            transition={{ duration: 0.2 }}
            className="mb-6"
          >
            <h2 className="text-text-primary/60 text-sm font-montserrat font-500 uppercase tracking-wider px-4">
              Menu
            </h2>
          </motion.div>

          {/* Navigation Items */}
          <div className="space-y-2 flex-1">
            {filteredItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.id}
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 touch-target ${
                    isActive
                      ? 'bg-white/20 text-text-primary border-l-4 border-text-primary'
                      : 'text-text-primary/80 hover:bg-white/10 hover:text-text-primary'
                  }`}
                >
                  <Icon size={20} />
                  <motion.span
                    initial={{ opacity: 1 }}
                    animate={{ opacity: isCollapsed ? 0 : 1 }}
                    transition={{ duration: 0.2 }}
                    className="font-montserrat font-500"
                  >
                    {item.label}
                  </motion.span>
                </Link>
              );
            })}
          </div>

          {/* User Section */}
          {user && (
            <div className="border-t border-white/20 pt-6">
              {/* User Info */}
              <motion.div
                initial={{ opacity: 1 }}
                animate={{ opacity: isCollapsed ? 0 : 1 }}
                transition={{ duration: 0.2 }}
                className="px-4 py-3 mb-4"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-accent-primary rounded-full flex items-center justify-center">
                    <User size={20} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-text-primary font-montserrat font-500 text-sm truncate">
                      Voice-First User
                    </p>
                    <p className="text-text-primary/60 font-montserrat text-xs">
                      Beta Access
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="flex items-center space-x-3 px-4 py-3 text-text-primary/80 hover:bg-white/10 hover:text-text-primary rounded-lg transition-all duration-200 w-full touch-target"
              >
                <LogOut size={20} />
                <motion.span
                  initial={{ opacity: 1 }}
                  animate={{ opacity: isCollapsed ? 0 : 1 }}
                  transition={{ duration: 0.2 }}
                  className="font-montserrat font-500"
                >
                  Logout
                </motion.span>
              </button>
            </div>
          )}

          {/* Auth Button for Non-Authenticated Users */}
          {!user && (
            <div className="border-t border-white/20 pt-6">
              <Link
                to="/auth/wallet"
                className="flex items-center justify-center space-x-2 bg-black text-text-primary px-4 py-3 rounded-lg font-montserrat font-500 hover:bg-gray-800 transition-colors touch-target"
              >
                <User size={20} />
                <motion.span
                  initial={{ opacity: 1 }}
                  animate={{ opacity: isCollapsed ? 0 : 1 }}
                  transition={{ duration: 0.2 }}
                >
                  Access Beta
                </motion.span>
              </Link>
            </div>
          )}
        </div>
      </motion.nav>

      {/* Mobile Menu Toggle */}
      <button
        onClick={() => setIsCollapsed(false)}
        className={`fixed top-4 left-4 z-50 lg:hidden bg-white/10 backdrop-blur-sm text-text-primary p-3 rounded-lg border border-white/20 touch-target transition-transform ${
          isCollapsed ? 'translate-x-0' : 'translate-x-64'
        }`}
        aria-label="Open navigation menu"
      >
        <Menu size={20} />
      </button>
    </>
  );
};