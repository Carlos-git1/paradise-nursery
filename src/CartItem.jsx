import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './CartItem.css';

function CartItem({ onContinueShopping }) {
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const [checkoutMessage, setCheckoutMessage] = useState('');

  const parseCost = (cost) => {
    if (typeof cost === 'number') return cost;
    return parseFloat(String(cost).replace(/[^0-9.]/g, '')) || 0;
  };

  const calculateTotalAmount = () => {
    return cart.reduce(
      (total, item) => total + parseCost(item.cost) * item.quantity,
      0
    );
  };

  const calculateTotalPlants = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const calculateTotalCost = (item) => {
    return parseCost(item.cost) * item.quantity;
  };

  const handleContinueShopping = (e) => {
    onContinueShopping(e);
  };

  const handleCheckoutShopping = () => {
    setCheckoutMessage('Próximamente: la funcionalidad de pago estará disponible muy pronto.');
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  return (
    <div className="cart-container">
      <div className="cart-summary-header">
        <h2>Carrito de Compras</h2>
        <p className="cart-total-plants">
          Total de plantas en la cesta: <strong>{calculateTotalPlants()}</strong>
        </p>
        <p className="cart-total-amount">
          Importe total del carrito: <strong>${calculateTotalAmount().toFixed(2)}</strong>
        </p>
      </div>

      {cart.length === 0 ? (
        <div className="cart-empty">
          <p>Tu cesta de compras está vacía.</p>
        </div>
      ) : (
        <div className="cart-items-list">
          {cart.map((item) => (
            <div className="cart-item" key={item.name}>
              <img
                className="cart-item-image"
                src={item.image}
                alt={item.name}
              />
              <div className="cart-item-details">
                <h3 className="cart-item-name">{item.name}</h3>
                <p className="cart-item-cost">Precio unitario: {item.cost}</p>
                <div className="cart-item-quantity">
                  <button
                    className="cart-item-button cart-item-button-dec"
                    onClick={() => handleDecrement(item)}
                    aria-label={`Disminuir cantidad de ${item.name}`}
                  >
                    -
                  </button>
                  <span className="cart-item-quantity-value">{item.quantity}</span>
                  <button
                    className="cart-item-button cart-item-button-inc"
                    onClick={() => handleIncrement(item)}
                    aria-label={`Aumentar cantidad de ${item.name}`}
                  >
                    +
                  </button>
                </div>
                <p className="cart-item-total">
                  Subtotal: <strong>${calculateTotalCost(item).toFixed(2)}</strong>
                </p>
                <button
                  className="cart-item-delete"
                  onClick={() => handleRemove(item)}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {checkoutMessage && (
        <div className="checkout-message" role="status">
          {checkoutMessage}
        </div>
      )}

      <div className="continue_shopping_btn">
        <button
          className="get-started-button continue-btn"
          onClick={handleContinueShopping}
        >
          Continuar comprando
        </button>
        <button
          className="get-started-button checkout-btn"
          onClick={handleCheckoutShopping}
        >
          Pagar
        </button>
      </div>
    </div>
  );
}

export default CartItem;
