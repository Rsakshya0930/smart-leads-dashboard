import React, { useContext } from 'react';
import { FiLogOut, FiMenu } from 'react-icons/fi';
import { AuthContext } from '../../context/AuthContext';

interface NavbarProps {
  toggleSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ toggleSidebar }) => {
  const auth = useContext(AuthContext);

  return (
    <header className="bg-white shadow-sm h-16 flex items-center justify-between px-6 z-10 sticky top-0">
      <div className="flex items-center gap-4">
        <button onClick={toggleSidebar} className="md:hidden text-gray-600 hover:text-blue-600">
          <FiMenu size={24} />
        </button>
        <h1 className="text-xl font-bold text-blue-600 hidden md:block">Smart Leads</h1>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-bold text-gray-800">{auth?.user?.name}</p>
          <p className="text-xs text-gray-500">{auth?.user?.role}</p>
        </div>
        <button 
          onClick={auth?.logout}
          className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors"
        >
          <FiLogOut /> <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
};