import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../Shared/Header';
import { getFavorites, removeFavorite } from '../../utils/favoritesUtils';
import './Favoritos.css';

const Favoritos = () => {
  const [favorites, setFavorites] = useState([]);
  const navigate = useNavigate();
  const brlFormatter = useMemo(
    () => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }),
    []
  );

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  const handleRemove = (productId) => {
    setFavorites(removeFavorite(productId));
  };

  return (
    <div className="favoritos-page">
      <Header />
      <main className="favoritos-content">
        <div className="favoritos-header">
          <div>
            <h1>Meus Favoritos</h1>
            <p>Aqui estão os produtos que você salvou para ver depois.</p>
          </div>
          <button className="btn-voltar" onClick={() => navigate('/home')}>
            Voltar para Home
          </button>
        </div>

        {favorites.length === 0 ? (
          <div className="empty-state">
            <h2>Você ainda não adicionou favoritos.</h2>
            <p>Encontre um produto e clique no coração para salvá-lo aqui.</p>
            <button onClick={() => navigate('/home')} className="btn-primary">
              Ver ofertas
            </button>
          </div>
        ) : (
          <div className="favorites-grid">
            {favorites.map((item) => (
              <div key={item.id} className="favorite-card">
                <div className="favorite-image-wrapper" onClick={() => navigate(`/produto/${item.id}`)}>
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="favorite-image" />
                  ) : (
                    <div className="favorite-image placeholder">Sem imagem</div>
                  )}
                </div>
                <div className="favorite-card-body">
                  <h3>{item.name}</h3>
                  <p className="favorite-price">{brlFormatter.format(Number(item.price) || 0)}</p>
                  <div className="favorite-actions">
                    <button onClick={() => navigate(`/produto/${item.id}`)} className="btn-secondary">
                      Ver produto
                    </button>
                    <button onClick={() => handleRemove(item.id)} className="btn-remove">
                      Remover
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Favoritos;
