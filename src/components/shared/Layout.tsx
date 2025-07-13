import React from 'react';
import { LeftNavBar } from '../navigation/LeftNavBar';

interface LayoutProps {
  children: React.ReactNode;
}

/**
 * Enhanced Layout component following design system requirements
 * Implements responsive design and proper spacing system
 */
export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-primary-gradient font-montserrat">
      {/* Left Navigation */}
      <LeftNavBar />
      
      {/* Main Content Area */}
      <main className="ml-0 lg:ml-80 min-h-screen transition-all duration-300">
        <div className="w-full">
          {children}
        </div>
      </main>
    </div>
  );
};