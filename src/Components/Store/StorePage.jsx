import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from '../Shared/Header';
import './StorePage.css';

const StorePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [store, setStore] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(Boolean(id));
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('products');
  const [storeForm, setStoreForm] = useState({ name: '', description: '', email: '', phone: '', document: '', documentType: 'CNPJ' });
  const [createStoreError, setCreateStoreError] = useState('');
  const [createStoreSuccess, setCreateStoreSuccess] = useState('');
  const [checkingStore, setCheckingStore] = useState(false);

  const brlFormatter = useMemo(() => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }), []);

  // categorias (serão carregadas da API; fallback para lista curta)
  const [categories, setCategories] = useState([]);

  const localUserId = useMemo(() => localStorage.getItem('userId'), []);
  const localAuthToken = useMemo(() => localStorage.getItem('authToken'), []);

  const isOwner = useMemo(() => {
    if (!store) return false;
    if (!localUserId) return false;
    if (store.ownerId && String(store.ownerId) === String(localUserId)) return true;
    if (store.owner && store.owner.id && String(store.owner.id) === String(localUserId)) return true;
    return false;
  }, [store, localUserId]);

  // estados do formulário de produto
  const [productForm, setProductForm] = useState({ name: '', description: '', price: '', category_id: '', stock: 0 });
  const [productFiles, setProductFiles] = useState([]);
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState('');
  const [createSuccess, setCreateSuccess] = useState('');

  // estados para edição de produto
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productPhotos, setProductPhotos] = useState([]);
  const [updatingProduct, setUpdatingProduct] = useState(false);
  const [updateError, setUpdateError] = useState('');
  const [updateSuccess, setUpdateSuccess] = useState('');
  const [newPhotos, setNewPhotos] = useState([]);

  const fetchProductsForStore = async () => {
    try {
      const prodResp = await axios.get(`/api/products?storeId=${id}`);
      setProducts(Array.isArray(prodResp.data) ? prodResp.data : []);
      return;
    } catch (e) {
      try {
        const allResp = await axios.get('/api/products');
        const all = Array.isArray(allResp.data) ? allResp.data : [];
        const filtered = all.filter((p) => {
          if (!p) return false;
          if (p.storeId && String(p.storeId) === String(id)) return true;
          if (p.store_id && String(p.store_id) === String(id)) return true;
          if (p.store && p.store.id && String(p.store.id) === String(id)) return true;
          return false;
        });
        setProducts(filtered);
      } catch (err) {
        console.warn('Erro ao atualizar lista de produtos:', err);
      }
    }
  };

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const resp = await axios.get('/api/categories');
        const list = Array.isArray(resp.data) ? resp.data : [];
        if (list.length === 0) throw new Error('empty');
        setCategories(list.map((c) => ({ id: c.id, title: c.description || c.title || c.name || String(c.id) })));
      } catch (err) {
        // se não houver categorias via API, instruir uso do CRUD de categorias
        setCategories([]);
      }
    };

    loadCategories();
  }, []);

  // quando categorias carregarem, garantir categoria padrão no form
  useEffect(() => {
    if (categories.length > 0 && !productForm.category_id) {
      setProductForm((s) => ({ ...s, category_id: categories[0].id }));
    }
  }, [categories]);

  const reloadCategories = async () => {
    try {
      const resp = await axios.get('/api/categories');
      const list = Array.isArray(resp.data) ? resp.data : [];
      setCategories(list.map((c) => ({ id: c.id, title: c.description || c.title || c.name || String(c.id) })));
    } catch (err) {
      setCategories([]);
    }
  };

  const handleStoreFormChange = (event) => {
    const { name, value } = event.target;
    setStoreForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleStoreCreateSubmit = async (event) => {
    event.preventDefault();
    setCreateStoreError('');
    setCreateStoreSuccess('');

    if (!localAuthToken) {
      setCreateStoreError('Faça login novamente para cadastrar a loja.');
      navigate('/login');
      return;
    }

    if (!storeForm.name || !storeForm.description || !storeForm.email || !storeForm.document || !storeForm.documentType) {
      setCreateStoreError('Por favor, preencha todos os campos obrigatórios da loja.');
      return;
    }

    try {
      const payload = {
        name: storeForm.name,
        description: storeForm.description,
        email: storeForm.email,
        phone: storeForm.phone,
        document: storeForm.document,
        documentType: storeForm.documentType
      };

      const storeResp = await axios.post('/api/stores', payload, {
        headers: { Authorization: `Bearer ${localAuthToken}` }
      });

      const createdStore = storeResp.data;

      const localUserIdStored = localStorage.getItem('userId');
      if (localUserIdStored) {
        try {
          const rolePayload = { role: 'seller' };
          try {
            await axios.patch(`/api/users/${localUserIdStored}`, rolePayload, {
              headers: { Authorization: `Bearer ${localAuthToken}` }
            });
          } catch (patchErr) {
            await axios.put(`/api/users/${localUserIdStored}`, {
              role: 'seller'
            }, {
              headers: { Authorization: `Bearer ${localAuthToken}` }
            });
          }
        } catch (roleErr) {
          console.warn('Erro ao atualizar role para seller:', roleErr);
        }
      }

      if (createdStore && createdStore.id) {
        setCreateStoreSuccess('Sua loja foi cadastrada com sucesso. Redirecionando...');
        navigate(`/loja/${createdStore.id}`, { replace: true });
        return;
      }

      setCreateStoreSuccess('Sua loja foi cadastrada com sucesso.');
      setStoreForm({ name: '', description: '', email: '', phone: '', document: '', documentType: 'CNPJ' });
    } catch (requestError) {
      console.error('Erro ao cadastrar loja:', requestError);

      if (requestError.response?.status === 401) {
        setCreateStoreError('Token inválido ou expirado. Faça login novamente.');
        localStorage.removeItem('authToken');
        navigate('/login');
        return;
      }

      if (requestError.response?.status === 403) {
        setCreateStoreError('Seu usuário não tem permissão para criar loja.');
        return;
      }

      setCreateStoreError('Não foi possível cadastrar a loja agora.');
    }
  };

  useEffect(() => {
    if (!id) return;

    const load = async () => {
      setLoading(true);
      try {
        // tentar buscar loja por id
        const storeResp = await axios.get(`/api/stores/${id}`);
        const storeData = storeResp.data;
        setStore(storeData);

        // tentar buscar produtos por loja (query param) e fallback para listar e filtrar
        try {
          const prodResp = await axios.get(`/api/products?storeId=${id}`);
          setProducts(Array.isArray(prodResp.data) ? prodResp.data : []);
        } catch (e) {
          // fallback: buscar todos e filtrar localmente
          const allResp = await axios.get('/api/products');
          const all = Array.isArray(allResp.data) ? allResp.data : [];
          const filtered = all.filter((p) => {
            if (!p) return false;
            if (p.storeId && String(p.storeId) === String(id)) return true;
            if (p.store_id && String(p.store_id) === String(id)) return true;
            if (p.store && p.store.id && String(p.store.id) === String(id)) return true;
            return false;
          });
          setProducts(filtered);
        }
      } catch (err) {
        console.warn('Erro ao carregar loja:', err);
        setError('Não foi possível carregar a loja.');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id]);

  useEffect(() => {
    if (id) return;
    if (!localAuthToken) {
      navigate('/login');
      return;
    }

    const checkUserStore = async () => {
      setCheckingStore(true);
      try {
        const storesResp = await axios.get('/api/stores', {
          headers: { Authorization: `Bearer ${localAuthToken}` }
        });
        const stores = Array.isArray(storesResp.data) ? storesResp.data : [];

        const owned = stores.find((s) => {
          if (!s) return false;
          if (s.ownerId && localUserId && String(s.ownerId) === String(localUserId)) return true;
          if (s.owner && s.owner.id && localUserId && String(s.owner.id) === String(localUserId)) return true;
          return false;
        });

        if (owned) {
          navigate(`/loja/${owned.id}`, { replace: true });
        }
      } catch (err) {
        console.warn('Erro ao buscar loja do usuário:', err);
      } finally {
        setCheckingStore(false);
      }
    };

    checkUserStore();
  }, [id, localAuthToken, localUserId, navigate]);

  // estado para carrossel de fotos nos cards
  const [productPhotoIndex, setProductPhotoIndex] = useState({});
  useEffect(() => {
    if (!selectedProduct || !selectedProduct.id) {
      setProductPhotos([]);
      return;
    }

    const loadProductPhotos = async () => {
      try {
        const photosResp = await axios.get(`/api/products/${selectedProduct.id}/photos`);
        const photos = Array.isArray(photosResp.data) ? photosResp.data : [];
        setProductPhotos(photos);
      } catch (err) {
        console.warn('Erro ao carregar fotos do produto:', err);
        setProductPhotos([]);
      }
    };

    loadProductPhotos();
  }, [selectedProduct]);

  if (!id) return (
    <div className="store-page">
      <Header />
      <main className="store-container">
        {checkingStore ? (
          <p>Verificando sua loja...</p>
        ) : (
          <section className="store-create-section">
            <div className="store-page-hero">
              <h1>Comece a vender no MercadoShop</h1>
              <p>Cadastre sua loja e gerencie seus produtos em uma única página.</p>
            </div>
            <div className="product-form-box">
              <h3>Cadastre sua loja</h3>
              <form onSubmit={handleStoreCreateSubmit}>
                <label>
                  Nome da loja*
                  <input
                    name="name"
                    value={storeForm.name}
                    onChange={handleStoreFormChange}
                    placeholder="Digite o nome da loja"
                    required
                  />
                </label>
                <label>
                  Descrição*
                  <textarea
                    name="description"
                    value={storeForm.description}
                    onChange={handleStoreFormChange}
                    placeholder="Descreva sua loja"
                    rows="4"
                    required
                  />
                </label>
                <label>
                  Email da loja*
                  <input
                    type="email"
                    name="email"
                    value={storeForm.email}
                    onChange={handleStoreFormChange}
                    placeholder="Digite o email da loja"
                    required
                  />
                </label>
                <label>
                  Telefone
                  <input
                    type="tel"
                    name="phone"
                    value={storeForm.phone}
                    onChange={handleStoreFormChange}
                    placeholder="(xx) xxxxx-xxxx"
                  />
                </label>
                <label>
                  Documento*
                  <input
                    type="text"
                    name="document"
                    value={storeForm.document}
                    onChange={handleStoreFormChange}
                    placeholder="Digite o CNPJ ou CPF"
                    required
                  />
                </label>
                <label>
                  Tipo de documento*
                  <select
                    name="documentType"
                    value={storeForm.documentType}
                    onChange={handleStoreFormChange}
                    required
                  >
                    <option value="CNPJ">CNPJ</option>
                    <option value="CPF">CPF</option>
                  </select>
                </label>
                {createStoreError && <p className="form-error">{createStoreError}</p>}
                {createStoreSuccess && <p className="form-success">{createStoreSuccess}</p>}
                <div className="form-actions">
                  <button type="submit" className="btn-primary">
                    Cadastrar loja
                  </button>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => setStoreForm({ name: '', description: '', email: '', phone: '', document: '', documentType: 'CNPJ' })}
                  >
                    Limpar
                  </button>
                </div>
              </form>
            </div>
          </section>
        )}
      </main>
    </div>
  );

  if (loading) return (
    <div className="store-page"><Header /><main className="store-container"><p>Carregando loja...</p></main></div>
  );

  return (
    <div className="store-page">
      <Header />

      <main className="store-container">
        {error && <p className="store-error">{error}</p>}

        {store && (
          <header className="store-header">
            <div className="store-banner" style={{ backgroundImage: `url(${store.banner_url ? `/api${store.banner_url}` : ''})` }} />
            <div className="store-meta">
              <div className="store-logo">
                {store.logo_url ? (
                  <img src={`/api${store.logo_url}`} alt={store.name} />
                ) : (
                  <div className="logo-placeholder">{(store.name || 'L').charAt(0)}</div>
                )}
              </div>
              <div className="store-info">
                <h1>{store.name}</h1>
                <p className="store-sub">{store.description}</p>
                <div className="store-actions">
                  <button onClick={() => window.alert('Seguir (mock)')} className="btn-primary">Seguir</button>
                  <button onClick={() => navigate('/contato')} className="btn-outline">Contato</button>
                </div>
              </div>
            </div>
          </header>
        )}

        <div className="store-body">
          <aside className="store-filters">
            <div className="filters-box">
              <h3>Filtrar</h3>
              <div className="filter-group">
                <label>Categoria</label>
                <select>
                  <option>Todas</option>
                </select>
              </div>
              <div className="filter-group">
                <label>Preço</label>
                <input placeholder="Min" /> - <input placeholder="Max" />
              </div>
            </div>
          </aside>

          <section className="store-products">
            {/* Abas de navegação - visível apenas ao owner */}
            {isOwner && (
              <div className="store-tabs">
                <button
                  className={`tab-button ${activeTab === 'products' ? 'active' : ''}`}
                  onClick={() => setActiveTab('products')}
                >
                  Produtos
                </button>
                <button
                  className={`tab-button ${activeTab === 'add-product' ? 'active' : ''}`}
                  onClick={() => setActiveTab('add-product')}
                >
                  Cadastrar Produto
                </button>
                {selectedProduct && activeTab === 'edit-product' && (
                  <button
                    className={`tab-button ${activeTab === 'edit-product' ? 'active' : ''}`}
                  >
                    Editar: {selectedProduct.name}
                  </button>
                )}
              </div>
            )}

            {/* Aba: Produtos */}
            {activeTab === 'products' && (
              <div className="tab-content">
                <div className="store-controls">
                  <div>{products.length} produtos</div>
                  <div>
                    <label>Ordenar:</label>
                    <select>
                      <option>Mais relevantes</option>
                      <option>Menor preço</option>
                      <option>Maior preço</option>
                    </select>
                  </div>
                </div>

                <div className="products-grid">
                  {products.length === 0 && <p>Sem produtos cadastrados.</p>}
                  {products.map((p) => {
                    const currentPhotoIndex = productPhotoIndex[p.id] || 0;
                    return (
                      <article 
                        className="product-card" 
                        key={p.id}
                        onClick={() => {
                          setSelectedProduct(p);
                          setEditingProduct({ ...p });
                          setActiveTab('edit-product');
                        }}
                        style={{ cursor: 'pointer' }}
                      >
                        {p.photo_url ? (
                          <div className="product-image-container">
                            <img className="product-image" src={`/api${p.photo_url}`} alt={p.name} />
                            <div className="photo-counter">{currentPhotoIndex + 1}</div>
                          </div>
                        ) : (
                          <div className="product-image placeholder" />
                        )}
                        <div className="product-body">
                          <h4>{p.name}</h4>
                          <p className="product-price">{brlFormatter.format(Number(p.price) || 0)}</p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Aba: Cadastrar Produto - visível apenas ao owner */}
            {activeTab === 'add-product' && isOwner && (
              <div className="tab-content">
                <div className="product-form-box">
                  <h3>Cadastrar novo produto</h3>
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setCreateError('');
                      setCreateSuccess('');

                      if (!localAuthToken) {
                        setCreateError('Você deve estar logado para criar produtos.');
                        return;
                      }

                      if (categories.length === 0) {
                        setCreateError('Ainda não existem categorias cadastradas. Crie categorias usando o CRUD antes de adicionar produtos.');
                        return;
                      }

                      if (!productForm.name || !productForm.price) {
                        setCreateError('Nome e preço são obrigatórios.');
                        return;
                      }

                      setCreating(true);
                      try {
                        const payload = {
                          name: productForm.name,
                          description: productForm.description,
                          price: Number(productForm.price),
                          category_id: Number(productForm.category_id),
                          stock: Number(productForm.stock || 0)
                        };

                        await axios.post('/api/products', payload, {
                          headers: { Authorization: `Bearer ${localAuthToken}` }
                        });

                        const searchResp = await axios.get(`/api/products/name/${encodeURIComponent(productForm.name)}`);
                        const found = Array.isArray(searchResp.data) ? searchResp.data.find((p) => {
                          if (!p) return false;
                          const samePrice = Number(p.price) === Number(payload.price);
                          const sameCat = !payload.category_id || Number(p.category_id) === Number(payload.category_id);
                          return p.name === payload.name && samePrice && sameCat;
                        }) : null;

                        if (found && productFiles && productFiles.length > 0) {
                          try {
                            // Enviar cada foto individualmente para garantir que múltiplas fotos funcionem
                            for (let i = 0; i < productFiles.length; i++) {
                              const fd = new FormData();
                              fd.append('files', productFiles[i]);
                              await axios.post(`/api/products/${found.id}/photo`, fd, {
                                headers: { Authorization: `Bearer ${localAuthToken}` }
                              });
                            }
                          } catch (imgErr) {
                            console.warn('Erro ao enviar fotos do produto:', imgErr);
                          }
                        }

                        setCreateSuccess('Produto criado com sucesso.');
                        setProductForm({ name: '', description: '', price: '', category_id: categories[0].id, stock: 0 });
                        setProductFiles([]);
                        await fetchProductsForStore();
                        setActiveTab('products');
                      } catch (err) {
                        console.error('Erro ao criar produto:', err);
                        setCreateError('Não foi possível criar o produto.');
                      } finally {
                        setCreating(false);
                      }
                    }}
                  >
                    <div className="form-row">
                      <input
                        placeholder="Nome do produto *"
                        value={productForm.name}
                        onChange={(ev) => setProductForm((s) => ({ ...s, name: ev.target.value }))}
                        required
                      />
                      <input
                        placeholder="Preço *"
                        type="number"
                        step="0.01"
                        value={productForm.price}
                        onChange={(ev) => setProductForm((s) => ({ ...s, price: ev.target.value }))}
                        required
                      />
                    </div>

                    <div className="form-row">
                      <select
                        value={productForm.category_id}
                        onChange={(ev) => setProductForm((s) => ({ ...s, category_id: ev.target.value }))}
                        required
                      >
                        <option value="">Selecione uma categoria</option>
                        {categories.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.title}
                          </option>
                        ))}
                      </select>
                      <input
                        placeholder="Estoque"
                        type="number"
                        value={productForm.stock}
                        onChange={(ev) => setProductForm((s) => ({ ...s, stock: ev.target.value }))}
                      />
                    </div>

                    <div className="form-row">
                      <textarea
                        placeholder="Descrição"
                        value={productForm.description}
                        onChange={(ev) => setProductForm((s) => ({ ...s, description: ev.target.value }))}
                        rows="3"
                      />
                    </div>

                    <div className="form-row">
                      <label>Fotos do produto:</label>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(ev) => setProductFiles(ev.target.files ? Array.from(ev.target.files) : [])}
                      />
                      {productFiles && productFiles.length > 0 && (
                        <div className="selected-files">
                          {productFiles.map((f, i) => (
                            <span key={i} className="file-name">{f.name}</span>
                          ))}
                        </div>
                      )}
                    </div>

                    {categories.length === 0 && (
                      <div className="form-warning">
                        <p>Não há categorias cadastradas. Use a página de categorias para criar.</p>
                        <button type="button" onClick={() => navigate('/categorias')}>Ir para Categorias</button>
                        <button type="button" onClick={reloadCategories}>Atualizar categorias</button>
                      </div>
                    )}

                    {createError && <p className="form-error">{createError}</p>}
                    {createSuccess && <p className="form-success">{createSuccess}</p>}

                    <div className="form-actions">
                      <button type="submit" className="btn-primary" disabled={creating || categories.length === 0}>
                        {creating ? 'Criando...' : 'Criar produto'}
                      </button>
                      <button type="button" className="btn-outline" onClick={() => { setProductForm({ name: '', description: '', price: '', category_id: categories[0]?.id || '', stock: 0 }); setProductFiles([]); }}>
                        Limpar
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Aba: Editar Produto */}
            {activeTab === 'edit-product' && isOwner && editingProduct && (
              <div className="tab-content">
                <div className="product-form-box">
                  <h3>Editar Produto: {selectedProduct?.name}</h3>
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setUpdateError('');
                      setUpdateSuccess('');

                      if (!localAuthToken || !editingProduct.id) {
                        setUpdateError('Erro ao atualizar produto.');
                        return;
                      }

                      setUpdatingProduct(true);
                      try {
                        const payload = {
                          name: editingProduct.name,
                          description: editingProduct.description,
                          price: Number(editingProduct.price),
                          category_id: Number(editingProduct.category_id),
                          stock: Number(editingProduct.stock || 0)
                        };

                        await axios.put(`/api/products/${editingProduct.id}`, payload, {
                          headers: { Authorization: `Bearer ${localAuthToken}` }
                        });

                        // Se houver novas fotos, enviar
                        if (newPhotos && newPhotos.length > 0) {
                          try {
                            // Enviar cada foto individualmente para garantir que múltiplas fotos funcionem
                            for (let i = 0; i < newPhotos.length; i++) {
                              const fd = new FormData();
                              fd.append('files', newPhotos[i]);
                              await axios.post(`/api/products/${editingProduct.id}/photo`, fd, {
                                headers: { Authorization: `Bearer ${localAuthToken}` }
                              });
                            }
                          } catch (imgErr) {
                            console.warn('Erro ao enviar fotos:', imgErr);
                          }
                        }

                        setUpdateSuccess('Produto atualizado com sucesso.');
                        setNewPhotos([]);
                        await fetchProductsForStore();
                        setActiveTab('products');
                        setSelectedProduct(null);
                      } catch (err) {
                        console.error('Erro ao atualizar produto:', err);
                        setUpdateError('Não foi possível atualizar o produto.');
                      } finally {
                        setUpdatingProduct(false);
                      }
                    }}
                  >
                    {/* Seção de Fotos */}
                    <div className="photos-section">
                      <h4>Fotos do Produto</h4>
                      <div className="current-photos">
                        {productPhotos && productPhotos.length > 0 ? (
                          productPhotos.map((photo, idx) => (
                            <div className="photo-item" key={photo.id || idx}>
                              <img src={`/api/products/${editingProduct.id}/photos/${photo.id}`} alt={`Foto ${idx + 1}`} />
                              <span>Foto {idx + 1}</span>
                            </div>
                          ))
                        ) : (
                          <p style={{ color: '#9ca3af', fontSize: '0.95rem' }}>Nenhuma foto adicionada ainda</p>
                        )}
                      </div>
                      <div className="add-photos">
                        <label>Adicionar mais fotos:</label>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={(ev) => setNewPhotos(ev.target.files ? Array.from(ev.target.files) : [])}
                        />
                        {newPhotos && newPhotos.length > 0 && (
                          <div className="selected-files">
                            {newPhotos.map((f, i) => (
                              <span key={i} className="file-name">{f.name}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Campos Editáveis */}
                    <div className="form-row">
                      <input
                        placeholder="Nome do produto *"
                        value={editingProduct.name || ''}
                        onChange={(ev) => setEditingProduct((s) => ({ ...s, name: ev.target.value }))}
                        required
                      />
                      <input
                        placeholder="Preço *"
                        type="number"
                        step="0.01"
                        value={editingProduct.price || ''}
                        onChange={(ev) => setEditingProduct((s) => ({ ...s, price: ev.target.value }))}
                        required
                      />
                    </div>

                    <div className="form-row">
                      <select
                        value={editingProduct.category_id || ''}
                        onChange={(ev) => setEditingProduct((s) => ({ ...s, category_id: ev.target.value }))}
                        required
                      >
                        <option value="">Selecione uma categoria</option>
                        {categories.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.title}
                          </option>
                        ))}
                      </select>
                      <input
                        placeholder="Estoque"
                        type="number"
                        value={editingProduct.stock || ''}
                        onChange={(ev) => setEditingProduct((s) => ({ ...s, stock: ev.target.value }))}
                      />
                    </div>

                    <div className="form-row">
                      <textarea
                        placeholder="Descrição"
                        value={editingProduct.description || ''}
                        onChange={(ev) => setEditingProduct((s) => ({ ...s, description: ev.target.value }))}
                        rows="4"
                      />
                    </div>

                    {updateError && <p className="form-error">{updateError}</p>}
                    {updateSuccess && <p className="form-success">{updateSuccess}</p>}

                    <div className="form-actions">
                      <button type="submit" className="btn-primary" disabled={updatingProduct}>
                        {updatingProduct ? 'Atualizando...' : 'Salvar Alterações'}
                      </button>
                      <button 
                        type="button" 
                        className="btn-danger" 
                        onClick={async () => {
                          if (!window.confirm('Tem certeza que deseja deletar este produto?')) return;
                          try {
                            await axios.delete(`/api/products/${editingProduct.id}`, {
                              headers: { Authorization: `Bearer ${localAuthToken}` }
                            });
                            setUpdateSuccess('Produto deletado com sucesso.');
                            await fetchProductsForStore();
                            setActiveTab('products');
                            setSelectedProduct(null);
                          } catch (err) {
                            setUpdateError('Erro ao deletar produto.');
                          }
                        }}
                      >
                        Deletar Produto
                      </button>
                      <button 
                        type="button" 
                        className="btn-outline" 
                        onClick={() => {
                          setActiveTab('products');
                          setSelectedProduct(null);
                          setNewPhotos([]);
                        }}
                      >
                        Cancelar
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default StorePage;
