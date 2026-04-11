import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../Shared/Header';
import './Vender.css';

const Vender = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    store: '',
    category: '',
    phone: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.name || !formData.email || !formData.store || !formData.category) {
      setError('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    setSuccess('Seu cadastro de vendedor foi enviado com sucesso! Em breve entraremos em contato.');
    setError('');
    setFormData({ name: '', email: '', store: '', category: '', phone: '' });
  };

  return (
    <div className="vender-page">
      <Header />

      <main className="vender-container">
        <section className="vender-hero">
          <div>
            <span className="vender-badge">Novo</span>
            <h1>Seja um vendedor no MercadoShop</h1>
            <p>
              Cadastre sua loja e venda seus produtos para milhares de clientes. Aumente seu alcance, gerencie estoque e cresça com a nossa plataforma.
            </p>
          </div>

          <div className="vender-action">
            <button type="button" onClick={() => navigate('/home')}>
              Voltar para Home
            </button>
          </div>
        </section>

        <section className="vender-grid">
          <article className="benefit-card">
            <h2>Público pronto</h2>
            <p>Leve seus produtos para clientes que já navegam no MercadoShop todos os dias.</p>
          </article>
          <article className="benefit-card">
            <h2>Gestão simples</h2>
            <p>Controle de catálogo, promoções e pedidos em uma única tela fácil de usar.</p>
          </article>
          <article className="benefit-card">
            <h2>Suporte especializado</h2>
            <p>Equipe pronta para ajudar sua loja a vender mais e crescer com segurança.</p>
          </article>
        </section>

        <section className="vender-form-section">
          <h2>Inscreva-se para vender</h2>
          <p>Preencha o formulário abaixo para começar a vender no site.</p>

          <form className="vender-form" onSubmit={handleSubmit}>
            <label>
              Seu nome completo*:
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Digite seu nome"
              />
            </label>

            <label>
              Email*:
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Digite seu email"
              />
            </label>

            <label>
              Nome da loja*:
              <input
                type="text"
                name="store"
                value={formData.store}
                onChange={handleChange}
                placeholder="Digite o nome da sua loja"
              />
            </label>

            <label>
              Categoria*:
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="Ex: eletrônicos, moda, casa"
              />
            </label>

            <label>
              Telefone:
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="(xx) xxxx-xxxx"
              />
            </label>

            {error && <p className="form-error">{error}</p>}
            {success && <p className="form-success">{success}</p>}

            <button type="submit" className="submit-button">
              Enviar inscrição
            </button>
          </form>
        </section>
      </main>
    </div>
  );
};

export default Vender;
