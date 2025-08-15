import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import AddProductModal from './components/AddProductModal';

const App = () => {
  const products = useSelector(state => state.products);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="p-8 min-h-screen flex flex-col items-center bg-gray-800 text-black">
      <div className="flex justify-between w-full max-w-5xl mb-4">
        <h1 className="text-2xl font-bold">Products</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-green-600 rounded">
        
          Add Product
        </button>
      </div>

      <div className="flex flex-wrap justify-center">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <Cart />

      <AddProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default App;