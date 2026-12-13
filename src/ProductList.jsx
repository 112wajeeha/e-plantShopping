import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './App.css';

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      { name: 'Snake Plant', image: 'https://loremflickr.com/400/300/snakeplant?lock=1', description: 'Produces oxygen at night, improving air quality.', cost: '$15' },
      { name: 'Spider Plant', image: 'https://loremflickr.com/400/300/spiderplant?lock=2', description: 'Filters formaldehyde and xylene from the air.', cost: '$12' },
      { name: 'Peace Lily', image: 'https://loremflickr.com/400/300/peacelily?lock=3', description: 'Removes mold spores and purifies the air.', cost: '$18' },
      { name: 'Boston Fern', image: 'https://loremflickr.com/400/300/fern?lock=4', description: 'Adds humidity to the air and removes toxins.', cost: '$20' },
      { name: 'Rubber Plant', image: 'https://loremflickr.com/400/300/rubberplant?lock=5', description: 'Easy to care for and effective at absorbing toxins.', cost: '$17' },
      { name: 'Aloe Vera', image: 'https://loremflickr.com/400/300/aloevera?lock=6', description: 'Purifies the air and its gel soothes skin burns.', cost: '$14' },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      { name: 'Lavender', image: 'https://loremflickr.com/400/300/lavender?lock=7', description: 'Calming scent, used in aromatherapy.', cost: '$20' },
      { name: 'Jasmine', image: 'https://loremflickr.com/400/300/jasmine?lock=8', description: 'Sweet-smelling flowers that perfume a room.', cost: '$18' },
      { name: 'Rosemary', image: 'https://loremflickr.com/400/300/rosemary?lock=9', description: 'Invigorating fragrance, great for cooking.', cost: '$15' },
      { name: 'Mint', image: 'https://loremflickr.com/400/300/mint,plant?lock=10', description: 'Refreshing aroma, used in teas and cooking.', cost: '$12' },
      { name: 'Lemon Balm', image: 'https://loremflickr.com/400/300/lemonbalm?lock=11', description: 'Citrus scent that repels mosquitoes.', cost: '$14' },
      { name: 'Hyacinth', image: 'https://loremflickr.com/400/300/hyacinth?lock=12', description: 'Rich floral fragrance with colorful blooms.', cost: '$22' },
    ],
  },
  {
    category: 'Medicinal Plants',
    plants: [
      { name: 'Chamomile', image: 'https://loremflickr.com/400/300/chamomile?lock=13', description: 'Used in teas to promote relaxation and sleep.', cost: '$13' },
      { name: 'Echinacea', image: 'https://loremflickr.com/400/300/echinacea?lock=14', description: 'Traditionally used to support the immune system.', cost: '$16' },
      { name: 'Peppermint', image: 'https://loremflickr.com/400/300/peppermint?lock=15', description: 'Helps with digestion and headaches.', cost: '$11' },
      { name: 'Calendula', image: 'https://loremflickr.com/400/300/calendula?lock=16', description: 'Soothes skin irritations and heals wounds.', cost: '$15' },
      { name: 'Holy Basil (Tulsi)', image: 'https://loremflickr.com/400/300/basil?lock=17', description: 'Adaptogenic herb that helps reduce stress.', cost: '$14' },
      { name: 'Feverfew', image: 'https://loremflickr.com/400/300/feverfew?lock=18', description: 'Used to relieve migraines and inflammation.', cost: '$17' },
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