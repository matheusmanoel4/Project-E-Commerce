import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Header from '../Shared/Header';
import './Seguranca.css';

const API_BASE_URL = 'http://localhost:8080';

const Seguranca = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const navigate = useNavigate();

  const getLocalUserContext = () => {
    const currentRaw = localStorage.getItem('currentUser');
    if (currentRaw) {
      try {
        return JSON.parse(currentRaw);
      } catch {
        return null;
      }
    }

    const email = localStorage.getItem('userEmail');
    if (email) {
      return { email };
    }

    return null;
  };

  const fetchBackendUser = async () => {
    const localUser = getLocalUserContext();
    if (!localUser) {
      return null;
    }

    if (localUser.id) {
      const response = await axios.get(`${API_BASE_URL}/users/${localUser.id}`);
      return response.data;
    }

    const response = await axios.get(`${API_BASE_URL}/users`);
    const users = response.data || [];
    return users.find((user) => user.email === localUser.email) || null;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    setMessageType('');

    try {
      const backendUser = await fetchBackendUser();
      if (!backendUser) {
        setMessage('Usuário não encontrado. Faça login novamente.');
        setMessageType('error');
        return;
      }

      if (backendUser.password !== currentPassword) {
        setMessage('Senha atual incorreta.');
        setMessageType('error');
        return;
      }

      if (!newPassword || !confirmPassword) {
        setMessage('Preencha todos os campos para alterar a senha.');
        setMessageType('error');
        return;
      }

      if (newPassword !== confirmPassword) {
        setMessage('A nova senha e a confirmação não coincidem.');
        setMessageType('error');
        return;
      }

      await axios.put(
        `${API_BASE_URL}/users/${backendUser.id}`,
        { password: newPassword },
        { headers: { 'Content-Type': 'application/json' } }
      );

      const updatedUser = { ...backendUser, password: newPassword };
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));

      const usersRaw = localStorage.getItem('users');
      if (usersRaw) {
        try {
          const users = JSON.parse(usersRaw);
          const updatedUsers = users.map((user) =>
            user.id === backendUser.id ? { ...user, password: newPassword } : user
          );
          localStorage.setItem('users', JSON.stringify(updatedUsers));
        } catch {
          // ignore malformed local storage users
        }
      }

      setMessage('Senha alterada com sucesso.');
      setMessageType('success');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error) {
      console.error(error);
      if (error.response && error.response.status === 404) {
        setMessage('Usuário não encontrado no backend. Faça login novamente.');
      } else {
        setMessage('Erro ao atualizar a senha. Verifique o servidor e tente novamente.');
      }
      setMessageType('error');
    }
  };

  return (
    <div className="seguranca-page">
      <Header />

      <div className="seguranca-container">
        <button className="back-button" onClick={() => navigate('/conta')}>
          Voltar para Minha Conta
        </button>

        <div className="seguranca-card">
          <h1>Segurança da conta</h1>
          <p>Altere sua senha com segurança. Informe a senha atual para prosseguir.</p>

          <form onSubmit={handleSubmit} className="seguranca-form">
            <label>
              Senha atual
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Digite sua senha atual"
                required
              />
            </label>

            <label>
              Nova senha
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Digite a nova senha"
                required
              />
            </label>

            <label>
              Confirme a nova senha
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirme a nova senha"
                required
              />
            </label>

            {message && (
              <div className={`message ${messageType === 'error' ? 'error' : 'success'}`}>
                {message}
              </div>
            )}

            <button type="submit" className="save-button">
              Alterar senha
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Seguranca;
