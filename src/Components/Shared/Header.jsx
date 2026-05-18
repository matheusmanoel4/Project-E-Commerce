import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import CartIcon from '../ShoppingCart/CartIcon';
import './Header.css';

const Header = ({ searchValue = '', onSearchChange, onSearchSubmit }) => {
  const navigate = useNavigate();
  const [userProfilePhoto, setUserProfilePhoto] = useState('');
  const [userName, setUserName] = useState('');
  const [localSearchValue, setLocalSearchValue] = useState('');
  const [categories, setCategories] = useState([]);

  const isSearchControlled = typeof onSearchChange === 'function';
  const currentSearchValue = isSearchControlled ? searchValue : localSearchValue;

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    const authToken = localStorage.getItem('authToken');

    if (!userId || !authToken) {
      setUserProfilePhoto('');
      setUserName('');
      return;
    }

    const loadUser = async () => {
      try {
        const response = await axios.get(`/api/users/${userId}`, {
          headers: { Authorization: `Bearer ${authToken}` }
        });
        const user = response.data || {};
        const name = `${user.name || ''} ${user.last_name || user.surname || ''}`.trim();
        setUserName(name);
        setUserProfilePhoto('');
      } catch {
        setUserProfilePhoto('');
        setUserName('');
      }
    };

    loadUser();
  }, []);

  useEffect(() => {
    let cancelled = false;

    const loadCategories = async () => {
      try {
        const resp = await axios.get('/api/categories');
        if (!cancelled && Array.isArray(resp.data)) {
          setCategories(resp.data);
        }
      } catch {
        if (!cancelled) {
          setCategories([]);
        }
      }
    };

    loadCategories();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userId');
    navigate('/login');
  };

  const handleConta = () => {
    navigate('/conta');
  };

  const handleVender = () => {
    navigate('/loja');
  };

  const handleFavoritos = () => {
    navigate('/favoritos');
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

  const handleCategoryShortcut = (categoryName) => {
    const normalizedName = categoryName.trim().toLowerCase();
    const match = categories.find((category) => {
      const description = String(category.description || category.title || category.name || '').trim().toLowerCase();
      return description === normalizedName;
    });

    if (match && match.id !== undefined && match.id !== null) {
      navigate(`/pesquisa?category=${match.id}&catName=${encodeURIComponent(categoryName)}`);
      return;
    }

    navigate(`/pesquisa?q=${encodeURIComponent(categoryName)}`);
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
          <div className="user-profile-menu-container">
            <div className="user-profile-menu">
              {userProfilePhoto ? (
                <img src={userProfilePhoto} alt="Avatar" className="header-avatar" />
              ) : (
                <div className="header-avatar-placeholder">{userName.charAt(0).toUpperCase()}</div>
              )}
              <span className="user-name-header">{userName || 'Usuário'}</span>
            </div>
            <div className="user-menu-dropdown">
              <button onClick={handleConta} className="dropdown-item">Minha Conta</button>
              <button onClick={handleLogout} className="dropdown-item">Sair</button>
            </div>
          </div>
          <CartIcon />
          <button onClick={handleFavoritos}>Favoritos</button>
        </div>
      </div>

      <div className="categories">
        <button onClick={handleCategorias}>Categorias</button>
        <button>Ofertas</button>
        <button>Cupons</button>
        <button onClick={() => handleCategoryShortcut('Supermercado')}>Supermercado</button>
        <button onClick={() => handleCategoryShortcut('Moda')}>Moda</button>
        <button onClick={handleVender}>Vender</button>
        <button>Contato</button>
      </div>
    </header>
  );
};

export default Header;
