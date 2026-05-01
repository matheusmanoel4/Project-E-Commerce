import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Header from '../Shared/Header';
import './Vender.css';

const Vender = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    email: '',
    phone: '',
    document: '',
    documentType: 'CNPJ'
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [authStatus, setAuthStatus] = useState('');
  const navigate = useNavigate();

  const authToken = useMemo(() => localStorage.getItem('authToken') || '', []);
  const currentUser = useMemo(() => {
    const rawCurrentUser = localStorage.getItem('currentUser');

    if (!rawCurrentUser) {
      return null;
    }

    try {
      return JSON.parse(rawCurrentUser);
    } catch {
      return null;
    }
  }, []);

  const brlFormatter = useMemo(() => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }), []);

  useEffect(() => {
    if (!authToken) {
      setError('Sua sessão expirou ou você ainda não fez login.');
      setAuthStatus('');
      navigate('/login');
      return;
    }

    const userLabel = currentUser
      ? `${currentUser.name || ''} ${currentUser.last_name || currentUser.surname || ''}`.trim() || currentUser.email || 'Usuário logado'
      : localStorage.getItem('userEmail') || 'Usuário logado';

    setAuthStatus(`Logado como ${userLabel}`);
  }, [authToken, currentUser, navigate]);

  // Verifica se o usuário já tem loja; se sim, carrega dados e produtos
  const [userStore, setUserStore] = useState(null);
  const [storeProducts, setStoreProducts] = useState([]);
  const [loadingStore, setLoadingStore] = useState(false);

  useEffect(() => {
    const checkStore = async () => {
      if (!authToken) return;
      setLoadingStore(true);
      try {
        const storesResp = await axios.get('/api/stores', {
          headers: { Authorization: `Bearer ${authToken}` }
        });
        const stores = Array.isArray(storesResp.data) ? storesResp.data : [];

        const localUserId = localStorage.getItem('userId');
        const localUserEmail = localStorage.getItem('userEmail');

        const owned = stores.find((s) => {
          if (!s) return false;
          if (s.ownerId && localUserId && String(s.ownerId) === String(localUserId)) return true;
          if (s.owner_id && localUserId && String(s.owner_id) === String(localUserId)) return true;
          if (s.owner && s.owner.id && localUserId && String(s.owner.id) === String(localUserId)) return true;
          if (s.ownerEmail && localUserEmail && s.ownerEmail === localUserEmail) return true;
          if (s.email && localUserEmail && s.email === localUserEmail) return true;
          return false;
        });

        if (owned) {
          setUserStore(owned);
          // redireciona direto para a página da loja quando o usuário já possui uma
          try {
            navigate(`/loja/${owned.id}`, { replace: true });
          } catch (navErr) {
            console.warn('Não foi possível navegar automaticamente:', navErr);
          }

          try {
            const productsResp = await axios.get('/api/products', {
              headers: { Authorization: `Bearer ${authToken}` }
            });
            const allProducts = Array.isArray(productsResp.data) ? productsResp.data : [];

            const filtered = allProducts.filter((p) => {
              if (!p) return false;
              if (p.storeId && String(p.storeId) === String(owned.id)) return true;
              if (p.store_id && String(p.store_id) === String(owned.id)) return true;
              if (p.ownerId && String(p.ownerId) === String(owned.id)) return true;
              if (p.store && p.store.id && String(p.store.id) === String(owned.id)) return true;
              return false;
            });

            setStoreProducts(filtered);
          } catch (prodErr) {
            console.warn('Não foi possível carregar produtos da loja:', prodErr);
            setStoreProducts([]);
          }
        }
      } catch (err) {
        console.warn('Erro ao buscar lojas:', err);
      } finally {
        setLoadingStore(false);
      }
    };

    checkStore();
  }, [authToken]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!authToken) {
      setError('Faça login novamente para cadastrar a loja.');
      navigate('/login');
      return;
    }

    if (!formData.name || !formData.description || !formData.email || !formData.document || !formData.documentType) {
      setError('Por favor, preencha todos os campos obrigatórios da loja.');
      return;
    }

    const payload = {
      name: formData.name,
      description: formData.description,
      email: formData.email,
      phone: formData.phone,
      document: formData.document,
      documentType: formData.documentType
    };

    try {
      await axios.post('/api/stores', payload, {
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      });

      // atualizar role do usuário para 'seller' após criar loja
      const localUserId = localStorage.getItem('userId');
      if (localUserId) {
        try {
          const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
          await axios.put(`/api/users/${localUserId}`, {
            name: currentUser.name,
            last_name: currentUser.surname || currentUser.last_name,
            email: currentUser.email,
            password: currentUser.password,
            role: 'seller'
          }, {
            headers: { Authorization: `Bearer ${authToken}` }
          });
        } catch (roleErr) {
          console.warn('Erro ao atualizar role para seller:', roleErr);
        }
      }

      setSuccess('Sua loja foi cadastrada com sucesso! Seu perfil foi atualizado para vendedor.');
      setFormData({
        name: '',
        description: '',
        email: '',
        phone: '',
        document: '',
        documentType: 'CNPJ'
      });
    } catch (requestError) {
      console.error('Erro ao cadastrar loja:', requestError);

      if (requestError.response?.status === 401) {
        setError('Token inválido ou expirado. Faça login novamente.');
        localStorage.removeItem('authToken');
        navigate('/login');
        return;
      }

      if (requestError.response?.status === 403) {
        setError('Seu usuário não tem permissão para criar loja.');
        return;
      }

      setError('Não foi possível cadastrar a loja agora.');
    }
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

          {authStatus && <p className="auth-status">{authStatus}</p>}

          {loadingStore ? (
            <p>Carregando dados da loja...</p>
          ) : userStore ? (
            <div className="store-view">
              <h3>{userStore.name}</h3>
              <p>{userStore.description}</p>
              <p><strong>Email:</strong> {userStore.email}</p>
              <p><strong>Telefone:</strong> {userStore.phone}</p>

              <h4>Produtos da loja</h4>
              <div className="produtos-grid">
                {storeProducts.length === 0 && <p>Sem produtos cadastrados.</p>}
                {storeProducts.map((product) => (
                  <article className="produto-card" key={product.id}>
                    {product.photo_url ? (
                      <img className="produto-imagem" src={`/api${product.photo_url}`} alt={product.name} loading="lazy" />
                    ) : (
                      <div className="produto-imagem-placeholder" aria-hidden />
                    )}
                    <div className="produto-info">
                      <h2>{product.name}</h2>
                      <p className="produto-preco">{brlFormatter.format(Number(product.price) || 0)}</p>
                    </div>
                  </article>
                ))}
              </div>

              <div style={{ marginTop: 12 }}>
                <button type="button" onClick={() => navigate(`/loja/${userStore.id}`)} className="btn-primary">Ver loja</button>
              </div>
            </div>
          ) : (
            <form className="vender-form" onSubmit={handleSubmit}>
              <label>
                Nome da loja*:
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Digite o nome da sua loja"
                />
              </label>

              <label>
                Descrição*:
                <input
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Descreva sua loja"
                />
              </label>

              <label>
                Email da loja*:
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Digite o email da loja"
                />
              </label>

              <label>
                Telefone:
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(xx) xxxxx-xxxx"
                />
              </label>

              <label>
                Documento*:
                <input
                  type="text"
                  name="document"
                  value={formData.document}
                  onChange={handleChange}
                  placeholder="Digite o CNPJ ou CPF"
                />
              </label>

              <label>
                Tipo de documento*:
                <select name="documentType" value={formData.documentType} onChange={handleChange}>
                  <option value="CNPJ">CNPJ</option>
                  <option value="CPF">CPF</option>
                </select>
              </label>

              {error && <p className="form-error">{error}</p>}
              {success && <p className="form-success">{success}</p>}

              <button type="submit" className="submit-button">
                Enviar inscrição
              </button>
            </form>
          )}
        </section>
      </main>
    </div>
  );
};

export default Vender;
