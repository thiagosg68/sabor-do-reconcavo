# 🍽️ Frontend - Sabor do Recôncavo

Frontend React do website do restaurante **Sabor do Recôncavo**, especializado na culinária típica do Recôncavo Baiano.

Este projeto foi criado com [Create React App](https://github.com/facebook/create-react-app).

## 🚀 Scripts Disponíveis

No diretório do projeto, você pode executar:

### `npm start`

Executa a aplicação em modo de desenvolvimento.\
Abra [http://localhost:3000](http://localhost:3000) para visualizar no seu navegador.

A página irá recarregar quando você fizer alterações.\
Você também verá erros de lint no console.

### `npm test`

Inicia o executor de testes no modo interativo de observação.\
Consulte a seção sobre [executar testes](https://facebook.github.io/create-react-app/docs/running-tests) para mais informações.

### `npm run build`

Compila a aplicação para produção na pasta `build`.\
Ele agrupa corretamente o React no modo de produção e otimiza a compilação para o melhor desempenho.

A compilação é minificada e os nomes dos arquivos incluem hashes.\
Sua aplicação está pronta para ser implantada!

Consulte a seção sobre [implantação](https://facebook.github.io/create-react-app/docs/deployment) para mais informações.

### `npm run eject`

**Nota: esta é uma operação sem volta. Uma vez que você execute `eject`, você não pode voltar atrás!**

Se você não estiver satisfeito com a ferramenta de build e as escolhas de configuração, você pode fazer `eject` a qualquer momento. Este comando removerá a dependência de build única do seu projeto.

Em vez disso, ele copiará todos os arquivos de configuração e as dependências transitivas (webpack, Babel, ESLint, etc) diretamente para o seu projeto, para que você tenha controle total sobre eles. Todos os comandos, exceto `eject`, ainda funcionarão, mas apontarão para os scripts copiados para que você possa ajustá-los. Neste ponto você estará por conta própria.

Você nunca precisa usar `eject`. O conjunto de recursos curados é adequado para implantações pequenas e médias, e você não deve se sentir obrigado a usar este recurso. No entanto, entendemos que esta ferramenta não seria útil se você não pudesse personalizá-la quando estiver pronto para isso.

## 📚 Saiba Mais

Você pode aprender mais na [documentação do Create React App](https://facebook.github.io/create-react-app/docs/getting-started).

Para aprender React, consulte a [documentação do React](https://pt-br.reactjs.org/).

### Divisão de Código (Code Splitting)

Esta seção foi movida para: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analisando o Tamanho do Bundle

Esta seção foi movida para: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Criando um Progressive Web App

Esta seção foi movida para: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Configuração Avançada

Esta seção foi movida para: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Implantação (Deploy)

Esta seção foi movida para: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` falha ao minificar

Esta seção foi movida para: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

## 🎨 Componentes do Projeto

### `Header.js`
- Cabeçalho responsivo com logo e navegação
- Menu com links para seções (Sobre, Cardápio, Galeria, Contato)

### `Sobre.js`
- Seção com informações do restaurante
- Consumo da API `/api/sobre` para dados dinâmicos
- Layout responsivo com texto e imagem

### `Cardapio.js`
- Lista dinâmica de pratos do cardápio
- Filtros por categoria (Todos, Pratos Principais, Petiscos, Sobremesas)
- Consumo da API `/api/cardapio`

### `Footer.js`
- Rodapé com informações de contato
- Links para redes sociais
- Horários de funcionamento

## 🔧 Configurações

### Proxy
O arquivo `package.json` inclui configuração de proxy para o backend:
```json
"proxy": "http://localhost:5000"
```

Isso permite que o frontend faça requisições para a API sem problemas de CORS durante o desenvolvimento.

### Estilos
- CSS Modules para cada componente
- Responsividade com CSS Grid e Flexbox
- Paleta de cores temática (tons terrosos baianos)
- Quebra automática de linha implementada
