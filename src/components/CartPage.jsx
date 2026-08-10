import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/CartPage.css';

function CartPage() {
  const { cart, updateQuantity, removeFromCart } = useCart();

  const calculateTotal = () => {
    return cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  };

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="empty-cart-page">
          <p>Your cart is empty</p>

          <Link to="/" className="continue-shopping-btn">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-page-content">

          {cart.map((item) => (
            <div key={item.id} className="cart-page-item">

              <img
                src={item.image}
                alt={item.name}
                className="cart-page-item-image"
              />

              <div className="cart-page-item-details">
                <h3>{item.name}</h3>

                <p>
                  ${Number(item.price).toFixed(2)}
                </p>

                <p>
                  Subtotal: $
                  {(item.price * item.quantity).toFixed(2)}
                </p>
              </div>

              <div className="cart-page-quantity">
                <button
                  onClick={() =>
                    updateQuantity(
                      item.id,
                      item.quantity - 1
                    )
                  }
                >
                  −
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() =>
                    updateQuantity(
                      item.id,
                      item.quantity + 1
                    )
                  }
                >
                  +
                </button>
              </div>

              <button
                className="cart-page-remove"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>

            </div>
          ))}

          <div className="cart-page-total">
            <h2>
              Total: ${calculateTotal().toFixed(2)}
            </h2>
          </div>

          <div className="cart-page-actions">
            <Link
              to="/"
              className="continue-shopping-btn"
            >
              Continue Shopping
            </Link>

            <button className="checkout-btn">
              Checkout
            </button>
          </div>

        </div>
      )}
    </div>
  );
}

export default CartPage;