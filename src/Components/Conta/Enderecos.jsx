import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../Shared/Header';
import './Enderecos.css';

const Enderecos = () => {
  const [userData, setUserData] = useState({
    endereco: '',
    cep: ''
  });

  useEffect(() => {
    const endereco = localStorage.getItem('userAddress') || '';
    const cep = localStorage.getItem('userCEP') || '';

    setUserData({ endereco, cep });
  }, []);

  const handleSave = async () => {
    const cepLimpo = userData.cep.replace(/\D/g, '');
    
    if (!cepLimpo) {
      alert('Digite um CEP para salvar.');
      return;
    }
    
    if (cepLimpo.length !== 8) {
      alert('CEP deve ter 8 dígitos numéricos.');
      return;
    }

    try {
      console.log('Buscando CEP:', cepLimpo);
      const response = await axios.get(`https://brasilapi.com.br/api/cep/v1/${cepLimpo}`);
      console.log('Resposta da API:', response.data);
      
      const data = response.data;
      const endereco = `${data.street || ''}, ${data.neighborhood || ''}, ${data.city || ''} - ${data.state || ''}`;
      
      const novosDados = { endereco, cep: cepLimpo };
      setUserData(novosDados);
      
      localStorage.setItem('userCEP', cepLimpo);
      localStorage.setItem('userAddress', endereco);
      
      console.log('Endereço atualizado:', endereco);
    } catch (error) {
      console.error('Erro ao buscar CEP:', error.message, error.response?.data);
      alert('CEP inválido. Não foi possível salvar.');
    }
  };

  const handleCEPChange = (e) => {
    const cepValue = e.target.value.replace(/\D/g, '').slice(0, 8);
    setUserData({ ...userData, cep: cepValue });
  };

  return (
    <div className="enderecos-page">
      <Header />

      <div className="enderecos-container">
        <h1>Meus Endereços</h1>

        <section className="box">
          <h2>Adicionar novo endereço</h2>
          <div className="campo">
            <label className="label">CEP</label>
            <div className="cep-field-group">
              <button className="save-cep-button" onClick={handleSave}>
                Buscar CEP
              </button>
              <input
                className="cep-input"
                type="text"
                value={userData.cep}
                onChange={handleCEPChange}
                placeholder="Digite seu CEP"
                maxLength="8"
              />
            </div>
          </div>

          {userData.endereco && (
            <div className="campo">
              <label className="label">Endereço</label>
              <span className="endereco-display">{userData.endereco}</span>
            </div>
          )}

          {userData.endereco && (
            <button className="confirm-button" onClick={() => {
            }}>
              Confirmar Endereço
            </button>
          )}
        </section>

        {userData.endereco && (
          <section className="box">
            <h2>Endereços salvos</h2>
            <div className="endereco-item">
              <p><strong>CEP:</strong> {userData.cep}</p>
              <p><strong>Endereço:</strong> {userData.endereco}</p>
            </div>
          </section>
        )}
      </div>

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

export default Enderecos;
