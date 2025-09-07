import React, { useState } from 'react';
import { Filter } from 'lucide-react';
import { Button } from './ui/button';

const FilterBar = ({ onToggleSidebar, activeFilterCount }) => {
  const [activeFilter, setActiveFilter] = useState('Material');

  const filters = [
    'Material',
    'Size', 
    'Print Type',
    'Brand'
  ];

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="container px-4">
        <div className="py-4">
          <div className="flex items-center gap-3">
            {/* Filter Toggle Button */}
            <Button
              onClick={onToggleSidebar}
              className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium px-3 py-2 rounded-lg flex-shrink-0"
            >
              <Filter size={18} />
              <span>Filter</span>
            </Button>

            {/* Filter Chips */}
            <div className="flex gap-2 overflow-x-auto pb-2 flex-1 scrollbar-hide">
              {filters.map((filter) => (
                <Button
                  key={filter}
                  variant="outline"
                  size="sm"
                  onClick={() => setActiveFilter(filter)}
                  className={`whitespace-nowrap px-4 py-2 rounded-lg border border-gray-300 transition-all duration-200 ${
                    activeFilter === filter 
                      ? 'bg-gray-100 text-gray-900 border-gray-400' 
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {filter}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
