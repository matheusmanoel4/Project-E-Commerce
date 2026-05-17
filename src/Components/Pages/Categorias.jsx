import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from '../Shared/Header';
import './Categorias.css';

const fallbackCategories = [
  { id: 0, description: 'Eletrônicos' },
  { id: 0, description: 'Moda' },
  { id: 0, description: 'Casa e Jardim' }
];

const Categorias = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState(fallbackCategories);

  useEffect(() => {
    let cancelled = false;
    const fetchCategories = async () => {
      try {
        const resp = await axios.get('/api/categories');
        if (!cancelled && Array.isArray(resp.data)) {
          setCategories(resp.data);
        }
      } catch (e) {
        console.warn('Não foi possível carregar categorias da API, usando fallback.', e);
      }
    };

    fetchCategories();
    return () => { cancelled = true; };
  }, []);

  const handleCategoryClick = (category) => {
    // Navega para a página de pesquisa com a categoria selecionada
    const id = category.id;
    const name = category.description || category.title || '';
    navigate(`/pesquisa?category=${id}&catName=${encodeURIComponent(name)}`);
  };

  return (
    <div className="categorias-page">
      <Header />
      <main className="categorias-container">
        <section className="categorias-hero">
          <div>
            <h1>Categorias de produtos e serviços</h1>
            <p>Explore as principais categorias disponíveis para compra e contratação.</p>
          </div>
          <button className="back-home" onClick={() => navigate('/home')}>
            Voltar para Home
          </button>
        </section>

        <section className="categorias-grid">
          {categories.map((category) => (
            <button
              key={category.id + '-' + (category.description || category.title)}
              type="button"
              className="categoria-card"
              onClick={() => handleCategoryClick(category)}
            >
              <h2>{category.description || category.title}</h2>
              {category.active !== undefined && <p className="categoria-active">{category.active ? 'Ativa' : 'Inativa'}</p>}
            </button>
          ))}
        </section>
      </main>
    </div>
  );
};

export default Categorias;
