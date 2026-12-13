import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './App.css';

// Builds a self-contained thumbnail (no external image host, so it always loads)
const makeImage = (emoji, bg) =>
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="${bg}"/><text x="200" y="195" font-size="130" text-anchor="middle">${emoji}</text></svg>`
  );

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      { name: 'Snake Plant', image: makeImage('🪴', '#c8e6c9'), description: 'Produces oxygen at night, improving air quality.', cost: '$15' },
      { name: 'Spider Plant', image: makeImage('🪴', '#dcedc8'), description: 'Filters formaldehyde and xylene from the air.', cost: '$12' },
      { name: 'Peace Lily', image: makeImage('🪴', '#b2dfdb'), description: 'Removes mold spores and purifies the air.', cost: '$18' },
      { name: 'Boston Fern', image: makeImage('🪴', '#e8f5e9'), description: 'Adds humidity to the air and removes toxins.', cost: '$20' },
      { name: 'Rubber Plant', image: makeImage('🪴', '#f0f4c3'), description: 'Easy to care for and effective at absorbing toxins.', cost: '$17' },
      { name: 'Aloe Vera', image: makeImage('🪴', '#c5e1a5'), description: 'Purifies the air and its gel soothes skin burns.', cost: '$14' },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      { name: 'Lavender', image: makeImage('🌸', '#e1bee7'), description: 'Calming scent, used in aromatherapy.', cost: '$20' },
      { name: 'Jasmine', image: makeImage('🌸', '#f8bbd0'), description: 'Sweet-smelling flowers that perfume a room.', cost: '$18' },
      { name: 'Rosemary', image: makeImage('🌸', '#d1c4e9'), description: 'Invigorating fragrance, great for cooking.', cost: '$15' },
      { name: 'Mint', image: makeImage('🌸', '#ffe0b2'), description: 'Refreshing aroma, used in teas and cooking.', cost: '$12' },
      { name: 'Lemon Balm', image: makeImage('🌸', '#fff9c4'), description: 'Citrus scent that repels mosquitoes.', cost: '$14' },
      { name: 'Hyacinth', image: makeImage('🌸', '#f3e5f5'), description: 'Rich floral fragrance with colorful blooms.', cost: '$22' },
    ],
  },
  {
    category: 'Medicinal Plants',
    plants: [
      { name: 'Chamomile', image: makeImage('🌿', '#b3e5fc'), description: 'Used in teas to promote relaxation and sleep.', cost: '$13' },
      { name: 'Echinacea', image: makeImage('🌿', '#c8e6c9'), description: 'Traditionally used to support the immune system.', cost: '$16' },
      { name: 'Peppermint', image: makeImage('🌿', '#ffccbc'), description: 'Helps with digestion and headaches.', cost: '$11' },
      { name: 'Calendula', image: makeImage('🌿', '#ffecb3'), description: 'Soothes skin irritations and heals wounds.', cost: '$15' },
      { name: 'Holy Basil (Tulsi)', image: makeImage('🌿', '#dcedc8'), description: 'Adaptogenic herb that helps reduce stress.', cost: '$14' },
      { name: 'Feverfew', image: makeImage('🌿', '#d7ccc8'), description: 'Used to relieve migraines and inflammation.', cost: '$17' },
    ],
  },
];

function ProductList({ onHomeClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});

  const calculateTotalQuantity = () =>
    cartItems ? cartItems.reduce((total, item) => total + item.quantity, 0) : 0;

  const handleAddToCart = (product) => {
    dispatch(addItem(product));
    setAddedToCart((prevState) => ({ ...prevState, [product.name]: true }));
  };

  // Button stays disabled only while the plant is actually in the cart
  const isAdded = (name) =>
    !!addedToCart[name] && cartItems.some((item) => item.name === name);

  const handleHomeClick = (e) => {
    e.preventDefault();
    onHomeClick();
  };
  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };
  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };
  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  return (
    <div>
      <div className="navbar">
        <a href="/" className="navbar-brand" onClick={handleHomeClick}>
          🌿 Paradise Nursery
        </a>
        <div className="navbar-links">
          <a href="/" onClick={handleHomeClick}>Home</a>
          <a href="/" onClick={handlePlantsClick}>Plants</a>
          <a href="/" className="cart-link" onClick={handleCartClick} aria-label="Cart">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" height="42" width="42">
              <rect width="156" height="156" fill="none"></rect>
              <circle cx="80" cy="216" r="12"></circle>
              <circle cx="184" cy="216" r="12"></circle>
              <path
                d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8"
                fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"
              ></path>
            </svg>
            <span className="cart_quantity_count">{calculateTotalQuantity()}</span>
          </a>
        </div>
      </div>

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((category, index) => (
            <div key={index}>
              <h1>{category.category}</h1>
              <div className="product-list">
                {category.plants.map((plant, plantIndex) => (
                  <div className="product-card" key={plantIndex}>
                    <img className="product-image" src={plant.image} alt={plant.name} />
                    <div className="product-title">{plant.name}</div>
                    <div className="product-description">{plant.description}</div>
                    <div className="product-cost">{plant.cost}</div>
                    <button
                      className={`product-button ${isAdded(plant.name) ? 'added-to-cart' : ''}`}
                      onClick={() => handleAddToCart(plant)}
                      disabled={isAdded(plant.name)}
                    >
                      {isAdded(plant.name) ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;