import React, { useState } from 'react';
import { Home, BarChart3, Settings, HelpCircle, Menu, X, Mic } from 'lucide-react';

interface LeftNavBarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export const LeftNavBar: React.FC<LeftNavBarProps> = ({ currentPage, onPageChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'features', label: 'Features', icon: BarChart3 },
    { id: 'how-it-works', label: 'How It Works', icon: HelpCircle },
    { id: 'solutions', label: 'Solutions', icon: Mic },
    { id: 'dashboard', label: 'Dashboard', icon: Settings },
  ];

  const handleNavClick = (pageId: string) => {
    onPageChange(pageId);
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-black/50 backdrop-blur-sm rounded-lg border border-white/20"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <Menu className="w-6 h-6 text-white" />
        )}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Navigation */}
      <nav
        className={`fixed left-0 top-0 h-full w-64 bg-black/80 backdrop-blur-sm border-r border-white/20 z-40 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="p-6">
          {/* Logo */}
          <div
            className="flex items-center mb-8"
          >
            <Mic className="w-8 h-8 text-blue-400 mr-3" />
            <span className="text-xl font-montserrat font-600 text-white">
              Vocal Web3
            </span>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${
                  currentPage === item.id
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <item.icon className="w-5 h-5 mr-3" />
                <span className="font-montserrat font-500">
                  {item.label}
                </span>
              </button>
            ))}
          </nav>

          {/* Footer */}
          <div
            className="absolute bottom-6 left-6 right-6"
          >
            <div className="text-center">
              <p className="text-white/60 text-sm font-montserrat">
                Voice-First Web3
              </p>
              <p className="text-white/40 text-xs font-montserrat mt-1">
                v1.0.0 Beta
              </p>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};