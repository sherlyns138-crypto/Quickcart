import { useState } from 'react';
import { useCart } from '../context/CartContext';
import ProductList from './ProductList';

function HomePage({ products, searchTerm }) {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    ...Array.from(new Set(products.map((product) => product.category))),
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      searchTerm.length === 0 ||
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="home-page">
      <div className="category-bar">
        {categories.map((category) => (
          <button
            key={category}
            className={`category-chip ${
              selectedCategory === category ? 'active' : ''
            }`}
            type="button"
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {selectedCategory !== 'All' && (
        <p className="filter-info">
          Showing {selectedCategory} products
        </p>
      )}

      {searchTerm && (
        <p className="search-results">
          Found {filteredProducts.length} products
        </p>
      )}

      <ProductList
        products={filteredProducts}
        onAddToCart={addToCart}
      />

      {filteredProducts.length === 0 && (
        <p className="no-results">No products found</p>
      )}
    </div>
  );
}

export default HomePage;