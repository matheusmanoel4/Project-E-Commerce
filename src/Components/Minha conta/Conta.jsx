import React, { useState, useEffect } from 'react';
import { FaUser, FaLock, FaCreditCard, FaMapMarkerAlt, FaShieldAlt, FaEnvelope } from 'react-icons/fa';
import './Conta.css';

const cards = [
  {
    id: 'profile',
    icon: <FaUser size={20} />,
    title: 'Informações do seu perfil',
    description: 'Dados pessoais e da conta.'
  },
  {
    id: 'security',
    icon: <FaLock size={20} />,
    title: 'Segurança',
    description: 'Você configurou a segurança da sua conta.',
    badge: 'OK',
    badgeVariant: 'success'
  },
  {
    id: 'cards',
    icon: <FaCreditCard size={20} />,
    title: 'Cartões',
    description: 'Cartões salvos na sua conta.'
  },
  {
    id: 'addresses',
    icon: <FaMapMarkerAlt size={20} />,
    title: 'Endereços',
    description: 'Endereços salvos na sua conta.'
  },
  {
    id: 'privacy',
    icon: <FaShieldAlt size={20} />,
    title: 'Privacidade',
    description: 'Preferências e controle do uso dos seus dados.'
  },
  {
    id: 'communications',
    icon: <FaEnvelope size={20} />,
    title: 'Comunicações',
    description: 'Escolha que tipo de informação você quer receber.'
  }
];

const Conta = () => {
  const [userData, setUserData] = useState({
    nome: '',
    email: ''
  });

  useEffect(() => {
    const email = localStorage.getItem('userEmail') || '';
    const nome = 'Guilherme Batista da Silva';

    setUserData({
      nome,
      email
    });
  }, []);
  return (
    <div className="conta">
      <header className="conta-header">
        <div className="conta-profile">
          <div className="conta-avatar" />
          <div className="conta-user">
            <h2>{userData.nome}</h2>
            <span>{userData.email}</span>
          </div>
        </div>
      </header>

      <main className="conta-grid">
        {cards.map(card => (
          <article key={card.id} className="conta-card">
            <div className="card-icon">{card.icon}</div>
            <div className="card-content">
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </div>
            {card.badge && (
              <span className={`card-badge ${card.badgeVariant || ''}`}>{card.badge}</span>
            )}
          </article>
        ))}
      </main>

      <footer className="conta-footer">
        <span>
          Você pode <a href="#">cancelar sua conta</a> quando quiser.
        </span>
      </footer>
    </div>
  );
};

export default Conta;
