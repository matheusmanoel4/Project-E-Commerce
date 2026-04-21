import { FaUser, FaLock, FaEnvelope } from 'react-icons/fa';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Cadastro.css';
import axios from 'axios';

const Cadastro = () => {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (password !== confirmPassword) {
      alert("As senhas não coincidem!");
      return;
    }

    const payload = {
      "name": name,
      "last_name": surname,
      "email": email,
      "password": password,
      "role": "admin"
    };

    const userName = `${name} ${surname}`.trim();

    const newUser = {
      name,
      surname,
      email,
      password
    };

    try {
      const response = await axios.post('/api/users', payload);
      console.log('Usuário cadastrado com sucesso (API).');
      if (response.data && response.data.id) {
        localStorage.setItem('userId', response.data.id);
      }
    } catch (error) {
      console.warn('Falha ao cadastrar no backend, usando apenas localStorage:', error);
    } finally {
      const usersRaw = localStorage.getItem('users');
      const users = usersRaw ? JSON.parse(usersRaw) : [];
      const exists = users.some(u => u.email === email);
      if (!exists) {
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
      }

      localStorage.setItem('userEmail', email);
      localStorage.setItem('userName', userName || email);
      localStorage.setItem('currentUser', JSON.stringify(newUser));
      localStorage.setItem('userAddress', '');
      localStorage.setItem('userCEP', '');
      navigate('/login');
    }
  };

  return (
    <div className="cadastro-page">
      <div className="container">
        <form onSubmit={handleSubmit}> 
          <h1>Crie sua conta</h1>

        <div className="name-fields">
          <div className="input-field">
            <input 
              type="text" 
              placeholder="Digite seu nome" 
              required 
              onChange={(e) => setName(e.target.value)} 
            />
            <FaUser className="icon" />
          </div>

          <div className="input-field">
            <input 
              type="text" 
              placeholder="Digite seu sobrenome" 
              required 
              onChange={(e) => setSurname(e.target.value)} 
            />
            <FaUser className="icon" />
          </div>
        </div>

        <div className="input-field">
          <input 
            type="email" 
            placeholder="Digite seu email" 
            required 
            onChange={(e) => setEmail(e.target.value)} 
          />
          <FaEnvelope className="icon" />
        </div>

        <div className="input-field">
          <input 
            type="password" 
            placeholder="Crie sua senha" 
            required 
            onChange={(e) => setPassword(e.target.value)} 
          />
          <FaLock className="icon" />
        </div>

        <div className="input-field">
          <input 
            type="password" 
            placeholder="Confirme sua senha" 
            required 
            onChange={(e) => setConfirmPassword(e.target.value)} 
          />
          <FaLock className="icon" />
        </div>

        <button type="submit">Cadastrar</button>

        <div className="signup-link">
          <p>Já tem uma conta? <Link to="/login">Faça login</Link></p>
        </div>
      </form>
      </div>
    </div>
  );
};

export default Cadastro;
