import React from 'react';
import { createRoot } from 'react-dom/client';
import ProductCard from './components/ProductCard.jsx';
import './styles.css';

const products = [
  {
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 45,
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85',
    inStock: true,
  },
  {
    name: 'Running Shoes',
    category: 'Sports',
    price: 80,
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85',
    inStock: false,
  },
  {
    name: 'Travel Backpack',
    category: 'Accessories',
    price: 35,
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85',
    inStock: true,
  },
];

function Main() {
  return (
    <main className="page-shell">
      <header className="page-header">
        <p className="page-header__eyebrow">A few things you might like</p>
        <h1>Our Products</h1>
        <p className="page-header__description">
          Browse our selection and find your next favorite.
        </p>
      </header>

      <section className="product-grid" aria-label="Products">
        {products.map((product) => (
          <ProductCard key={product.name} {...product} />
        ))}
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<Main />);
