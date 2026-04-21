import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();
  const [userProfilePhoto, setUserProfilePhoto] = useState('');
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const email = localStorage.getItem('userEmail') || '';
    const name = localStorage.getItem('userName') || '';
    const photo = email ? localStorage.getItem(`userProfilePhoto_${email}`) || '' : '';
    setUserProfilePhoto(photo);
    setUserName(name);
  }, []);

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

  const handleHome = () => {
    navigate('/home');
  };

  return (
    <header className="header">
      <div className="top-bar">
        <button className="logo-button" onClick={handleHome}>MercadoShop</button>

        <input
          type="text"
          placeholder="Buscar produtos, marcas e muito mais..."
          className="search"
        />

        <div className="menu-right">
          <div className="user-profile-menu">
            {userProfilePhoto ? (
              <img src={userProfilePhoto} alt="Avatar" className="header-avatar" />
            ) : (
              <div className="header-avatar-placeholder">{userName.charAt(0).toUpperCase()}</div>
            )}
            <span className="user-name-header">{userName || 'Usuário'}</span>
          </div>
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
