import './App.css';
import Login from './Components/Login/Login';
import Cadastro from './Components/Cadastro/Cadastro';
import Home from './Components/Home/Home';
import StorePage from './Components/Store/StorePage';
import Categorias from './Components/Pages/Categorias';
import PesquisaProdutos from './Components/Pages/PesquisaProdutos';
import ProductDetail from './Components/Pages/ProductDetail';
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

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/home" element={<RequireAuth><Home /></RequireAuth>} />
        <Route path="/pesquisa" element={<PesquisaProdutos />} />
        <Route path="/categorias" element={<Categorias />} />
        <Route path="/loja" element={<RequireAuth><StorePage /></RequireAuth>} />
        <Route path="/loja/:id" element={<RequireAuth><StorePage /></RequireAuth>} />
        <Route path="/produto/:id" element={<ProductDetail />} />
        <Route path="/carrinho" element={<RequireAuth><ShoppingCart /></RequireAuth>} />
        <Route path="/conta" element={<RequireAuth><Conta /></RequireAuth>} />
        <Route path="/conta/informacoes" element={<RequireAuth><InformacoesPerfil /></RequireAuth>} />
        <Route path="/conta/seguranca" element={<RequireAuth><Seguranca /></RequireAuth>} />
        <Route path="/conta/enderecos" element={<RequireAuth><Enderecos /></RequireAuth>} />
        <Route path="/" element={<Login />} />
      </Routes>
    </div>
  );
}

export default App;
