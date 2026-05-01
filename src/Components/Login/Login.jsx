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
        const token = response.data?.token;

        if (token) {
          localStorage.setItem('authToken', token);
        }

        try {
          const usersResponse = await axios.get('/api/users');
          const users = usersResponse.data || [];
          const currentUser = users.find((user) => user.email === username);

          if (currentUser) {
            const fullName = `${currentUser.name || ''} ${currentUser.last_name || currentUser.surname || ''}`.trim();
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            localStorage.setItem('userEmail', currentUser.email || username);
            localStorage.setItem('userName', fullName || currentUser.email || username);
            if (currentUser.id) {
              localStorage.setItem('userId', currentUser.id);
            }
          } else {
            localStorage.setItem('userEmail', username);
          }
        } catch (lookupError) {
          console.warn('Nao foi possivel carregar os dados do usuario logado:', lookupError);
          localStorage.setItem('userEmail', username);
        }

        navigate('/home');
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
