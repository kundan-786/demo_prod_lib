import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from './ui/input';

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchTerm);
  };

  return (
    <div className="bg-white py-4">
      <div className="container px-4">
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
  );
};

export default SearchBar;
