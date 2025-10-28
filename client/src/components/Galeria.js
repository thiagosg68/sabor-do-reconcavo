import React, { useState } from 'react';
import './Galeria.css';

const Galeria = () => {
  const [imagemSelecionada, setImagemSelecionada] = useState(null);

  const imagens = [
    {
      id: 1,
      src: "/img/comida tipica.jpeg",
      alt: "Moqueca de Peixe tradicional",
      titulo: "Moqueca de Peixe",
      descricao: "Nossa famosa moqueca preparada com dendê e leite de coco"
    },
    {
      id: 2,
      src: "/client/public/img/acaraje.jpeg",
      alt: "Acarajé recém frito",
      titulo: "Acarajé",
      descricao: "Bolinho de feijão fradinho frito no dendê"
    },
    {
      id: 3,
      src: "/img/comida tipica.jpeg",
      alt: "Bobó de Camarão cremoso",
      titulo: "Bobó de Camarão",
      descricao: "Cremoso bobó de mandioca com camarões frescos"
    },
    {
      id: 4,
      src: "/img/comida tipica.jpeg",
      alt: "Ambiente acolhedor do restaurante",
      titulo: "Nosso Ambiente",
      descricao: "Ambiente acolhedor com decoração típica baiana"
    },
    {
      id: 5,
      src: "/img/comida tipica.jpeg",
      alt: "Cocada tradicional",
      titulo: "Sobremesas",
      descricao: "Doces tradicionais preparados artesanalmente"
    },
    {
      id: 6,
      src: "/img/comida tipica.jpeg",
      alt: "Mesa completa com pratos baianos",
      titulo: "Mesa Completa",
      descricao: "Uma experiência gastronômica completa"
    }
  ];

  const abrirModal = (imagem) => {
    setImagemSelecionada(imagem);
  };

  const fecharModal = () => {
    setImagemSelecionada(null);
  };

  return (
    <section id="galeria" className="galeria">
      <div className="container">
        <h2>Nossa Galeria</h2>
        <p className="galeria-descricao">
          Conheça nossos pratos e ambiente através de nossas fotos
        </p>
        
        <div className="galeria-grid">
          {imagens.map((imagem) => (
            <div 
              key={imagem.id} 
              className="galeria-item"
              onClick={() => abrirModal(imagem)}
            >
              <img src={imagem.src} alt={imagem.alt} />
              <div className="galeria-overlay">
                <h3>{imagem.titulo}</h3>
                <p>{imagem.descricao}</p>
                <span className="ver-mais">Ver mais 👁️</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal para imagem ampliada */}
      {imagemSelecionada && (
        <div className="modal" onClick={fecharModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="modal-close" onClick={fecharModal}>&times;</span>
            <img src={imagemSelecionada.src} alt={imagemSelecionada.alt} />
            <div className="modal-info">
              <h3>{imagemSelecionada.titulo}</h3>
              <p>{imagemSelecionada.descricao}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Galeria;