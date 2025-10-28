const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir arquivos estáticos do React build
app.use(express.static(path.join(__dirname, '../client/build')));

// Rotas da API
app.get('/api/test', (req, res) => {
  res.json({ message: 'API do Sabor do Recôncavo funcionando!' });
});

// Rota para cardápio
app.get('/api/cardapio', (req, res) => {
  const cardapio = [
    {
      id: 1,
      nome: 'Moqueca de Peixe',
      descricao: 'Tradicional moqueca baiana com peixe fresco, leite de coco e dendê',
      preco: 45.90,
      categoria: 'pratos-principais'
    },
    {
      id: 2,
      nome: 'Acarajé',
      descricao: 'Bolinho de feijão fradinho frito no dendê, recheado com vatapá e camarão',
      preco: 12.90,
      categoria: 'petiscos'
    },
    {
      id: 3,
      nome: 'Bobó de Camarão',
      descricao: 'Cremoso bobó de mandioca com camarões frescos',
      preco: 38.90,
      categoria: 'pratos-principais'
    },
    {
      id: 4,
      nome: 'Cocada',
      descricao: 'Doce tradicional de coco ralado',
      preco: 8.90,
      categoria: 'sobremesas'
    },
    // ADICIONE SEUS NOVOS PRATOS AQUI
    {
      id: 5,
      nome: 'Vatapá',
      descricao: 'Cremoso vatapá baiano com camarões e amendoim',
      preco: 22.90,
      categoria: 'pratos-principais',
      imagem: '/img/vatapa.jpg'
    },
    {
      id: 6,
      nome: 'Caruru',
      descricao: 'Prato tradicional com quiabo, dendê e camarão seco',
      preco: 28.90,
      categoria: 'pratos-principais',
      imagem: '/img/caruru.jpg'
    },
    {
      id: 7,
      nome: 'Maniçoba',
      descricao: 'Prato tradicional paraense adotado na Bahia',
      preco: 42.90,
      categoria: 'pratos-principais',
      imagem: '/img/maniocaba.jpg'
    },
    {
      id: 8,
      nome: 'Xinxim de Galinha',
      descricao: 'Galinha refogada com dendê, gengibre e amendoim',
      preco: 35.90,
      categoria: 'pratos-principais',
      imagem: '/img/xinxim.jpg'
    },
    {
      id: 9,
      nome: 'Quindim',
      descricao: 'Doce tradicional de coco e gemas',
      preco: 6.90,
      categoria: 'sobremesas',
      imagem: '/img/quindim.jpg'
    }
  ];
  res.json(cardapio);
});

// Rota para informações do restaurante
app.get('/api/sobre', (req, res) => {
  const sobre = {
    nome: 'Sabor do Recôncavo',
    descricao: 'Restaurante especializado na culinária típica do Recôncavo Baiano, oferecendo pratos tradicionais preparados com ingredientes frescos e muito amor.',
    endereco: 'Rua das Delícias, 123 - Cachoeira, BA',
    telefone: '(71) 3333-4444',
    horario: 'Segunda a Domingo: 11h às 23h'
  };
  res.json(sobre);
});

// Catch all handler: envia de volta o app React
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/build', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🍽️  Servidor do Sabor do Recôncavo rodando na porta ${PORT}`);
});