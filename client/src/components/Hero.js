import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1>Sabor do Recôncavo</h1>
          <h2>Sabores Autênticos da Bahia</h2>
          <p>
            Descubra a rica culinária do Recôncavo Baiano em nosso restaurante. 
            Pratos tradicionais preparados com ingredientes frescos e muito amor, 
            trazendo para você toda a essência da cultura gastronômica baiana.
          </p>
          <div className="hero-buttons">
            <a href="#cardapio" className="btn btn-primary">Ver Cardápio</a>
            <a href="#contato" className="btn btn-secondary">Fazer Reserva</a>
          </div>
        </div>
        <div className="hero-image">
          <img 
            src="/img/comida tipica.jpeg" 
            alt="Pratos típicos da culinária baiana do Recôncavo" 
          />
          <div className="image-overlay">
            <span>Tradição e Sabor</span>
          </div>
        </div>
      </div>
      
      <div className="hero-features">
        <div className="feature">
          <div className="feature-icon">🍽️</div>
          <h3>Pratos Tradicionais</h3>
          <p>Receitas autênticas do Recôncavo</p>
        </div>
        <div className="feature">
          <div className="feature-icon">🌿</div>
          <h3>Ingredientes Frescos</h3>
          <p>Produtos selecionados da região</p>
        </div>
        <div className="feature">
          <div className="feature-icon">❤️</div>
          <h3>Feito com Amor</h3>
          <p>Cada prato preparado com carinho</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;