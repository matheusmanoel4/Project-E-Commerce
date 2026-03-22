import React, { useEffect, useState } from 'react';
import Header from '../Shared/Header';
import './InformaçõesPerfil.css';

const InformacoesPerfil = () => {
  const [userData, setUserData] = useState({
    nome: '',
    email: '',
    endereco: ''
  });

  useEffect(() => {
    const nome = localStorage.getItem('userName') || 'Nome não definido';
    const email = localStorage.getItem('userEmail') || 'E-mail não definido';
    const endereco = localStorage.getItem('userAddress') || 'Rua desconhecida, nº 0, Bairro, Cidade';

    setUserData({ nome, email, endereco });
  }, []);

  return (
    <div className="perfil-page">
      <Header />

      <div className="perfil-container">
        <h1>Informações do seu perfil</h1>

        <section className="box">
          <h2>Informações pessoais</h2>
          <div className="campo">
            <span className="label">Nome e sobrenome</span>
            <span className="valor">{userData.nome}</span>
          </div>
          <div className="campo">
            <span className="label">Endereço fiscal</span>
            <span className="valor">{userData.endereco}</span>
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
