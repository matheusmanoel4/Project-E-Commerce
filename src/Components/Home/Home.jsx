import "./Home.css";
import Header from "../Shared/Header";

const Home = () => {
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
          <div className="offer-card"></div>
          <div className="offer-card"></div>
          <div className="offer-card"></div>
          <div className="offer-card"></div>
          <div className="offer-card"></div>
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