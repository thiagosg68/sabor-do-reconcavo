# 🍽️ Sabor do Recôncavo

Website moderno para restaurante especializado na culinária típica do Recôncavo Baiano, desenvolvido com **React** e **Node.js**.

## 🚀 Tecnologias Utilizadas

### Frontend
- **React** 18+ - Biblioteca JavaScript para interfaces
- **CSS3** - Estilização responsiva
- **Fetch API** - Consumo da API REST

### Backend
- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **CORS** - Controle de acesso
- **Helmet** - Segurança HTTP
- **Morgan** - Logging de requisições
- **Dotenv** - Variáveis de ambiente

## 📁 Estrutura do Projeto

```
Sabor-do-Recôncavo/
├── client/                 # Frontend React
│   ├── public/
│   │   └── img/           # Imagens estáticas
│   ├── src/
│   │   ├── components/    # Componentes React
│   │   │   ├── Header.js
│   │   │   ├── Sobre.js
│   │   │   ├── Cardapio.js
│   │   │   └── Footer.js
│   │   ├── App.js         # Componente principal
│   │   └── App.css        # Estilos globais
│   └── package.json
├── server/                 # Backend Node.js
│   └── server.js          # Servidor Express
├── package.json           # Dependências do projeto
└── .env                   # Variáveis de ambiente
```

## 🛠️ Instalação e Execução

### Pré-requisitos
- Node.js (versão 14 ou superior)
- npm ou yarn

### 1. Clone o repositório
```bash
git clone <url-do-repositorio>
cd Sabor-do-Recôncavo
```

### 2. Instale as dependências do backend
```bash
npm install
```

### 3. Instale as dependências do frontend
```bash
cd client
npm install
cd ..
```

### 4. Execute o projeto em modo desenvolvimento
```bash
# Executa backend e frontend simultaneamente
npm run dev
```

Ou execute separadamente:

```bash
# Backend (porta 5000)
npm run server

# Frontend (porta 3000) - em outro terminal
npm run client
```

### 5. Acesse a aplicação
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000

## 📋 Scripts Disponíveis

- `npm start` - Inicia apenas o servidor backend
- `npm run dev` - Inicia backend e frontend simultaneamente
- `npm run server` - Inicia o servidor com nodemon (reload automático)
- `npm run client` - Inicia apenas o frontend React
- `npm run build` - Gera build de produção do React

## 🍽️ Funcionalidades

### Frontend (React)
- **Header Responsivo** - Navegação com logo e menu
- **Seção Sobre** - Informações do restaurante (consumidas da API)
- **Cardápio Dinâmico** - Lista de pratos com filtros por categoria
- **Footer** - Informações de contato e redes sociais
- **Design Responsivo** - Adaptável a diferentes tamanhos de tela
- **Quebra Automática de Linha** - Texto adaptativo

### Backend (Node.js/Express)
- **API REST** - Endpoints para dados do restaurante
- **CORS Habilitado** - Permite requisições do frontend
- **Middleware de Segurança** - Helmet para headers seguros
- **Logging** - Morgan para monitoramento de requisições
- **Servir Arquivos Estáticos** - Build do React em produção

## 🌐 Endpoints da API

### GET `/api/test`
Teste de conectividade da API
```json
{
  "message": "API do Sabor do Recôncavo funcionando!"
}
```

### GET `/api/cardapio`
Retorna o cardápio completo
```json
[
  {
    "id": 1,
    "nome": "Moqueca de Peixe",
    "descricao": "Tradicional moqueca baiana com peixe fresco, leite de coco e dendê",
    "preco": 45.90,
    "categoria": "pratos-principais"
  }
]
```

### GET `/api/sobre`
Retorna informações do restaurante
```json
{
  "nome": "Sabor do Recôncavo",
  "descricao": "Restaurante especializado na culinária típica do Recôncavo Baiano...",
  "endereco": "Rua das Delícias, 123 - Cachoeira, BA",
  "telefone": "(71) 3333-4444",
  "horario": "Segunda a Domingo: 11h às 23h"
}
```

## 🎨 Características do Design

- **Paleta de Cores:** Tons terrosos inspirados na cultura baiana
- **Tipografia:** Georgia (serif) para títulos, Arial (sans-serif) para textos
- **Layout Responsivo:** Grid CSS e Flexbox
- **Animações Suaves:** Hover effects e transições CSS
- **Acessibilidade:** Labels adequados e contraste apropriado

## 🚀 Deploy

### Produção
1. Execute o build do frontend:
```bash
npm run build
```

2. Configure as variáveis de ambiente:
```bash
PORT=5000
NODE_ENV=production
```

3. Inicie o servidor:
```bash
npm start
```

O servidor servirá os arquivos estáticos do React e a API REST.

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor
Cleiton dos Santos Gomes
Desenvolvido com ❤️ para promover a rica culinária do Recôncavo Baiano.

---

**Sabor do Recôncavo** - Sabores autênticos da Bahia em cada prato! 🇧🇷