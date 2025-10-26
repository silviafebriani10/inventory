import React from 'react';
import { LogOut, User } from 'lucide-react';

const Header = ({ currentUser, onLogout }) => {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="flex justify-between items-center px-6 py-4">
        <h1 className="text-xl font-semibold text-gray-800">Inventory Management</h1>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <User className="h-5 w-5 text-gray-500" />
            <span className="text-sm text-gray-700">{currentUser?.username}</span>
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
              {currentUser?.role}
            </span>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center space-x-1 text-gray-500 hover:text-red-500 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span className="text-sm">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;