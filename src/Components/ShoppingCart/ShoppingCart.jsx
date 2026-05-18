import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Header from '../Shared/Header';
import CheckoutWarningModal from '../Shared/CheckoutWarningModal';
import { FiTrash2, FiMinus, FiPlus, FiShoppingCart, FiArrowLeft } from 'react-icons/fi';
import { clearCart as clearCartStore, getCart, saveCart, subscribeCart } from '../../utils/cartUtils';
import './ShoppingCart.css';

const ShoppingCart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState(() => getCart());
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [checkoutTotal, setCheckoutTotal] = useState('');

  useEffect(() => {
    return subscribeCart((items) => {
      setCartItems(items);
    });
  }, []);

  const brlFormatter = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const updateCartItems = (updater) => {
    const nextCart = updater(getCart());
    saveCart(nextCart);
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeItem(productId);
      return;
    }

    updateCartItems((items) => items.map((item) => (
      String(item.id) === String(productId)
        ? { ...item, quantity: newQuantity }
        : item
    )));
  };

  const removeItem = (productId) => {
    updateCartItems((items) => items.filter((item) => String(item.id) !== String(productId)));
  };

  const clearCart = () => {
    if (window.confirm('Tem certeza que deseja limpar o carrinho?')) {
      clearCartStore();
    }
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      alert('Seu carrinho está vazio!');
      return;
    }

    const userId = localStorage.getItem('userId');
    const authToken = localStorage.getItem('authToken');

    if (!userId || !authToken) {
      alert('Faça login novamente para finalizar a compra.');
      return;
    }

    const payload = {
      usuario_id: Number(userId),
      itens: cartItems.map((item) => ({
        produto_id: Number(item.id),
        quantidade: Number(item.quantity)
      }))
    };

    try {
      setCheckoutLoading(true);
      const response = await axios.post('/api/sales/checkout', payload, {
        headers: { Authorization: `Bearer ${authToken}` }
      });

      clearCartStore();
      const totalPago = response.data?.total ?? total;
      setCheckoutTotal(brlFormatter.format(totalPago));
      setCheckoutModalOpen(true);
    } catch (error) {
      console.error('Erro ao finalizar checkout:', error);
      alert('Não foi possível finalizar a compra, verifique o estoque e tente novamente.');
    } finally {
      setCheckoutLoading(false);
    }
  };

  const handleCheckoutModalConfirm = () => {
    setCheckoutModalOpen(false);
    navigate('/home');
  };

  return (
    <div className="shopping-cart-container">
      <Header />
      <CheckoutWarningModal
        isOpen={checkoutModalOpen}
        totalFormatted={checkoutTotal}
        onConfirm={handleCheckoutModalConfirm}
      />
      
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
                    disabled={checkoutLoading}
                  >
                    {checkoutLoading ? 'Finalizando...' : 'Finalizar Compra'}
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
