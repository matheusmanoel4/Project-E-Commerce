import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../Shared/Header';
import './InformaçõesPerfil.css';

const InformacoesPerfil = () => {
  const [userData, setUserData] = useState({
    nome: '',
    email: '',
    endereco: '',
    foto: ''
  });

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    const authToken = localStorage.getItem('authToken');

    if (!userId || !authToken) {
      setUserData({ nome: 'Nome não definido', email: 'E-mail não definido', endereco: 'Endereço não cadastrado', foto: '' });
      return;
    }

    const loadUser = async () => {
      try {
        const response = await axios.get(`/api/users/${userId}`, {
          headers: { Authorization: `Bearer ${authToken}` }
        });
        const user = response.data || {};
        const nome = `${user.name || ''} ${user.last_name || user.surname || ''}`.trim() || 'Nome não definido';
        const email = user.email || 'E-mail não definido';
        setUserData({ nome, email, endereco: 'Endereço não cadastrado', foto: '' });
      } catch {
        setUserData({ nome: 'Nome não definido', email: 'E-mail não definido', endereco: 'Endereço não cadastrado', foto: '' });
      }
    };

    loadUser();
  }, []);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Photo = reader.result;
        setUserData({ ...userData, foto: base64Photo });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="perfil-page">
      <Header />

      <div className="perfil-container">
        <h1>Informações do seu perfil</h1>

        <section className="box profile-photo-section">
          <div className="profile-photo-container">
            {userData.foto ? (
              <img src={userData.foto} alt="Foto de perfil" className="profile-photo" />
            ) : (
              <div className="profile-photo-placeholder">{userData.nome.charAt(0).toUpperCase()}</div>
            )}
            <label className="photo-upload-label">
              <input 
                type="file" 
                accept="image/*" 
                onChange={handlePhotoChange}
                className="photo-input"
              />
              Alterar foto
            </label>
          </div>
        </section>

        <section className="box">
          <h2>Informações pessoais</h2>
          <div className="campo">
            <span className="label">Nome e sobrenome</span>
            <span className="valor">{userData.nome}</span>
          </div>
        </section>

        <section className="box">
          <h2>Dados da conta</h2>
          <div className="campo">
            <span className="label">E-mail</span>
            <span className="valor">{userData.email}</span>
          </div>
        </section>
      </div>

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

export default InformacoesPerfil;
