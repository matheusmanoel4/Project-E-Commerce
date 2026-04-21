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
    const current = localStorage.getItem('currentUser');
    const email = localStorage.getItem('userEmail') || '';
    const foto = email ? localStorage.getItem(`userProfilePhoto_${email}`) || '' : '';
    const defaultNome = localStorage.getItem('userName') || email || 'Usuário';

    const fallbackData = () => {
      if (current) {
        try {
          const currentUser = JSON.parse(current);
          setUserData({
            nome: `${currentUser.name} ${currentUser.surname}`.trim(),
            email: currentUser.email || email,
            foto
          });
          return;
        } catch {
        }
      }

      setUserData({
        nome: defaultNome,
        email,
        foto: email ? localStorage.getItem(`userProfilePhoto_${email}`) || '' : ''
      });
    };

    if (!email) {
      fallbackData();
      return;
    }

    const fetchUser = async () => {
      const userId = localStorage.getItem('userId');
      if (userId) {
        try {
          const response = await axios.get(`/api/users/${userId}`);
          const user = response.data;
          if (user && user.email) {
            const nome = `${user.name || ''} ${user.last_name || user.surname || ''}`.trim();
            const userFoto = user.email ? localStorage.getItem(`userProfilePhoto_${user.email}`) || '' : '';
            setUserData({
              nome: nome || defaultNome,
              email: user.email,
              foto: userFoto
            });
            localStorage.setItem('userName', nome || defaultNome);
            localStorage.setItem('currentUser', JSON.stringify(user));
            return;
          }
        } catch (error) {
          console.warn('Não foi possível buscar usuário no backend por ID; tentando por email.', error);
        }
      }

      // Fallback: buscar por email se não conseguiu por ID
      try {
        const response = await axios.get('/api/users');
        const users = response.data;
        const user = users.find(u => u.email === email);
        if (user) {
          const nome = `${user.name || ''} ${user.last_name || user.surname || ''}`.trim();
          const userFoto = user.email ? localStorage.getItem(`userProfilePhoto_${user.email}`) || '' : '';
          setUserData({
            nome: nome || defaultNome,
            email: user.email,
            foto: userFoto
          });
          localStorage.setItem('userName', nome || defaultNome);
          localStorage.setItem('currentUser', JSON.stringify(user));
          if (user.id) {
            localStorage.setItem('userId', user.id);
          }
          return;
        }
      } catch (error) {
        console.warn('Não foi possível buscar usuário no backend; usando localStorage.', error);
      }

      fallbackData();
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
