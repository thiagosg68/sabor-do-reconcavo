import React, { useState, useEffect } from 'react';
import './Sobre.css';

const Sobre = () => {
  const [info, setInfo] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSobre();
  }, []);

  const fetchSobre = async () => {
    try {
      const response = await fetch('/api/sobre');
      const data = await response.json();
      setInfo(data);
    } catch (error) {
      console.error('Erro ao buscar informações:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Carregando informações...</div>;
  }

  return (
    <section id="sobre" className="sobre">
      <div className="container">
        <div className="sobre-content">
          <div className="sobre-texto">
            <h2>Sobre Nós</h2>
            <h3>{info.nome}</h3>
            <p>{info.descricao}</p>
            
            <div className="info-detalhes">
              <div className="detalhe">
                <h4>📍 Endereço</h4>
                <p>{info.endereco}</p>
              </div>
              
              <div className="detalhe">
                <h4>📞 Telefone</h4>
                <p>{info.telefone}</p>
              </div>
              
              <div className="detalhe">
                <h4>🕐 Horário de Funcionamento</h4>
                <p>{info.horario}</p>
              </div>
            </div>
          </div>
          
          <div className="sobre-imagem">
            <img 
              src="/img/comida tipica.jpeg" 
              alt="Pratos típicos do Recôncavo Baiano" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sobre;