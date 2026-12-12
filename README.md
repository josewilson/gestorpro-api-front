<h1 align="center">📦 GestorPRO — Front-end</h1>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white">
  <img alt="React Router" src="https://img.shields.io/badge/React_Router-8-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white">
  <img alt="Axios" src="https://img.shields.io/badge/Axios-1-5A29E4?style=for-the-badge&logo=axios&logoColor=white">
  <img alt="CSS" src="https://img.shields.io/badge/CSS-puro-663399?style=for-the-badge&logo=css&logoColor=white">
  <img alt="Node" src="https://img.shields.io/badge/Node-%E2%89%A522.22-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white">
  <img alt="Vercel" src="https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white">
</p>

> Seu negócio em ordem, do fornecedor à prateleira.

Interface web do GestorPRO para controle de estoque e fornecedores. Consome uma API REST com autenticação por token.

## ✨ Funcionalidades

- 🔐 **Acesso:** criação de conta, login e logout, com redirecionamento quando o token vence
- 📦 **Produtos:** cadastro, exclusão com confirmação e busca que ignora acentos e maiúsculas
- 📊 **Indicadores:** produtos cadastrados, valor total em estoque e itens sem estoque
- 🚚 **Fornecedores:** cadastro e listagem com CNPJ, categoria e telefone

## 🛠️ Tecnologias

| Tecnologia | Uso |
| --- | --- |
| [React 19](https://react.dev) | Interface |
| [Vite 8](https://vite.dev) | Servidor de desenvolvimento e build |
| [React Router 8](https://reactrouter.com) | Rotas |
| [Axios](https://axios-http.com) | Chamadas à API |
| CSS puro | Estilos |
| [Vercel](https://vercel.com) | Hospedagem e proxy da API |

## 🚀 Como rodar

**Pré-requisitos:** Node.js 22.22 ou superior e a API do GestorPRO em `http://localhost:8080`.

```bash
git clone https://github.com/josewilson/gestorpro-api-front.git
cd gestorpro-api-front
npm install
npm run dev
```

Abra o endereço que o Vite mostrar no terminal (por padrão, `http://localhost:5173`).

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o ambiente de desenvolvimento |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run preview` | Serve o build localmente |

## 🔌 Integração com a API

O front chama sempre `/api/...`, e o prefixo é removido antes de chegar ao back-end:

- **Desenvolvimento:** proxy do Vite (`vite.config.js`) para `localhost:8080`
- **Produção:** rewrite da Vercel (`vercel.json`) para o servidor da API

| Método | Rota | Descrição |
| --- | --- | --- |
| `POST` | `/auth/registrar` | Cria a conta |
| `POST` | `/auth/login` | Devolve o token |
| `GET` | `/auth/eu` | Dados do usuário logado |
| `GET` `POST` | `/produtos` | Lista e cadastra produtos |
| `DELETE` | `/produtos/{id}` | Exclui um produto |
| `GET` `POST` | `/fornecedores` | Lista e cadastra fornecedores |

## 📁 Estrutura

```
src/
├── main.jsx            # Rotas
├── Layout.jsx          # Menu lateral e proteção das páginas
├── api.js              # Axios, token e mensagens de erro
├── ui.jsx              # Componentes compartilhados
├── styles.css          # Estilos
└── pages/
    ├── Acesso.jsx      # Entrar e criar conta
    ├── Produtos.jsx
    └── Fornecedores.jsx
```

## ☁️ Deploy

Importe o repositório na Vercel e ajuste o IP do servidor em `vercel.json`, se necessário.
