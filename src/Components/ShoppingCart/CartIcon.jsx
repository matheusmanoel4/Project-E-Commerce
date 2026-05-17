import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCartItemCount, subscribeCart } from '../../utils/cartUtils';
import './CartIcon.css';

const CartIcon = () => {
  const navigate = useNavigate();
  const [itemCount, setItemCount] = useState(0);

  useEffect(() => {
    setItemCount(getCartItemCount());

    return subscribeCart((items) => {
      const count = items.reduce((sum, item) => sum + item.quantity, 0);
      setItemCount(count);
    });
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
