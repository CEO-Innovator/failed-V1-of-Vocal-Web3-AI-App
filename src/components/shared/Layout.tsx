import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-[#2245C1] via-[#1a3a9e] to-[#2245C1] font-montserrat">
      {/* Main Content - Full Screen */}
      <main className="w-full">
        {children}
      </main>
    </div>
  );
};