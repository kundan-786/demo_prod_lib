import React, { useState } from 'react';
import { X, Filter, Sparkles } from 'lucide-react';
import { Button } from './ui/button';

const FilterSidebar = ({ isOpen, onClose }) => {
  const [selectedFilters, setSelectedFilters] = useState({
    material: [],
    size: [],
    color: [],
    price: [],
    brand: [],
    care: []
  });

  const filterOptions = {
    material: [
      { id: 'cotton', label: 'Cotton', emoji: '🌿' },
      { id: 'silk', label: 'Silk', emoji: '✨' },
      { id: 'bamboo', label: 'Bamboo', emoji: '🎋' },
      { id: 'microfiber', label: 'Microfiber', emoji: '🧵' },
      { id: 'linen', label: 'Linen', emoji: '🌾' },
      { id: 'polyester', label: 'Polyester', emoji: '🔬' }
    ],
    size: [
      { id: 'twin', label: 'Twin', emoji: '🛏️' },
      { id: 'full', label: 'Full', emoji: '🛏️' },
      { id: 'queen', label: 'Queen', emoji: '👑' },
      { id: 'king', label: 'King', emoji: '👑' },
      { id: 'california-king', label: 'California King', emoji: '🌴' }
    ],
    color: [
      { id: 'white', label: 'White', emoji: '⚪' },
      { id: 'black', label: 'Black', emoji: '⚫' },
      { id: 'blue', label: 'Blue', emoji: '🔵' },
      { id: 'pink', label: 'Pink', emoji: '🩷' },
      { id: 'green', label: 'Green', emoji: '🟢' },
      { id: 'purple', label: 'Purple', emoji: '🟣' },
      { id: 'gray', label: 'Gray', emoji: '⚫' },
      { id: 'beige', label: 'Beige', emoji: '🟤' }
    ],
    price: [
      { id: 'under-50', label: 'Under $50', emoji: '💰' },
      { id: '50-100', label: '$50 - $100', emoji: '💵' },
      { id: '100-200', label: '$100 - $200', emoji: '💸' },
      { id: 'over-200', label: 'Over $200', emoji: '💎' }
    ],
    brand: [
      { id: 'premium', label: 'Premium Brands', emoji: '⭐' },
      { id: 'organic', label: 'Organic', emoji: '🌱' },
      { id: 'luxury', label: 'Luxury', emoji: '💎' },
      { id: 'eco-friendly', label: 'Eco-Friendly', emoji: '🌍' }
    ],
    care: [
      { id: 'machine-wash', label: 'Machine Wash', emoji: '🧺' },
      { id: 'hand-wash', label: 'Hand Wash', emoji: '✋' },
      { id: 'dry-clean', label: 'Dry Clean', emoji: '👔' },
      { id: 'no-iron', label: 'No Iron', emoji: '🚫' }
    ]
  };

  const handleFilterChange = (category, filterId) => {
    setSelectedFilters(prev => ({
      ...prev,
      [category]: prev[category].includes(filterId)
        ? prev[category].filter(id => id !== filterId)
        : [...prev[category], filterId]
    }));
  };

  const clearAllFilters = () => {
    setSelectedFilters({
      material: [],
      size: [],
      color: [],
      price: [],
      brand: [],
      care: []
    });
  };

  const getActiveFilterCount = () => {
    return Object.values(selectedFilters).flat().length;
  };

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />

      {/* Sidebar */}
      <div className="fixed top-0 left-0 h-full w-80 sm:w-96 bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out translate-x-0">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Filter className="text-purple-500" size={18} />
            <h2 className="text-base sm:text-lg font-bold text-gray-900">Filters</h2>
            {getActiveFilterCount() > 0 && (
              <span className="bg-purple-500 text-white text-xs px-2 py-1 rounded-full">
                {getActiveFilterCount()}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition touch-manipulation"
          >
            <X size={18} />
          </button>
        </div>

        {/* Filter Content */}
        <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 overflow-y-auto h-[calc(100vh-80px)]">
          {/* Clear All Button */}
          {getActiveFilterCount() > 0 && (
            <Button
              onClick={clearAllFilters}
              variant="outline"
              className="w-full border-purple-200 text-purple-600 hover:bg-purple-50 touch-manipulation"
            >
              <Sparkles size={16} className="mr-2" />
              Clear All Filters
            </Button>
          )}

          {/* Filter Categories */}
          {Object.entries(filterOptions).map(([category, options]) => (
            <div key={category} className="space-y-2 sm:space-y-3">
              <h3 className="text-xs sm:text-sm font-semibold text-gray-700 uppercase tracking-wide">
                {category.replace('-', ' ')}
              </h3>
              <div className="space-y-1 sm:space-y-2">
                {options.map((option) => (
                  <label
                    key={option.id}
                    className="flex items-center gap-2 sm:gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition touch-manipulation"
                  >
                    <input
                      type="checkbox"
                      checked={selectedFilters[category].includes(option.id)}
                      onChange={() => handleFilterChange(category, option.id)}
                      className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500 touch-manipulation"
                    />
                    <span className="text-base sm:text-lg">{option.emoji}</span>
                    <span className="text-xs sm:text-sm text-gray-700 flex-1">{option.label}</span>
                    {selectedFilters[category].includes(option.id) && (
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    )}
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Apply Filters Button */}
        <div className="p-4 sm:p-6 border-t border-gray-200">
          <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-3 rounded-xl touch-manipulation">
            Apply Filters ({getActiveFilterCount()})
          </Button>
        </div>
      </div>
    </>
  );
};

export default FilterSidebar;
