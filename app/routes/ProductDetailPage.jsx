import { redirect } from "react-router";
import { useLoaderData, Form, Link } from "react-router";
import { useState } from "react";

export const loader = async ({ params }) => {
  const res = await fetch(`https://fakestoreapi.com/products/${params.id}`);
  if (!res.ok) throw new Response("Product Not Found", { status: 404 });
  const product = await res.json();
  return product;
};

export const action = async ({ request, params }) => {
  // For now, we'll handle cart in the frontend using localStorage
  // In a real app, you'd want proper session management
  return redirect("/cart");
};

export default function ProductDetail() {
  const product = useLoaderData();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    if (typeof window !== 'undefined') {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const existingItem = cart.find(item => item.id === product.id);
      
      if (existingItem) {
        // If item exists, increase quantity
        existingItem.quantity += 1;
      } else {
        // If item doesn't exist, add it with quantity 1
        cart.push({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          quantity: 1
        });
      }
      
      localStorage.setItem('cart', JSON.stringify(cart));
      
      // Show feedback
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 2000);
      
      // Dispatch event to update cart count in header
      window.dispatchEvent(new Event('cartUpdated'));
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-4 px-4 sm:py-8 sm:px-6">
      {/* Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
        {/* Product Image */}
        <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
          <img 
            src={product.image} 
            alt={product.title}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <h1 className="font-sans font-bold text-24 sm:text-28 text-gray-900 mb-4">
            {product.title}
          </h1>
          
          <p className="font-sans font-bold text-24 sm:text-28 text-gray-900 mb-6">
            ${product.price.toFixed(2)}
          </p>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className="w-full text-white font-sans font-medium text-15 sm:text-16 py-3 sm:py-4 px-6 rounded-lg hover:bg-opacity-90 transition-colors mb-6 sm:mb-8 cursor-pointer"
            style={{ backgroundColor: isAdded ? '#22c55e' : '#1F3044' }}
          >
            {isAdded ? 'Added to cart!' : 'Add to cart'}
          </button>

          {/* Product Details Section */}
          <div className="border-t border-gray-200 pt-4 sm:pt-6">
            <h3 className="font-sans font-normal text-15 mb-4" style={{ color: '#1F3044' }}>
              Product Details
            </h3>
            <p className="font-sans font-normal text-15 text-gray-700">
              {product.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
