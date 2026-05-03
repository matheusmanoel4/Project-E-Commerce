import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './CartIcon.css';

const CartIcon = () => {
  const navigate = useNavigate();
  const [itemCount, setItemCount] = useState(0);

  useEffect(() => {
    const updateCount = () => {
      const cart = localStorage.getItem('shoppingCart');
      if (cart) {
        try {
          const items = JSON.parse(cart);
          const count = items.reduce((sum, item) => sum + item.quantity, 0);
          setItemCount(count);
        } catch (e) {
          setItemCount(0);
        }
      } else {
        setItemCount(0);
      }
    };

    updateCount();
    window.addEventListener('storage', updateCount);
    window.addEventListener('cartUpdated', updateCount);

    return () => {
      window.removeEventListener('storage', updateCount);
      window.removeEventListener('cartUpdated', updateCount);
    };
  }, []);

  return (
    <button className="cart-icon-button" onClick={() => navigate('/carrinho')} title="Ir para carrinho">
      <span className="cart-label">Carrinho</span>
      {itemCount > 0 && (
        <span className="cart-badge">{itemCount > 99 ? '99+' : itemCount}</span>
      )}
    </button>
  );
};

export default CartIcon;
