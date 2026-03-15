import "./Home.css";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  const handleConta = () => {
    navigate("/conta");
  };

  return (
    <div className="home">

      <header className="header">
        <div className="top-bar">
          <h2 className="logo">MercadoShop</h2>

          <input 
            type="text" 
            placeholder="Buscar produtos, marcas e muito mais..."
            className="search"
          />

          <div className="menu-right">
            <button onClick={handleConta}>Minha Conta</button>
            <button>Compras</button>
            <button>Favoritos</button>
            <button onClick={handleLogout}>Sair</button>
          </div>
        </div>

        <div className="categories">
          <button>Categorias</button>
          <button>Ofertas</button>
          <button>Cupons</button>
          <button>Supermercado</button>
          <button>Moda</button>
          <button>Vender</button>
          <button>Contato</button>
        </div>
      </header>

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
          <div className="pill">Eletrônicos</div>
          <div className="pill">Moda</div>
          <div className="pill">Casa e Jardim</div>
          <div className="pill">Esportes</div>
          <div className="pill">Veículos</div>
          <div className="pill">Brinquedos</div>
          <div className="pill">Beleza</div>
          <div className="pill">Ferramentas</div>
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