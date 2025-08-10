import React, { useEffect, useState } from "react";
import { Link } from "react-router";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [sort, setSort] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    async function fetchProducts() {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setProducts(data);
      
      // Extract unique categories
      const uniqueCategories = [...new Set(data.map(p => p.category))];
      setCategories(uniqueCategories);
    }
    fetchProducts();
  }, []);

  let filtered = [...products];
  if (category) filtered = filtered.filter((p) => p.category === category);
  if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);

  const perPage = 9;
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);
  const totalPages = Math.ceil(filtered.length / perPage);

  return (
    <div className="max-w-7xl mx-auto py-4 px-4 sm:py-8 sm:px-6">
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-12">
        {/* Main Content - Product Grid */}
        <main className="flex-1 order-1 lg:order-1">
          {/* Top Bar with Sort and Results Info */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
            {/* Sort Section */}
            <div>
              <select 
                onChange={(e) => setSort(e.target.value)} 
                value={sort}
                className="w-full sm:max-w-[104px] px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Sort by</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            {/* Results Info */}
            <div>
              <p className="font-sans font-normal text-15 leading-5 tracking-normal text-left sm:text-right text-custom-dark-blue">
                Showing {((page - 1) * perPage) + 1} to {Math.min(page * perPage, filtered.length)} of {filtered.length} results
              </p>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
            {paginated.map((product) => (
              <div key={product.id} className="group">
                <Link to={`/products/${product.id}`} className="block">
                  <div className="bg-gray-100 rounded-lg overflow-hidden mb-3 aspect-square">
                    <img 
                      src={product.image} 
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                  </div>
                  <h3 className="font-sans font-normal text-16 leading-none tracking-normal text-gray-900 mb-1 line-clamp-2">
                    {product.title}
                  </h3>
                  <p className="font-sans font-normal text-16 leading-none tracking-normal text-gray-900">
                    ${product.price.toFixed(2)}
                  </p>
                </Link>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center lg:justify-end items-center gap-2">
              {/* Left chevron - only show if more than 5 pages */}
              {totalPages > 5 && (
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="text-sm font-medium transition-colors bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center cursor-pointer"
                  style={{ 
                    width: '36px', 
                    height: '36px', 
                    borderRadius: '8px', 
                    padding: '8px'
                  }}
                >
                  <svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 9L1 5L5 1" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              )}

              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`text-sm font-medium transition-colors cursor-pointer ${
                    page === i + 1
                      ? "text-white"
                      : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                  }`}
                  style={{ 
                    width: '36px', 
                    height: '36px', 
                    borderRadius: '8px', 
                    padding: '8px',
                    backgroundColor: page === i + 1 ? '#1F3044' : 'white',
                    border: page === i + 1 ? 'none' : '1px solid #d1d5db'
                  }}
                >
                  {i + 1}
                </button>
              ))}

              {/* Right chevron - only show if more than 5 pages */}
              {totalPages > 5 && (
                <button
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  disabled={page === totalPages}
                  className="text-sm font-medium transition-colors bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center cursor-pointer"
                  style={{ 
                    width: '36px', 
                    height: '36px', 
                    borderRadius: '8px', 
                    padding: '8px'
                  }}
                >
                  <svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 1L5 5L1 9" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              )}
            </div>
          )}
        </main>

        {/* Categories Sidebar - Mobile: Bottom, Desktop: Right */}
        <aside className="w-full lg:w-64 lg:flex-shrink-0 order-2 lg:order-2">
          <div className="mb-6 lg:mb-8 pb-4 border-b border-black mt-4">
            <h3 className="text-sm font-medium text-gray-900 mb-4">Categories</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-2 lg:space-y-2 lg:gap-0">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="category"
                  value=""
                  checked={category === ""}
                  onChange={(e) => setCategory(e.target.checked ? "" : category)}
                  className="mr-2"
                />
                <span className="text-sm text-gray-700">Category 1</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="category"
                  value="electronics"
                  checked={category === "electronics"}
                  onChange={(e) => setCategory(e.target.checked ? "electronics" : "")}
                  className="mr-2"
                />
                <span className="text-sm text-gray-700">Category 2</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="category"
                  value="jewelery"
                  checked={category === "jewelery"}
                  onChange={(e) => setCategory(e.target.checked ? "jewelery" : "")}
                  className="mr-2"
                />
                <span className="text-sm text-gray-700">Category 3</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="category"
                  value="men's clothing"
                  checked={category === "men's clothing"}
                  onChange={(e) => setCategory(e.target.checked ? "men's clothing" : "")}
                  className="mr-2"
                />
                <span className="text-sm text-gray-700">Category 4</span>
              </label>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
