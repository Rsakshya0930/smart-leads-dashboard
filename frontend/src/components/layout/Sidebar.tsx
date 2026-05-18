import React from 'react';
import { NavLink } from 'react-router-dom';
import { FiUsers, FiPieChart } from 'react-icons/fi';

interface SidebarProps {
  isOpen: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  return (
    <aside className={`bg-slate-900 text-slate-300 w-64 min-h-screen flex-shrink-0 transition-transform transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 fixed md:static z-20 shadow-xl border-r border-slate-800`}>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-600/20">
            <span className="text-white font-bold text-xl">S</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Smart Leads</h2>
        </div>
        <p className="text-xs text-slate-500 font-medium uppercase tracking-wider ml-11">Enterprise Edition</p>
      </div>
      
      <nav className="mt-8 px-4 space-y-2">
        <NavLink 
          to="/dashboard" 
          className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20' : 'hover:bg-slate-800 hover:text-white'}`}
        >
          <FiUsers size={20} /> Lead Pipeline
        </NavLink>
        
        {/* Updated Reports Link */}
        <NavLink 
          to="/reports" 
          className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20' : 'hover:bg-slate-800 hover:text-white'}`}
        >
          <FiPieChart size={20} /> Analytics & Reports
        </NavLink>
      </nav>
    </aside>
  );
};