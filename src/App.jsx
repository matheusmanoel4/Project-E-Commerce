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
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/home" element={<Home />} />
        <Route path="/pesquisa" element={<PesquisaProdutos />} />
        <Route path="/categorias" element={<Categorias />} />
        <Route path="/loja" element={<StorePage />} />
        <Route path="/loja/:id" element={<StorePage />} />
        <Route path="/produto/:id" element={<ProductDetail />} />
        <Route path="/carrinho" element={<ShoppingCart />} />
        <Route path="/conta" element={<Conta />} />
        <Route path="/conta/informacoes" element={<InformacoesPerfil />} />
        <Route path="/conta/seguranca" element={<Seguranca />} />
        <Route path="/conta/enderecos" element={<Enderecos />} />
        <Route path="/" element={<Login />} />
      </Routes>
    </div>
  );
}

export default App;
