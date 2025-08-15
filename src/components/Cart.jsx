import React from 'react';
import { useSelector } from 'react-redux';

const Cart = () => {
  const cart = useSelector(state => state.cart);
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="mt-6 bg-gray-200 p-4 rounded">
      <h2 className="font-bold mb-2">Cart</h2>
      <table className="w-full border-collapse border border-gray-400">
        <thead>
          <tr>
            <th className="border px-2 py-1">#</th>
            <th className="border px-2 py-1">Title</th>
            <th className="border px-2 py-1">Price</th>
          </tr>
        </thead>
        <tbody>
          {cart.map((item, index) => (
            <tr key={index}>
              <td className="border px-2 py-1">{index + 1}</td>
              <td className="border px-2 py-1">{item.title}</td>
              <td className="border px-2 py-1">${item.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="font-bold mt-2">Total Price = {totalPrice} ETB</p>
    </div>
  );
};

export default Cart;