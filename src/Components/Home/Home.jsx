import "./Home.css";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="home">

      {/* HEADER */}
      <header className="header">
        <div className="top-bar">
          <h2 className="logo">MercadoShop</h2>

          <input 
            type="text" 
            placeholder="Buscar produtos, marcas e muito mais..."
            className="search"
          />

          <div className="menu-right">
            <span>Minha Conta</span>
            <span>Compras</span>
            <span>Favoritos</span>
            <button onClick={handleLogout}>Sair</button>
          </div>
        </div>

        <div className="categories">
          <span>Categorias</span>
          <span>Ofertas</span>
          <span>Cupons</span>
          <span>Supermercado</span>
          <span>Moda</span>
          <span>Vender</span>
          <span>Contato</span>
        </div>
      </header>

      {/* BANNER */}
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

      {/* CATEGORIAS POPULARES */}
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

      {/* OFERTAS DO DIA (placeholder vazio) */}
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

      {/* FOOTER */}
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