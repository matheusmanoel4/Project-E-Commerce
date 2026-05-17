import './App.css';
import Login from './Components/Login/Login';
import Cadastro from './Components/Cadastro/Cadastro';
import Home from './Components/Home/Home';
import StorePage from './Components/Store/StorePage';
import Categorias from './Components/Pages/Categorias';
import PesquisaProdutos from './Components/Pages/PesquisaProdutos';
import ProductDetail from './Components/Pages/ProductDetail';
import Favoritos from './Components/Pages/Favoritos';
import Conta from './Components/Minha conta/Conta';
import InformacoesPerfil from './Components/Conta/InformaçõesPerfil';
import Seguranca from './Components/Conta/Seguranca';
import Enderecos from './Components/Conta/Enderecos';
import ShoppingCart from './Components/ShoppingCart/ShoppingCart';
import { Routes, Route, Navigate } from 'react-router-dom';

const RequireAuth = ({ children }) => {
  const authToken = localStorage.getItem('authToken');

  if (!authToken) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

const RedirectIfAuth = ({ children }) => {
  const authToken = localStorage.getItem('authToken');

  if (authToken) {
    return <Navigate to="/home" replace />;
  }

  return children;
};

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/login" element={<RedirectIfAuth><Login /></RedirectIfAuth>} />
        <Route path="/cadastro" element={<RedirectIfAuth><Cadastro /></RedirectIfAuth>} />
        <Route path="/home" element={<RequireAuth><Home /></RequireAuth>} />
        <Route path="/pesquisa" element={<RequireAuth><PesquisaProdutos /></RequireAuth>} />
        <Route path="/categorias" element={<RequireAuth><Categorias /></RequireAuth>} />
        <Route path="/loja" element={<RequireAuth><StorePage /></RequireAuth>} />
        <Route path="/loja/:id" element={<RequireAuth><StorePage /></RequireAuth>} />
        <Route path="/produto/:id" element={<RequireAuth><ProductDetail /></RequireAuth>} />
        <Route path="/carrinho" element={<RequireAuth><ShoppingCart /></RequireAuth>} />
        <Route path="/favoritos" element={<RequireAuth><Favoritos /></RequireAuth>} />
        <Route path="/conta" element={<RequireAuth><Conta /></RequireAuth>} />
        <Route path="/conta/informacoes" element={<RequireAuth><InformacoesPerfil /></RequireAuth>} />
        <Route path="/conta/seguranca" element={<RequireAuth><Seguranca /></RequireAuth>} />
        <Route path="/conta/enderecos" element={<RequireAuth><Enderecos /></RequireAuth>} />
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </div>
  );
}

export default App;
