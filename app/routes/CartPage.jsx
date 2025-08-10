import React, { useEffect, useState } from "react";
import { Link } from "react-router";

export default function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCartItems();
  }, []);

  const loadCartItems = async () => {
    if (typeof window !== 'undefined') {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      // Filter out invalid items and ensure all items have required properties
      const validCartItems = cart.filter(item => item && item.id).map(item => ({
        id: item.id,
        title: item.title || 'Product',
        price: item.price || 0,
        image: item.image || '',
        quantity: item.quantity || 1
      }));
      setCartItems(validCartItems);
      setLoading(false);
    }
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    const updatedCart = cartItems.map(item =>
      item.id === productId ? { ...item, quantity: newQuantity } : item
    );
    
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const removeFromCart = (productId) => {
    const updatedCart = cartItems.filter(item => item.id !== productId);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const subtotal = cartItems.reduce((total, item) => {
    const price = item.price || 0;
    const quantity = item.quantity || 1;
    return total + (price * quantity);
  }, 0);
  const shipping = 20.00;
  const total = subtotal + shipping;

  if (loading) return <div className="max-w-7xl mx-auto py-8 px-4">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto py-4 px-4 sm:py-8 sm:px-6">
      {/* Breadcrumb */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          {cartItems.length === 0 ? (
            <div className="text-center py-8">
              <p className="font-sans font-normal text-16 text-gray-500 mb-4">Your cart is empty</p>
              <Link 
                to="/" 
                className="inline-block bg-custom-dark-blue text-white font-sans font-medium text-16 py-3 px-6 rounded-lg hover:bg-opacity-90 transition-colors"
                style={{ backgroundColor: '#1F3044' }}
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-black">
              {cartItems.map((item) => (
                <div key={item.id} className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-4 bg-white py-6 first:pt-0 last:pb-0">
                  {/* Product Image */}
                  <div className="w-full sm:w-24 h-40 sm:h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Product Info and Controls */}
                  <div className="flex-1 w-full">
                    <h3 className="font-sans font-normal text-16 leading-none text-gray-900 mb-1">
                      {item.title || 'Product'}
                    </h3>
                    <p className="font-sans font-normal text-16 leading-none text-gray-900 mb-4">
                      ${(item.price || 0).toFixed(2)}
                    </p>

                    {/* Quantity Controls and Remove Button */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-2 sm:space-y-0">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item.id, (item.quantity || 1) - 1)}
                          className="w-8 h-8 rounded border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                        >
                          -
                        </button>
                        <span className="font-sans font-normal text-16 min-w-[20px] text-center">
                          {item.quantity || 1}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}
                          className="w-8 h-8 rounded border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cart Summary */}
        {cartItems.length > 0 && (
          <div className="lg:col-span-1 order-first lg:order-last">
            <div className="bg-white rounded-2xl sticky top-4" style={{ border: '1px solid #1F3044', padding: '24px' }}>
              <h3 className="font-sans font-medium text-16 text-gray-900 mb-4">
                Cart Summary
              </h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="font-sans font-normal text-15 text-gray-700">Subtotal</span>
                  <span className="font-sans font-normal text-15 text-gray-900">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">{/* Continuation unchanged from here */}
                  <span className="font-sans font-normal text-15 text-gray-700">Shipping</span>
                  <span className="font-sans font-normal text-15 text-gray-900">${shipping.toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between">
                    <span className="font-sans font-medium text-16 text-gray-900">Total</span>
                    <span className="font-sans font-medium text-16 text-gray-900">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button
                className="w-full text-white font-sans font-medium text-16 py-3 px-6 rounded-lg hover:bg-opacity-90 transition-colors mb-4"
                style={{ backgroundColor: '#1F3044' }}
              >
                Check out
              </button>

              <div className="text-center">
                <span className="font-sans font-normal text-15 text-gray-500">or pay with PayPal</span>
              </div>

              <div className="mt-6">
                <label className="font-sans font-normal text-15 text-gray-700 mb-2 block">
                  Promo code
                </label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Enter code"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-sans text-15"
                  />
                  <button 
                    className="text-white font-sans font-medium text-15 py-2 px-4 rounded-lg hover:bg-opacity-90 transition-colors"
                    style={{ backgroundColor: '#1F3044' }}
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
