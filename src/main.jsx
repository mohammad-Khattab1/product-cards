import React from 'react';
import { createRoot } from 'react-dom/client';
import ProductCard from './components/ProductCard.jsx';
import './styles.css';

const products = [
  {
    name: 'Wireless Headphones',
    description: 'Comfortable headphones for everyday use',
    price: 25,
    isAvailable: true,
  },
  {
    name: 'Keyboard',
    description: 'A compact keyboard for your desk',
    price: 40,
    isAvailable: true,
  },
  {
    name: 'Mouse',
    description: 'A wireless mouse for easy navigation',
    price: 15,
    isAvailable: false,
  },
];

function Main() {
  return (
    <main className="page-shell">
      <header className="page-header">
        <p className="page-header__eyebrow">My Small Shop</p>
        <h1>Welcome to My Small Shop</h1>
        <p className="page-header__description">
          Choose a product and update its quantity.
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
