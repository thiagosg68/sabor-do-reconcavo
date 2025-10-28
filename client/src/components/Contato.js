import React, { useState } from 'react';
import './Contato.css';

const Contato = () => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    data: '',
    pessoas: '',
    mensagem: ''
  });

  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aqui você pode integrar com uma API de envio de email
    console.log('Dados do formulário:', formData);
    setEnviado(true);
    
    // Reset do formulário após 3 segundos
    setTimeout(() => {
      setEnviado(false);
      setFormData({
        nome: '',
        email: '',
        telefone: '',
        data: '',
        pessoas: '',
        mensagem: ''
      });
    }, 3000);
  };

  return (
    <section id="contato" className="contato">
      <div className="container">
        <h2>Entre em Contato</h2>
        <p className="contato-descricao">
          Faça sua reserva ou entre em contato conosco. Será um prazer atendê-lo!
        </p>

        <div className="contato-content">
          <div className="contato-info">
            <div className="info-card">
              <div className="info-icon">📍</div>
              <h3>Endereço</h3>
              <p>Rua das Delícias, 123<br />Cachoeira, BA - CEP: 40000-000</p>
            </div>

            <div className="info-card">
              <div className="info-icon">📞</div>
              <h3>Telefone</h3>
              <p>(71) 3333-4444<br />WhatsApp: (71) 99999-8888</p>
            </div>

            <div className="info-card">
              <div className="info-icon">🕐</div>
              <h3>Horário de Funcionamento</h3>
              <p>Segunda a Domingo<br />11h às 23h</p>
            </div>

            <div className="info-card">
              <div className="info-icon">✉️</div>
              <h3>Email</h3>
              <p>contato@saborreconcavo.com.br<br />reservas@saborreconcavo.com.br</p>
            </div>
          </div>

          <div className="contato-form">
            <form onSubmit={handleSubmit}>
              <h3>Fazer Reserva</h3>
              
              <div className="form-group">
                <label htmlFor="nome">Nome Completo *</label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  value={formData.nome}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="telefone">Telefone *</label>
                  <input
                    type="tel"
                    id="telefone"
                    name="telefone"
                    value={formData.telefone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="data">Data da Reserva *</label>
                  <input
                    type="date"
                    id="data"
                    name="data"
                    value={formData.data}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="pessoas">Número de Pessoas *</label>
                  <select
                    id="pessoas"
                    name="pessoas"
                    value={formData.pessoas}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Selecione</option>
                    <option value="1">1 pessoa</option>
                    <option value="2">2 pessoas</option>
                    <option value="3">3 pessoas</option>
                    <option value="4">4 pessoas</option>
                    <option value="5">5 pessoas</option>
                    <option value="6+">6 ou mais pessoas</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="mensagem">Mensagem ou Observações</label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  rows="4"
                  value={formData.mensagem}
                  onChange={handleChange}
                  placeholder="Alguma observação especial para sua reserva?"
                ></textarea>
              </div>

              <button type="submit" className="btn-enviar" disabled={enviado}>
                {enviado ? '✅ Enviado com sucesso!' : 'Fazer Reserva'}
              </button>
            </form>
          </div>
        </div>

        <div className="contato-actions">
          <a href="tel:+5571333344444" className="action-btn">
            📞 Ligar Agora
          </a>
          <a href="https://wa.me/5571999998888" target="_blank" rel="noopener noreferrer" className="action-btn whatsapp">
            💬 WhatsApp
          </a>
          <a href="mailto:contato@saborreconcavo.com.br" className="action-btn">
            ✉️ Enviar Email
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contato;