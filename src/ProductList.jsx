import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalCartQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const plantsArray = [
    {
      category: 'Plantas Purificadoras de Aire',
      plants: [
        {
          name: 'Lengua de Suegra (Sansevieria)',
          image: './images/sansevieria.svg',
          description: 'Produce oxígeno por la noche y filtra toxinas del aire.',
          cost: '$15',
        },
        {
          name: 'Lirio de la Paz',
          image: './images/lirio-paz.svg',
          description: 'Elegantes flores blancas que ayudan a purificar ambientes interiores.',
          cost: '$18',
        },
        {
          name: 'Cinta (Malamadre)',
          image: './images/cinta.svg',
          description: 'Muy resistente, ideal para principiantes y espacios luminosos.',
          cost: '$12',
        },
      ],
    },
    {
      category: 'Plantas Aromáticas',
      plants: [
        {
          name: 'Lavanda',
          image: './images/lavanda.svg',
          description: 'Aroma relajante que aporta frescura y tranquilidad al hogar.',
          cost: '$20',
        },
        {
          name: 'Jazmín de Interior',
          image: './images/jazmin.svg',
          description: 'Delicadas flores blancas con fragancia dulce y natural.',
          cost: '$22',
        },
        {
          name: 'Romero',
          image: './images/romero.svg',
          description: 'Planta aromática versátil para cocina e interiores soleados.',
          cost: '$14',
        },
      ],
    },
    {
      category: 'Plantas de Bajo Mantenimiento',
      plants: [
        {
          name: 'Poto Dorado',
          image: './images/poto.svg',
          description: 'Enredadera de rápido crecimiento que tolera poca luz.',
          cost: '$13',
        },
        {
          name: 'Planta ZZ (Zamioculcas)',
          image: './images/zz.svg',
          description: 'Hojas brillantes y gran resistencia con riego mínimo.',
          cost: '$25',
        },
        {
          name: 'Aloe Vera',
          image: './images/aloe.svg',
          description: 'Suculenta medicinal de fácil cuidado y múltiples usos.',
          cost: '$16',
        },
      ],
    },
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const isAddedToCart = (plantName) => {
    return cartItems.some((item) => item.name === plantName);
  };

  const handleHomeNav = (e) => {
    e.preventDefault();
    setShowCart(false);
    onHomeClick();
  };

  const handlePlantsNav = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleCartNav = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  return (
    <div className="product-page">
      <nav className="navbar">
        <div className="navbar-brand">
          <a href="#inicio" onClick={handleHomeNav} className="brand-link">
            <span className="brand-icon" aria-hidden="true">🌿</span>
            <div>
              <h3 className="brand-title">Paradise Nursery</h3>
              <span className="brand-subtitle">Plantas de Interior</span>
            </div>
          </a>
        </div>

        <div className="navbar-links">
          <a
            href="#inicio"
            onClick={handleHomeNav}
            className="nav-link"
          >
            Inicio
          </a>
          <a
            href="#plantas"
            onClick={handlePlantsNav}
            className={`nav-link ${!showCart ? 'active' : ''}`}
          >
            Plantas
          </a>
          <a
            href="#carrito"
            onClick={handleCartNav}
            className={`nav-link cart-link ${showCart ? 'active' : ''}`}
            aria-label="Carrito de compras"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="26"
              height="26"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span className="cart-count">{totalCartQuantity}</span>
          </a>
        </div>
      </nav>

      {!showCart ? (
        <main className="product-grid-container">
          {plantsArray.map((categoryGroup) => (
            <section key={categoryGroup.category} className="category-section">
              <h2 className="category-title">{categoryGroup.category}</h2>
              <div className="product-list">
                {categoryGroup.plants.map((plant) => {
                  const added = isAddedToCart(plant.name);
                  return (
                    <article key={plant.name} className="product-card">
                      <img
                        className="product-image"
                        src={plant.image}
                        alt={plant.name}
                      />
                      <h3 className="product-title">{plant.name}</h3>
                      <p className="product-description">{plant.description}</p>
                      <p className="product-price">{plant.cost}</p>
                      <button
                        className={`product-button ${added ? 'added-to-cart' : ''}`}
                        onClick={() => handleAddToCart(plant)}
                        disabled={added}
                      >
                        {added ? 'Añadido a la cesta' : 'Añadir a la cesta'}
                      </button>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </main>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
