import React from 'react';
import './ProductCard.css';

function ProductCard({ name, category, price, image, inStock }) {
  return (
    <article className="product-card">
      <div className="product-card__image-wrap">
        <img className="product-card__image" src={image} alt={name} />
        <span
          className={`product-card__badge ${inStock ? 'product-card__badge--available' : 'product-card__badge--unavailable'}`}
        >
          {inStock ? 'In Stock' : 'Out of Stock'}
        </span>
      </div>

      <div className="product-card__content">
        <p className="product-card__category">{category}</p>
        <h2 className="product-card__name">{name}</h2>
        <p className="product-card__price">${price} <span>USD</span></p>
        <button className="product-card__button" type="button" disabled={!inStock}>
          Add to Cart
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
