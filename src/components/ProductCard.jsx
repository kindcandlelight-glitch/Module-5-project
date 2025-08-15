import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <div className="bg-white p-4 m-2 rounded shadow w-60">
      <h3 className="font-bold">{product.title}</h3>
      <p className="text-sm">{product.description}</p>
      <p className="font-semibold">{product.price} ETB</p>
      <button onClick={handleAddToCart} className="mt-2 px-4 py-1 bg-purple-600 text-white rounded">
        Add to cart
      </button>
    </div>
  );
};

export default ProductCard;