import React, { useState } from 'react';
import { Eye, ThumbsUp, ThumbsDown, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';

const ProductCard = ({ product }) => {
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);

  const handleLike = () => {
    setLiked(!liked);
    if (disliked) setDisliked(false);
  };

  const handleDislike = () => {
    setDisliked(!disliked);
    if (liked) setLiked(false);
  };

  const handleAddProduct = () => {
    console.log('Adding product to cart:', product.title);
  };

  return (
    <Card className="w-full max-w-sm mx-auto bg-white shadow-lg hover:shadow-xl transition-shadow rounded-lg border border-gray-200">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">
            {product.title}
          </CardTitle>
          <button className="p-1 hover:bg-gray-100 rounded transition">
            <Eye size={18} className="text-gray-600" />
          </button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Product Details Grid */}
        <div className="grid grid-cols-1 gap-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Material:</span>
            <span className="font-medium text-gray-900">{product.material}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Components:</span>
            <span className="font-medium text-gray-900">{product.components}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Care Instructions:</span>
            <span className="font-medium text-gray-900">{product.careInstructions}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Size:</span>
            <span className="font-medium text-gray-900">{product.size}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex gap-2">
            <button
              onClick={handleLike}
              className={`p-2 rounded-lg transition ${
                liked 
                  ? 'bg-green-100 text-green-600' 
                  : 'bg-gray-100 text-gray-600 hover:bg-green-100 hover:text-green-600'
              }`}
            >
              <ThumbsUp size={18} />
            </button>
            <button
              onClick={handleDislike}
              className={`p-2 rounded-lg transition ${
                disliked 
                  ? 'bg-red-100 text-red-600' 
                  : 'bg-gray-100 text-gray-600 hover:bg-red-100 hover:text-red-600'
              }`}
            >
              <ThumbsDown size={18} />
            </button>
          </div>
          
          <Button
            onClick={handleAddProduct}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
          >
            <Plus size={16} />
            Add Product
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
