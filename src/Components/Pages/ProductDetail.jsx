import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from '../Shared/Header';
import { FiShoppingCart, FiArrowLeft, FiMinus, FiPlus, FiHeart, FiShare2 } from 'react-icons/fi';
import { addToCart } from '../../utils/cartUtils';
import { addFavorite, removeFavorite, isFavorite } from '../../utils/favoritesUtils';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [stock, setStock] = useState(null);
  const [addedToCart, setAddedToCart] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [productPhotos, setProductPhotos] = useState([]);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);

  const brlFormatter = useMemo(() => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }), []);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const resp = await axios.get(`/api/products/${id}`);
        setProduct(resp.data);
        setStock(resp.data.stock != null ? Number(resp.data.stock) : null);
        setError('');

        try {
          const photosResp = await axios.get(`/api/products/${id}/photos`);
          const photos = Array.isArray(photosResp.data) ? photosResp.data : [];
          setProductPhotos(photos);
          setSelectedPhotoIndex(0);
        } catch (photoErr) {
          console.warn('Erro ao carregar fotos do produto:', photoErr);
          setProductPhotos([]);
          setSelectedPhotoIndex(0);
        }

        // Carregar produtos relacionados
        try {
          const allProducts = await axios.get('/api/products');
          const related = Array.isArray(allProducts.data) 
            ? allProducts.data.filter(p => p.id !== id).slice(0, 4)
            : [];
          setRelatedProducts(related);
        } catch (e) {
          console.warn('Erro ao carregar produtos relacionados:', e);
        }
      } catch (err) {
        console.error('Erro ao carregar produto:', err);
        setError('Produto não encontrado');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  useEffect(() => {
    const productId = product?.id || product?._id;
    setIsFavorited(productId ? isFavorite(productId) : false);
  }, [product]);

  const handleToggleFavorite = () => {
    if (!product) return;

    const productId = product.id || product._id;
    const selectedPhoto = productPhotos[selectedPhotoIndex];
    const fallbackPhotoUrl = product.photo_url ? `/api${product.photo_url}` : null;
    const imageUrl = selectedPhoto?.url ? `/api${selectedPhoto.url}` : fallbackPhotoUrl;

    if (isFavorited) {
      removeFavorite(productId);
      setIsFavorited(false);
      return;
    }

    addFavorite({
      id: productId,
      name: product.name,
      price: Number(product.price) || 0,
      description: product.description || '',
      image: imageUrl,
    });
    setIsFavorited(true);
  };

  const handleAddToCart = () => {
    if (!product || stock === 0) return;

    const selectedPhoto = productPhotos[selectedPhotoIndex];
    const fallbackPhotoUrl = product.photo_url ? `/api${product.photo_url}` : null;
    const imageUrl = selectedPhoto?.url ? `/api${selectedPhoto.url}` : fallbackPhotoUrl;

    const added = addToCart({
      id: product.id || product._id,
      name: product.name,
      price: Number(product.price) || 0,
      description: product.description || '',
      image: imageUrl,
      quantity: stock ? Math.min(quantity, stock) : quantity
    });

    if (!added) {
      console.error('Não foi possível adicionar o produto ao carrinho');
      return;
    }

    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setTimeout(() => navigate('/carrinho'), 500);
  };

  if (loading) {
    return (
      <div className="product-detail-container">
        <Header />
        <div className="loading">Carregando produto...</div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-detail-container">
        <Header />
        <div className="error-section">
          <h2>⚠️ {error || 'Produto não encontrado'}</h2>
          <button className="btn-back" onClick={() => navigate('/home')}>
            <FiArrowLeft /> Voltar para Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="product-detail-container">
      <Header />

      {/* Breadcrumb */}
      <div className="breadcrumb">
        <button onClick={() => navigate('/home')}>Home</button>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      {/* Conteúdo Principal */}
      <div className="product-detail-content">
        {/* Coluna Esquerda - Imagem */}
        <div className="product-image-section">
          {productPhotos.length > 0 ? (
            <>
              <img
                src={`/api${productPhotos[selectedPhotoIndex]?.url}`}
                alt={product.name}
                className="product-main-image"
              />
              <div className="product-thumbnails">
                {productPhotos.map((photo, index) => (
                  <button
                    key={photo.id}
                    type="button"
                    className={`thumbnail-button ${selectedPhotoIndex === index ? 'active' : ''}`}
                    onClick={() => setSelectedPhotoIndex(index)}
                  >
                    <img src={`/api${photo.url}`} alt={`${product.name} ${index + 1}`} />
                  </button>
                ))}
              </div>
            </>
          ) : product.photo_url ? (
            <img
              src={`/api${product.photo_url}`}
              alt={product.name}
              className="product-main-image"
            />
          ) : (
            <div className="product-main-image placeholder">
              <FiShoppingCart size={80} />
            </div>
          )}
          <div className="product-actions-top">
            <button
              className={`btn-heart ${isFavorited ? 'favorited' : ''}`}
              title={isFavorited ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
              onClick={handleToggleFavorite}
              type="button"
            >
              <FiHeart size={20} />
            </button>
            <button className="btn-share" title="Compartilhar" type="button">
              <FiShare2 size={20} />
            </button>
          </div>
        </div>

        {/* Coluna Direita - Informações */}
        <div className="product-info-section">
          <button className="btn-back-top" onClick={() => navigate('/home')}>
            <FiArrowLeft /> Voltar
          </button>

          <h1 className="product-title">{product.name}</h1>

          <div className="product-rating">
            <span className="stars">★★★★★</span>
            <span className="reviews-count">(45 avaliações)</span>
          </div>

          <div className="product-price-section">
            <span className="product-price">
              {brlFormatter.format(Number(product.price) || 0)}
            </span> 
          </div>

          {product.description && (
            <div className="product-description">
              <h3>Descrição do Produto</h3>
              <p>{product.description}</p>
            </div>
          )}

          <div className="product-specs">
            <h3>Especificações</h3>
            <ul>
              <li><strong>SKU:</strong> {product.id}</li>
<li>
            <strong>Disponibilidade:</strong>{' '}
            <span className="in-stock">
              {stock == null ? 'Em estoque' : stock > 0 ? `${stock} em estoque` : 'Sem estoque'}
            </span>
          </li>
              <li><strong>Garantia:</strong> 12 meses</li>
              <li><strong>Frete:</strong> Grátis acima de R$ 100</li>
            </ul>
          </div>

          {/* Seletor de Quantidade e Botões */}
          <div className="product-purchase">
            <div className="quantity-selector">
              <label>Quantidade:</label>
              <div className="quantity-controls">
                <button 
                  className="qty-btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <FiMinus />
                </button>
                <input 
                  type="number" 
                  min="1" 
                  max={stock || undefined}
                  value={quantity}
                  disabled={stock === 0}
                  onChange={(e) => {
                    const value = Math.max(1, parseInt(e.target.value) || 1);
                    setQuantity(stock ? Math.min(value, stock) : value);
                  }}
                  className="qty-input"
                />
                <button 
                  className="qty-btn"
                  onClick={() => setQuantity(stock ? Math.min(stock, quantity + 1) : quantity + 1)}
                  disabled={stock !== null && quantity >= stock}
                >
                  <FiPlus />
                </button>
              </div>
            </div>

            <div className="purchase-buttons">
              <button 
                className={`btn-add-cart ${addedToCart ? 'success' : ''}`}
                onClick={handleAddToCart}
                disabled={stock === 0}
              >
                <FiShoppingCart />
                {addedToCart ? 'Adicionado ao Carrinho!' : 'Adicionar ao Carrinho'}
              </button>
              <button className="btn-buy-now" onClick={handleBuyNow} disabled={stock === 0}>
                Comprar Agora
              </button>
            </div>
          </div>

          {/* Info de Segurança */}
          <div className="security-info">
            <p>✓ Compra Segura | ✓ Parcelamento até 12x | ✓ Devolução Grátis</p>
          </div>
        </div>
      </div>

      {/* Produtos Relacionados */}
      {relatedProducts.length > 0 && (
        <section className="related-products">
          <h2>Produtos Relacionados</h2>
          <div className="related-grid">
            {relatedProducts.map((relProduct) => (
              <div 
                key={relProduct.id} 
                className="related-card"
                onClick={() => navigate(`/produto/${relProduct.id}`)}
              >
                {relProduct.photo_url ? (
                  <img 
                    src={`/api${relProduct.photo_url}`} 
                    alt={relProduct.name} 
                  />
                ) : (
                  <div className="related-image placeholder">
                    <FiShoppingCart />
                  </div>
                )}
                <h4>{relProduct.name}</h4>
                <p className="related-price">
                  {brlFormatter.format(Number(relProduct.price) || 0)}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;
