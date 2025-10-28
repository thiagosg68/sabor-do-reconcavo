import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Sabor do Recôncavo</h3>
            <p>Sabores autênticos da Bahia em cada prato.</p>
          </div>
          
          <div className="footer-section">
            <h4>Contato</h4>
            <p>📍 Rua das Delícias, 123 - Cachoeira, BA</p>
            <p>📞 (71) 3333-4444</p>
            <p>✉️ contato@sabordoreconcavo.com.br</p>
          </div>
          
          <div className="footer-section">
            <h4>Horários</h4>
            <p>Segunda a Domingo</p>
            <p>11h às 23h</p>
          </div>
          
          <div className="footer-section">
            <h4>Redes Sociais</h4>
            <div className="social-links">
              <a href="https://facebook.com/saborreconcavo" target="_blank" rel="noopener noreferrer" aria-label="Facebook">📘</a>
              <a href="https://instagram.com/saborreconcavo" target="_blank" rel="noopener noreferrer" aria-label="Instagram">📷</a>
              <a href="https://wa.me/5571333344444" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">💬</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Sabor do Recôncavo. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;