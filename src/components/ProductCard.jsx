import React, { useState } from 'react';
import './ProductCard.css';

function ProductCard({ name, description, price, isAvailable }) {
  const [quantity, setQuantity] = useState(0);

  return (
    <article className="product-card">
      <div className="product-card__content">
        <p
          className={`product-card__availability ${isAvailable ? 'product-card__availability--available' : 'product-card__availability--unavailable'}`}
        >
          {isAvailable ? 'In stock' : 'Out of stock'}
        </p>

        <h2 className="product-card__name">{name}</h2>
        <p className="product-card__description">{description}</p>
        <p className="product-card__price">${price}</p>

        {isAvailable ? (
          <div className="product-card__order">
            <p className="product-card__selection" aria-live="polite">
              {quantity === 0 ? 'No items selected' : 'Items selected'}
            </p>

            <div className="product-card__quantity" aria-label={`${name} quantity controls`}>
              <button
                className="product-card__quantity-button"
                type="button"
                onClick={() => setQuantity((currentQuantity) => Math.max(0, currentQuantity - 1))}
                disabled={quantity === 0}
                aria-label={`Decrease ${name} quantity`}
              >
                −
              </button>
              <span className="product-card__quantity-value" aria-label={`Quantity: ${quantity}`}>
                {quantity}
              </span>
              <button
                className="product-card__quantity-button"
                type="button"
                onClick={() => setQuantity((currentQuantity) => currentQuantity + 1)}
                aria-label={`Increase ${name} quantity`}
              >
                +
              </button>
            </div>

            {quantity > 0 && (
              <button
                className="product-card__reset"
                type="button"
                onClick={() => setQuantity(0)}
              >
                Reset
              </button>
            )}

            <p className="product-card__total" aria-live="polite">
              Total: ${price * quantity}
            </p>
          </div>
        ) : null}
      </div>
    </article>
  );
}

export default ProductCard;
