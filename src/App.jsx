import './App.css';
import Login from './Components/Login/Login';
import Cadastro from './Components/Cadastro/Cadastro';
import Home from './Components/Home/Home';
import Conta from './Components/Minha conta/Conta';
import InformacoesPerfil from './Components/Conta/InformaçõesPerfil';
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/home" element={<Home />} />
        <Route path="/conta" element={<Conta />} />
        <Route path="/conta/informacoes" element={<InformacoesPerfil />} />
        <Route path="/" element={<Login />} />
      </Routes>
    </div>
  );
}

export default App;
