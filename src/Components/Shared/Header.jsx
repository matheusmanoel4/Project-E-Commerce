import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userId');
    navigate('/login');
  };

  const handleConta = () => {
    navigate('/conta');
  };

  const handleVender = () => {
    navigate('/vender');
  };

  const handleCategorias = () => {
    navigate('/categorias');
  };

  return (
    <header className="header">
      <div className="top-bar">
        <h2 className="logo">MercadoShop</h2>

        <input
          type="text"
          placeholder="Buscar produtos, marcas e muito mais..."
          className="search"
        />

        <div className="menu-right">
          <button onClick={handleConta}>Minha Conta</button>
          <button>Compras</button>
          <button>Favoritos</button>
          <button onClick={handleLogout}>Sair</button>
        </div>
      </div>

      <div className="categories">
        <button onClick={handleCategorias}>Categorias</button>
        <button>Ofertas</button>
        <button>Cupons</button>
        <button>Supermercado</button>
        <button>Moda</button>
        <button onClick={handleVender}>Vender</button>
        <button>Contato</button>
      </div>
    </header>
  );
};

export default Header;
