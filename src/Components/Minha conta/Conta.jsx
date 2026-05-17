import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaLock, FaCreditCard, FaMapMarkerAlt, FaShieldAlt, FaEnvelope } from 'react-icons/fa';
import Header from '../Shared/Header';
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
  const navigate = useNavigate();
  const [userData, setUserData] = useState({
    nome: '',
    email: '',
    foto: ''
  });

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    const authToken = localStorage.getItem('authToken');

    if (!userId || !authToken) {
      setUserData({ nome: 'Usuário', email: '', foto: '' });
      return;
    }

    const fetchUser = async () => {
      try {
        const response = await axios.get(`/api/users/${userId}`, {
          headers: { Authorization: `Bearer ${authToken}` }
        });
        const user = response.data;
        if (user) {
          const nome = `${user.name || ''} ${user.last_name || user.surname || ''}`.trim();
          setUserData({
            nome: nome || 'Usuário',
            email: user.email || '',
            foto: ''
          });
          return;
        }
      } catch (error) {
        console.warn('Não foi possível buscar usuário no backend por ID.', error);
      }

      setUserData({ nome: 'Usuário', email: '', foto: '' });
    };

    fetchUser();
  }, []);
  return (
    <div className="conta">
      <Header />

      <header className="conta-header">
        <div className="conta-profile">
          {userData.foto ? (
            <img src={userData.foto} alt="Avatar" className="conta-avatar" />
          ) : (
            <div className="conta-avatar conta-avatar-placeholder">{userData.nome.charAt(0).toUpperCase()}</div>
          )}
          <div className="conta-user">
            <h2>{userData.nome}</h2>
            <span>{userData.email}</span>
          </div>
        </div>
      </header>

      <main className="conta-grid">
        {cards.map(card => (
          <article
            key={card.id}
            className="conta-card"
            onClick={() => {
              if (card.id === 'profile') navigate('/conta/informacoes');
              if (card.id === 'security') navigate('/conta/seguranca');
              if (card.id === 'addresses') navigate('/conta/enderecos');
            }}
            style={{ cursor: ['profile', 'security', 'addresses'].includes(card.id) ? 'pointer' : 'default' }}
          >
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

      <footer className="footer">
        <div>
          <h4>Sobre</h4>
          <p>Quem somos</p>
          <p>Trabalhe conosco</p>
          <p>Termos de uso</p>
        </div>

        <div>
          <h4>Ajuda</h4>
          <p>Central de ajuda</p>
          <p>Comprar</p>
          <p>Vender</p>
        </div>

        <div>
          <h4>Pagamento</h4>
          <p>Cartão de crédito</p>
          <p>Boleto</p>
          <p>Pix</p>
        </div>

        <div>
          <h4>Redes sociais</h4>
          <p>Instagram</p>
          <p>Facebook</p>
          <p>Twitter</p>
        </div>
      </footer>
    </div>
  );
};

export default Conta;
