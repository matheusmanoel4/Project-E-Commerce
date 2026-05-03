import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../Shared/Header';
import { FiTrash2, FiMinus, FiPlus, FiShoppingCart, FiArrowLeft } from 'react-icons/fi';
import './ShoppingCart.css';

const ShoppingCart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const hasLoadedCart = useRef(false);

  useEffect(() => {
    const savedCart = localStorage.getItem('shoppingCart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error('Erro ao carregar carrinho:', e);
        setCartItems([]);
      }
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!hasLoadedCart.current) {
      hasLoadedCart.current = true;
      return;
    }

    localStorage.setItem('shoppingCart', JSON.stringify(cartItems));
  }, [cartItems]);

  const brlFormatter = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeItem(productId);
      return;
    }
    setCartItems(cartItems.map(item =>
      item.id === productId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeItem = (productId) => {
    setCartItems(cartItems.filter(item => item.id !== productId));
  };

  const clearCart = () => {
    if (window.confirm('Tem certeza que deseja limpar o carrinho?')) {
      setCartItems([]);
    }
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Seu carrinho está vazio!');
      return;
    }
    alert('Funcionalidade de checkout em desenvolvimento!');
  };

  if (loading) {
    return (
      <div className="shopping-cart-container">
        <Header />
        <div className="loading">Carregando carrinho...</div>
      </div>
    );
  }

  return (
    <div className="shopping-cart-container">
      <Header />
      
      <div className="cart-wrapper">
        {/* Header do Carrinho */}
        <div className="cart-header">
          <button className="back-button" onClick={() => navigate('/home')}>
            <FiArrowLeft /> Voltar para loja
          </button>
          <h1>
            <FiShoppingCart className="cart-icon" />
            Carrinho de Compras
          </h1>
        </div>

        {/* Conteúdo do Carrinho */}
        <div className="cart-content">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <FiShoppingCart className="empty-cart-icon" />
              <h2>Seu carrinho está vazio</h2>
              <p>Adicione produtos para começar suas compras</p>
              <button className="btn-continue-shopping" onClick={() => navigate('/home')}>
                Continuar Comprando
              </button>
            </div>
          ) : (
            <>
              {/* Lista de Produtos */}
              <div className="cart-items-section">
                <div className="section-header">
                  <h2>Produtos ({cartItems.length})</h2>
                  <button className="btn-clear-cart" onClick={clearCart}>
                    Limpar Carrinho
                  </button>
                </div>

                <div className="cart-items-list">
                  {cartItems.map((item) => (
                    <div key={item.id} className="cart-item">
                      <div className="item-image">
                        {item.image ? (
                          <img src={item.image} alt={item.name} />
                        ) : (
                          <div className="placeholder-image">
                            <FiShoppingCart />
                          </div>
                        )}
                      </div>

                      <div className="item-info">
                        <h3>{item.name}</h3>
                        {item.description && (
                          <p className="item-description">{item.description}</p>
                        )}
                        <span className="item-price">
                          {brlFormatter.format(item.price)}
                        </span>
                      </div>

                      <div className="item-quantity">
                        <button
                          className="qty-btn"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <FiMinus />
                        </button>
                        <input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => {
                            const value = parseInt(e.target.value) || 1;
                            updateQuantity(item.id, value);
                          }}
                          className="qty-input"
                        />
                        <button
                          className="qty-btn"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <FiPlus />
                        </button>
                      </div>

                      <div className="item-subtotal">
                        <p className="subtotal-label">Subtotal</p>
                        <p className="subtotal-value">
                          {brlFormatter.format(item.price * item.quantity)}
                        </p>
                      </div>

                      <button
                        className="btn-remove-item"
                        onClick={() => removeItem(item.id)}
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Resumo da Compra */}
              <div className="cart-summary">
                <h2>Resumo da Compra</h2>
                <div className="summary-item">
                  <span>Subtotal:</span>
                  <span>{brlFormatter.format(total)}</span>
                </div>
                <div className="summary-item">
                  <span>Frete:</span>
                  <span className="frete-text">Calculado no checkout</span>
                </div>
                <div className="summary-item">
                  <span>Desconto:</span>
                  <span className="discount-text">R$ 0,00</span>
                </div>
                <div className="summary-divider"></div>
                <div className="summary-total">
                  <span>Total:</span>
                  <span className="total-value">{brlFormatter.format(total)}</span>
                </div>

                <div className="checkout-actions">
                  <button
                    className="btn-checkout"
                    onClick={handleCheckout}
                  >
                    Finalizar Compra
                  </button>
                  <button
                    className="btn-continue"
                    onClick={() => navigate('/home')}
                  >
                    Continuar Comprando
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;
