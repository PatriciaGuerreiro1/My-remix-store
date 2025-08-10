import { Link } from "react-router";
import { useState, useEffect } from "react";

export default function Header() {
  const [cartCount, setCartCount] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Function to update cart count
    const updateCartCount = () => {
      if (typeof window !== 'undefined') {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const totalItems = cart.reduce((total, item) => total + (item.quantity || 1), 0);
        setCartCount(totalItems);
      }
    };

    // Update on mount
    updateCartCount();

    // Listen for cart updates
    window.addEventListener('cartUpdated', updateCartCount);

    // Cleanup
    return () => {
      window.removeEventListener('cartUpdated', updateCartCount);
    };
  }, []);

  return (
    <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-lg sm:text-xl font-bold text-gray-900 tracking-wide">
          THE ONLINE STORE
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8 font-sans font-normal text-15 leading-5 tracking-normal">
          <Link to="/" className="text-custom-dark-blue hover:text-gray-900">Home</Link>
          <Link to="/shop" className="text-custom-dark-blue hover:text-gray-900">Shop</Link>
          <Link to="/about" className="text-custom-dark-blue hover:text-gray-900">About</Link>
          <Link to="/contact" className="text-custom-dark-blue hover:text-gray-900">Contact</Link>
          <Link to="/blog" className="text-custom-dark-blue hover:text-gray-900">Blog</Link>
        </nav>

        {/* Icons */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          
          <button className="hidden sm:block p-2 hover:bg-gray-100 rounded-full">
            <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </button>
          
          <Link to="/cart" className="relative p-2 hover:bg-gray-100 rounded-full">
            <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium" style={{ backgroundColor: '#1F3044', fontSize: '11px' }}>
                {cartCount}
              </span>
            )}
          </Link>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-full"
          >
            <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <nav className="lg:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
          <div className="flex flex-col space-y-3 font-sans font-normal text-15">
            <Link to="/" className="text-custom-dark-blue hover:text-gray-900 py-2" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
            <Link to="/shop" className="text-custom-dark-blue hover:text-gray-900 py-2" onClick={() => setIsMobileMenuOpen(false)}>Shop</Link>
            <Link to="/about" className="text-custom-dark-blue hover:text-gray-900 py-2" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
            <Link to="/contact" className="text-custom-dark-blue hover:text-gray-900 py-2" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
            <Link to="/blog" className="text-custom-dark-blue hover:text-gray-900 py-2" onClick={() => setIsMobileMenuOpen(false)}>Blog</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
