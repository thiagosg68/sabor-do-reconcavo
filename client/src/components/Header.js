import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <nav className="navbar">
        <div className="logo">
          <h1>Sabor do Recôncavo</h1>
          <img 
            src="/img/comida tipica.jpeg" 
            alt="imagem de comida típica do recôncavo baiano" 
            width="80px" 
            height="80px"
          />
        </div>
        <ul className="nav-links">
          <li><a href="#sobre">Sobre</a></li>
          <li><a href="#cardapio">Cardápio</a></li>
          <li><a href="#galeria">Galeria</a></li>
          <li><a href="#contato">Contato</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;