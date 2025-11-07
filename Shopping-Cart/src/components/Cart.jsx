import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decreaseQuantity, increaseQuantity, removeFromCart } from '../features/cartSlice';

const Cart = () => {
  const dispatch = useDispatch();
  const cartProducts = useSelector((state) => (state.cart.items));
  function handleIncrease(id) {
    dispatch(increaseQuantity(id));
  }
  function handleDecrease(id) {
    dispatch(decreaseQuantity(id));
  }
  function handleRemove(id) {
    dispatch(removeFromCart(id));
  }

  return (

    <div className="flex flex-col gap-4">
      {cartProducts.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between p-4 border rounded-lg shadow-md bg-white"
        >
          {/* Product Image and Details */}
          <div className="flex items-center gap-4">
            <img
              src={item.img}
              alt={item.title}
              className="w-16 h-16 object-cover rounded-md"
            />
            <div>
              <h3 className="font-semibold text-lg">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.desc}</p>
              <p className="font-bold text-lg text-green-600">${item.price}</p>
            </div>
          </div>

          {/* Quantity Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleDecrease(item.id)}
              className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
            >
              -
            </button>
            <span className="px-4 py-1 border rounded">{item.quantity}</span>
            <button
              onClick={() => handleIncrease(item.id)}
              className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
            >
              +
            </button>
          </div>

          {/* Remove Button */}
          <button
            onClick={() => handleRemove(item.id)}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Remove
          </button>
        </div>
      ))}
      <div className="flex justify-end m-2 text-lg font-semibold">
        Total Price: $
        {cartProducts.reduce((total, product) => total + product.price * product.quantity, 0).toFixed(2)}
      </div>




    </div>
  )
}

export default Cart
