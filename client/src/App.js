import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Sobre from './components/Sobre';
import Cardapio from './components/Cardapio';
import Galeria from './components/Galeria';
import Contato from './components/Contato';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Cardapio />
        <Galeria />
        <Contato />
      </main>
      <Footer />
    </div>
  );
}

export default App;
