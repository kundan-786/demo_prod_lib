import React, { useState } from 'react';
import Header from '../components/Header';
import FilterBar from '../components/FilterBar';
import FilterSidebar from '../components/FilterSidebar';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeFilterCount, setActiveFilterCount] = useState(0);

  // Sample product data matching the image
  const products = [
    {
      id: 1,
      title: 'King Size Bed Sheets',
      material: 'Cotton',
      components: '1 Bedsheet, 2 Pillow Covers',
      careInstructions: 'Machine Wash Cold',
      size: '90x108 inch'
    },
    {
      id: 2,
      title: 'King Size Bed Sheets',
      material: 'Cotton',
      components: '1 Bedsheet, 2 Pillow Covers',
      careInstructions: 'Machine Wash Cold',
      size: '90x108 inch'
    }
  ];

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <FilterBar onToggleSidebar={toggleSidebar} activeFilterCount={activeFilterCount} />
      
      {/* Sidebar - Only renders when open */}
      {sidebarOpen && <FilterSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />}
      
      {/* Main Content */}
      <main className="py-8">
        <div className="container px-4">
          {/* Product Grid */}
          <div className="grid grid-cols-1 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default HomePage;
