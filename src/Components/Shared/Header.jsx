import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CartIcon from '../ShoppingCart/CartIcon';
import './Header.css';

const Header = ({ searchValue = '', onSearchChange, onSearchSubmit }) => {
  const navigate = useNavigate();
  const [userProfilePhoto, setUserProfilePhoto] = useState('');
  const [userName, setUserName] = useState('');
  const [localSearchValue, setLocalSearchValue] = useState('');

  const isSearchControlled = typeof onSearchChange === 'function';
  const currentSearchValue = isSearchControlled ? searchValue : localSearchValue;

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
    navigate('/loja');
  };

  const handleCategorias = () => {
    navigate('/categorias');
  };

  const handleHome = () => {
    navigate('/home');
  };

  const handleSearchInputChange = (event) => {
    const value = event.target.value;

    if (isSearchControlled) {
      onSearchChange(value);
      return;
    }

    setLocalSearchValue(value);
  };

  const handleSearchSubmit = () => {
    const normalizedSearch = currentSearchValue.trim();

    if (typeof onSearchSubmit === 'function') {
      onSearchSubmit(normalizedSearch);
      return;
    }

    if (!normalizedSearch) {
      return;
    }

    navigate(`/pesquisa?q=${encodeURIComponent(normalizedSearch)}`);
  };

  const handleSearchKeyDown = (event) => {
    if (event.key === 'Enter') {
      handleSearchSubmit();
    }
  };

  return (
    <header className="header">
      <div className="top-bar">
        <button className="logo-button" onClick={handleHome}>MercadoShop</button>

        <div className="search-container">
          <input
            type="text"
            placeholder="Buscar produtos, marcas e muito mais..."
            className="search"
            value={currentSearchValue}
            onChange={handleSearchInputChange}
            onKeyDown={handleSearchKeyDown}
          />
          <button type="button" className="search-button" onClick={handleSearchSubmit}>
            Pesquisar
          </button>
        </div>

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
          <CartIcon />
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
