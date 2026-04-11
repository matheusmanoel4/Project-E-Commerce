import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../Shared/Header';
import './Categorias.css';

const categories = [
  { title: 'Eletrônicos', description: 'Celulares, notebooks, TVs e acessórios.' },
  { title: 'Moda', description: 'Roupas, calçados e acessórios para toda a família.' },
  { title: 'Casa e Jardim', description: 'Móveis, decoração e utensílios domésticos.' },
  { title: 'Beleza', description: 'Cosméticos, cuidados pessoais e perfumes.' },
  { title: 'Esportes', description: 'Equipamentos, roupas esportivas e suplementos.' },
  { title: 'Supermercado', description: 'Alimentos, bebidas e itens de limpeza.' },
  { title: 'Brinquedos', description: 'Jogos, brinquedos educativos e presentes.' },
  { title: 'Ferramentas', description: 'Ferramentas elétricas e manuais para trabalho e reforma.' },
  { title: 'Pets', description: 'Rações, brinquedos e acessórios para animais de estimação.' },
  { title: 'Serviços', description: 'Instalação, manutenção e assistência técnica.' }
];

const Categorias = () => {
  const navigate = useNavigate();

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
              key={category.title}
              type="button"
              className="categoria-card"
            >
              <h2>{category.title}</h2>
              <p>{category.description}</p>
            </button>
          ))}
        </section>
      </main>
    </div>
  );
};

export default Categorias;
