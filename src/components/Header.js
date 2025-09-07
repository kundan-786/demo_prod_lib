import React, { useState } from 'react';
import { Menu, ShoppingCart, User, Search } from 'lucide-react';
import { Input } from './ui/input';

const Header = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchTerm);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-200">
      <div className="container">
        {/* First Row - Main Header */}
        <div className="flex items-center justify-between py-4 px-4">
          {/* Left side - Hamburger and Title */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition">
              <Menu size={24} className="text-gray-700" />
            </button>
            <h1 className="text-xl font-semibold text-gray-900">
              King Size Bed Sheets
            </h1>
          </div>

          {/* Center - Search Bar (Desktop only) */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="relative w-full">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <Input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 text-sm border-gray-300 focus:border-gray-400 focus:ring-gray-400 w-full rounded-lg"
                />
              </div>
            </form>
          </div>

          {/* Right side - Cart Icon */}
          <div className="flex items-center">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition relative">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-blue-600 text-lg">🛏️</span>
              </div>
            </button>
          </div>
        </div>

        {/* Second Row - Mobile Search Bar */}
        <div className="md:hidden px-4 pb-4">
          <form onSubmit={handleSearch} className="relative">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-3 text-base border-gray-300 focus:border-gray-400 focus:ring-gray-400 w-full rounded-lg"
              />
            </div>
          </form>
        </div>
      </div>
    </header>
  );
};

export default Header;
