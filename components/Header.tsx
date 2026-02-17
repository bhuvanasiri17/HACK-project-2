
import React from 'react';

interface HeaderProps {
  onExport: () => void;
}

const Header: React.FC<HeaderProps> = ({ onExport }) => {
  return (
    <header className="bg-yellow-400 border-b border-black sticky top-0 z-50">
      <div className="container mx-auto px-4 md:px-8 h-16 md:h-20 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <div className="nike-heading text-2xl tracking-tighter cursor-pointer text-black">
            INDUSTRIAL AI
          </div>
          <nav className="hidden md:flex space-x-8 text-sm font-bold uppercase tracking-tight text-black">
            <a href="#" className="hover:opacity-60 transition-opacity">Dashboard</a>
            <a href="#" className="hover:opacity-60 transition-opacity">History</a>
            <a href="#" className="hover:opacity-60 transition-opacity">Settings</a>
          </nav>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={onExport}
            className="bg-black text-yellow-400 px-6 py-2 rounded-full font-bold text-sm uppercase tracking-tight hover:bg-gray-900 transition-all shadow-md"
          >
            Export Excel
          </button>
          <button className="p-2 hover:bg-yellow-500 rounded-full md:hidden">
            <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
