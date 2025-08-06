import React from "react";
import { FiUser, FiHelpCircle, FiLogOut, FiMenu, FiBell, FiSearch, FiSettings } from "react-icons/fi";

const Header = ({
  toggleSidebar,
  toggleProfileDropdown,
  profileDropdownOpen,
}) => {
  return (
    <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 backdrop-blur-lg border-b border-slate-700/50 sticky top-0 z-50">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left Section */}
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleSidebar}
            className="text-slate-300 hover:text-white hover:bg-slate-700/50 p-2 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 md:hidden"
            aria-label="Toggle sidebar"
          >
            <FiMenu size={20} />
          </button>
          
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-sm">C</span>
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Company Name
            </h1>
          </div>
        </div>

        {/* Center Section - Search (hidden on mobile) */}
        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-600/50 rounded-lg text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-3">
          {/* Notifications */}
          <button
            className="relative text-slate-300 hover:text-white hover:bg-slate-700/50 p-2 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            aria-label="Notifications"
          >
            <FiBell size={18} />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-slate-800"></span>
          </button>

          {/* Settings */}
          <button
            className="text-slate-300 hover:text-white hover:bg-slate-700/50 p-2 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 hidden sm:block"
            aria-label="Settings"
          >
            <FiSettings size={18} />
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={toggleProfileDropdown}
              className="flex items-center space-x-3 hover:bg-slate-700/50 p-2 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 group"
              aria-label="User menu"
            >
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg ring-2 ring-slate-600/50 group-hover:ring-blue-500/50 transition-all duration-200">
                <FiUser size={16} className="text-white" />
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium text-white">Admin User</p>
                <p className="text-xs text-slate-400">admin@company.com</p>
              </div>
            </button>

            {/* Dropdown Menu */}
            {profileDropdownOpen && (
              <div className="absolute right-0 mt-3 w-56 bg-slate-800/95 backdrop-blur-lg rounded-xl shadow-2xl border border-slate-600/50 py-2 z-50 animate-in slide-in-from-top-2 duration-200">
                <div className="px-4 py-3 border-b border-slate-600/50">
                  <p className="text-sm font-medium text-white">Admin User</p>
                  <p className="text-xs text-slate-400">admin@company.com</p>
                </div>
                
                <div className="py-2">
                  <a
                    href="#"
                    className="flex items-center px-4 py-3 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-200 group"
                  >
                    <FiUser className="mr-3 text-slate-400 group-hover:text-blue-400 transition-colors duration-200" size={16} />
                    <span>View Profile</span>
                  </a>
                  
                  <a
                    href="#"
                    className="flex items-center px-4 py-3 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-200 group"
                  >
                    <FiSettings className="mr-3 text-slate-400 group-hover:text-green-400 transition-colors duration-200" size={16} />
                    <span>Settings</span>
                  </a>
                  
                  <a
                    href="#"
                    className="flex items-center px-4 py-3 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-200 group"
                  >
                    <FiHelpCircle className="mr-3 text-slate-400 group-hover:text-purple-400 transition-colors duration-200" size={16} />
                    <span>Help & Support</span>
                  </a>
                </div>
                
                <div className="border-t border-slate-600/50 pt-2">
                  <a
                    href="#"
                    className="flex items-center px-4 py-3 text-sm text-slate-300 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200 group"
                  >
                    <FiLogOut className="mr-3 text-slate-400 group-hover:text-red-400 transition-colors duration-200" size={16} />
                    <span>Sign Out</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;