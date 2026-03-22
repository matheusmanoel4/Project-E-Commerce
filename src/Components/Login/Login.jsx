import {FaUser, FaLock} from 'react-icons/fa';
import {useState} from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import './Login.css';

const Login = () => {

    const[username, setUsername] = useState("");
    const[password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (event) => {
    event.preventDefault();

    if (!username || !password) {
      alert('Email e senha são obrigatórios');
      return;
    }

    const usersRaw = localStorage.getItem('users');
    const users = usersRaw ? JSON.parse(usersRaw) : [];
    const user = users.find(u => u.email === username);

    if (!user) {
      alert('Usuário não encontrado. Cadastre-se primeiro.');
      return;
    }

    if (user.password !== password) {
      alert('Senha incorreta.');
      return;
    }

    localStorage.setItem('userEmail', username);
    localStorage.setItem('userName', `${user.name} ${user.surname}`.trim() || username);
    localStorage.setItem('currentUser', JSON.stringify(user));
    if (user.id) {
      localStorage.setItem('userId', user.id);
    }
    navigate('/home');
};

  return (
   <div className="login-page">
     <div className="container">
      <form onSubmit={handleSubmit}> 
          <h1>Faça seu Login</h1>
          <div className='input-field'>
              <input type="email" 
              placeholder="Digite seu email" 
              required
              onChange={(e) => setUsername(e.target.value)} 
              />
              <FaUser className="icon" />
          </div>
          <div className='input-field'>
              <input type="password" 
              placeholder="Digite sua senha" 
              onChange={(e) => setPassword(e.target.value)} />
              <FaLock className="icon" />
          </div>

      <div className="recall-forget">
          <label>
              <input type="checkbox" />
              Lembrar-me
          </label>
          <a href="#">Esqueceu a senha?</a>
      </div>

          <button>Entrar</button>

          <div className="signup-link">
              <p>Não tem uma conta? <Link to="/cadastro">Cadastre-se</Link></p>
          </div>
      </form>
     </div>
   </div>
  )
}

export default Login
