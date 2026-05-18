import React from 'react';
import './CheckoutWarningModal.css';

const CheckoutWarningModal = ({ isOpen, totalFormatted, onConfirm }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="checkout-modal-overlay" role="dialog" aria-modal="true">
      <div className="checkout-modal">
        <h2>Compra finalizada!</h2>
        <p>Seu pedido foi concluido com sucesso.</p>
        {totalFormatted && (
          <p className="checkout-modal-total">Total: {totalFormatted}</p>
        )}
        <button className="checkout-modal-btn" onClick={onConfirm}>
          Ok
        </button>
      </div>
    </div>
  );
};

export default CheckoutWarningModal;
