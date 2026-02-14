import React from 'react';
import { Search, Bell, Menu } from 'lucide-react';

const Header = () => {
  return (
    <header className="flex items-center justify-between mb-10">
      <div>
        <h1 className="text-3xl font-black tracking-tight text-gray-900">Admin Console</h1>
        <p className="text-sm font-medium text-gray-500 mt-1">Strategic oversight and management.</p>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative hidden md:block">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Track metrics..."
            className="bg-white border-none shadow-sm rounded-2xl pl-12 pr-6 py-3 text-sm focus:ring-2 focus:ring-primary w-64 transition-all"
          />
        </div>

        <button className="relative w-12 h-12 flex items-center justify-center rounded-2xl bg-white shadow-sm hover:shadow-md transition-all">
          <Bell size={20} className="text-gray-600" />
          <span className="absolute top-3 right-3 w-2 h-2 bg-primary rounded-full ring-2 ring-white"></span>
        </button>

        <button className="w-12 h-12 flex items-center justify-center rounded-2xl bg-gray-900 text-white shadow-lg hover:bg-gray-800 transition-all">
          <Menu size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;
