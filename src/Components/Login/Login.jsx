import {FaUser, FaLock} from 'react-icons/fa';
import {useState} from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import './Login.css';

const Login = () => {

    const[username, setUsername] = useState("");
    const[password, setPassword] = useState("");
    const navigate = useNavigate();
    const handleSubmit = async (event) => {
    event.preventDefault();

    const payload = {
  "email": username,
  "password": password
    };

    try {
      const response = await axios.post('/api/auth/login', payload);
      if (response.status == 200) {
        navigate('/Home');
    } }catch (error) {
      console.warn(error);
    }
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
