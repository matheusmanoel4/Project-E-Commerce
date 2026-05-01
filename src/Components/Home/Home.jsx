import "./Home.css";
import { useState, useEffect, useMemo } from "react";
import axios from "axios";
import Header from "../Shared/Header";

const Home = () => {
  const [randomProducts, setRandomProducts] = useState([]);

  const brlFormatter = useMemo(() => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }), []);

  useEffect(() => {
    const loadRandomProducts = async () => {
      try {
        const resp = await axios.get('/api/products');
        const allProducts = Array.isArray(resp.data) ? resp.data : [];
        
        if (allProducts.length === 0) {
          setRandomProducts([]);
          return;
        }

        // embaralhar e pegar até 5 produtos aleatórios
        const shuffled = [...allProducts].sort(() => Math.random() - 0.5);
        setRandomProducts(shuffled.slice(0, 5));
      } catch (err) {
        console.warn('Erro ao carregar produtos aleatórios:', err);
        setRandomProducts([]);
      }
    };

    loadRandomProducts();
  }, []);

  return (
    <div className="home">
      <Header />

      <section className="banner">
        <div className="banner-content">
          <h1>MEGA OFERTAS</h1>
          <p>Até 70% OFF + Frete Grátis</p>
          <div className="banner-buttons">
            <button className="primary">ATÉ 70% OFF</button>
            <button className="secondary">FRETE GRÁTIS</button>
          </div>
        </div>
      </section>

      <section className="popular">
        <h2>Categorias populares</h2>

        <div className="popular-grid">
          <button className="category-button">Eletrônicos</button>
          <button className="category-button">Moda</button>
          <button className="category-button">Casa e Jardim</button>
          <button className="category-button">Esportes</button>
          <button className="category-button">Veículos</button>
          <button className="category-button">Brinquedos</button>
          <button className="category-button">Beleza</button>
          <button className="category-button">Ferramentas</button>
        </div>
      </section>

      <section className="offers">
        <h2>Ofertas do dia</h2>

        <div className="offers-grid">
          {randomProducts.length === 0 ? (
            <>
              <div className="offer-card"></div>
              <div className="offer-card"></div>
              <div className="offer-card"></div>
              <div className="offer-card"></div>
              <div className="offer-card"></div>
            </>
          ) : (
            randomProducts.map((product) => (
              <div className="offer-card" key={product.id}>
                {product.photo_url ? (
                  <img src={`/api${product.photo_url}`} alt={product.name} className="offer-image" />
                ) : (
                  <div className="offer-image placeholder" />
                )}
                <div className="offer-info">
                  <h4>{product.name}</h4>
                  <p className="offer-price">{brlFormatter.format(Number(product.price) || 0)}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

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

export default Home;