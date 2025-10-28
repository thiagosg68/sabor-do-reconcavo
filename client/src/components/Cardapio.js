import React, { useState, useEffect } from 'react';
import './Cardapio.css';

const Cardapio = () => {
  const [itens, setItens] = useState([]);
  const [filtro, setFiltro] = useState('todos');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCardapio();
  }, []);

  const fetchCardapio = async () => {
    try {
      const response = await fetch('/api/cardapio');
      const data = await response.json();
      setItens(data);
    } catch (error) {
      console.error('Erro ao buscar cardápio:', error);
    } finally {
      setLoading(false);
    }
  };

  const itensFiltrados = filtro === 'todos' 
    ? itens 
    : itens.filter(item => item.categoria === filtro);

  if (loading) {
    return <div className="loading">Carregando cardápio...</div>;
  }

  return (
    <section id="cardapio" className="cardapio">
      <div className="container">
        <h2>Nosso Cardápio</h2>
        
        <div className="filtros">
          <button 
            className={filtro === 'todos' ? 'active' : ''} 
            onClick={() => setFiltro('todos')}
          >
            Todos
          </button>
          <button 
            className={filtro === 'pratos-principais' ? 'active' : ''} 
            onClick={() => setFiltro('pratos-principais')}
          >
            Pratos Principais
          </button>
          <button 
            className={filtro === 'petiscos' ? 'active' : ''} 
            onClick={() => setFiltro('petiscos')}
          >
            Petiscos
          </button>
          <button 
            className={filtro === 'sobremesas' ? 'active' : ''} 
            onClick={() => setFiltro('sobremesas')}
          >
            Sobremesas
          </button>
        </div>

        <div className="itens-cardapio">
          {itensFiltrados.map(item => (
            <div key={item.id} className="item-cardapio">
              {item.imagem && (
                <img 
                  src={item.imagem} 
                  alt={item.nome} 
                  className="item-imagem"
                />
              )}
              <h3>{item.nome}</h3>
              <p className="descricao">{item.descricao}</p>
              <span className="preco">R$ {item.preco.toFixed(2).replace('.', ',')}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cardapio;