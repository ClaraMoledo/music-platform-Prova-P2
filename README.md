# 🎵 Music Platform — Frontend React + Tailwind CSS

Frontend moderno, responsivo e integrado com uma API REST completa para gerenciamento de músicas, artistas, álbuns e usuários.

## 🎯 Objetivo da Atividade

Desenvolver uma aplicação frontend em React com Tailwind CSS que consuma a API do backend, implementando:
- ✅ Autenticação com JWT
- ✅ Controle de acesso por rotas protegidas
- ✅ CRUD completo de usuários, músicas, artistas e álbuns
- ✅ Interface responsiva (desktop e mobile)
- ✅ Mensagens de sucesso e erro
- ✅ Execução completa via Docker Compose

---

## 📦 Tecnologias Utilizadas

| Camada | Tecnologia |
|--------|-----------|
| **Frontend** | React 18 + Vite 5 |
| **Styling** | Tailwind CSS 3 |
| **HTTP Client** | Axios com interceptors JWT |
| **Routing** | React Router DOM v6 |
| **Icons** | Lucide React |
| **Containerização** | Docker + Nginx |
| **Orquestração** | Docker Compose |

---

## 🚀 Como Executar

### ⚠️ Pré-requisito
**O backend (`music-platform-fullstack`) deve estar na pasta pai:**
```
P2/prova/
├── music-platform-frontend/  ← Você está aqui
└── music-platform-fullstack/ ← Backend deve estar aqui
```

### 📋 Opção 1: Com Docker Compose (Recomendado)

```bash
docker compose up --build
```

**Serviços disponíveis:**

| Serviço  | URL | Porta |
|----------|-----|-------|
| Frontend (Nginx) | http://localhost:5173 | 5173 |
| API Backend | http://localhost:3000 | 3000 |
| PostgreSQL | localhost | 5432 |
| MongoDB | localhost | 27017 |

### 💻 Opção 2: Desenvolvimento Local

```bash
# Instalar dependências
npm install

# Configurar variável de ambiente
# Criar arquivo .env com:
VITE_API_URL=http://localhost:3000

# Iniciar servidor de desenvolvimento
npm run dev
```

---

## 🔐 Autenticação

### Fluxo de Login
1. Usuário preenche email e senha no formulário
2. Frontend envia requisição POST para `/api/auth/login`
3. Backend retorna token JWT
4. Token é armazenado em `localStorage`
5. Token é enviado em toda requisição subsequente (header `Authorization: Bearer <token>`)

### Rotas Protegidas
- Todas as rotas, exceto Login e Register, requerem autenticação
- Componente `ProtectedRoute` verifica token antes de renderizar página
- Se token inválido/expirado, usuário é redirecionado para login

---

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── Layout/
│   │   ├── AppLayout.jsx       # Layout principal com navbar + sidebar + player
│   │   ├── PlayerBar.jsx       # Controle de reprodução de música
│   │   ├── Sidebar.jsx         # Menu lateral com navegação
│   │   └── TopBar.jsx          # Barra superior com usuário
│   ├── ui/
│   │   ├── Modal.jsx           # Componente modal reutilizável
│   │   ├── Input.jsx           # Input estilizado
│   │   ├── ConfirmDialog.jsx   # Diálogo de confirmação
│   │   └── Toast.jsx           # Notificações
│   └── ProtectedRoute.jsx       # Wrapper para rotas autenticadas
│
├── pages/
│   ├── LoginPage.jsx            # Autenticação
│   ├── RegisterPage.jsx         # Registro de usuários
│   ├── HomePage.jsx             # Dashboard principal
│   ├── MusicasPage.jsx          # CRUD de músicas
│   ├── ArtistasPage.jsx         # CRUD de artistas
│   ├── AlbunsPage.jsx           # CRUD de álbuns
│   └── UsuariosPage.jsx         # CRUD de usuários (admin)
│
├── contexts/
│   ├── AuthContext.jsx          # Gerenciamento de autenticação (token + user)
│   └── PlayerContext.jsx        # Gerenciamento de reprodução de música
│
├── services/
│   ├── api.js                   # Configuração do Axios + interceptors
│   ├── authService.js           # Login, registro, logout
│   ├── usuarioService.js        # CRUD de usuários
│   ├── musicaService.js         # CRUD de músicas
│   ├── artistaService.js        # CRUD de artistas
│   └── albumService.js          # CRUD de álbuns
│
├── config/
│   └── env.js                   # Variáveis de ambiente
│
├── App.jsx                      # Configuração de rotas
└── main.jsx                     # Entry point
```

---

## 🎨 Funcionalidades Implementadas

### 🔑 Autenticação
- ✅ Página de login com validação
- ✅ Página de registro com seleção de role (user/artist/admin)
- ✅ Armazenamento seguro de JWT em localStorage
- ✅ Logout com limpeza de token e contexto
- ✅ Refresh automático do token (interceptor Axios)

### 👥 Gestão de Usuários
- ✅ Listar todos os usuários (admin)
- ✅ Visualizar detalhes do usuário
- ✅ Editar perfil do usuário
- ✅ Deletar usuário (admin)
- ✅ Controle de acesso por role

### 🎵 Gestão de Músicas
- ✅ Listar músicas com filtros
- ✅ Criar nova música (artista/admin)
- ✅ Editar informações da música
- ✅ Deletar música (artista/admin)
- ✅ Player integrado com controle de play/pause
- ✅ Barra de progresso com seek

### 🎤 Gestão de Artistas
- ✅ Listar artistas
- ✅ Adicionar novo artista
- ✅ Editar artista
- ✅ Remover artista

### 💿 Gestão de Álbuns
- ✅ Listar álbuns
- ✅ Criar álbum
- ✅ Editar álbum
- ✅ Deletar álbum

### 📱 Interface
- ✅ Design responsivo (Tailwind CSS)
- ✅ Temas claro/escuro (preparado)
- ✅ Notificações de sucesso/erro (Toast)
- ✅ Modais para formulários
- ✅ Loading states
- ✅ Tratamento de erros HTTP

---

## 🔧 Configuração de Variáveis de Ambiente

### Para desenvolvimento:
```bash
# Criar arquivo .env
VITE_API_URL=http://localhost:3000
```

### Para Docker Compose:
Ver arquivo [`.env.example`](.env.example)

---

## 🐳 Docker & Docker Compose

### Dockerfile (Multi-stage)
1. **Build stage**: Node 20 Alpine
   - Instala dependências com `npm ci`
   - Faz build com Vite
   
2. **Production stage**: Nginx 1.25 Alpine
   - Copia build para `/usr/share/nginx/html`
   - Configuração nginx customizada para SPA

### docker-compose.yml
Serviços orquestrados:
- **postgres_db**: PostgreSQL 15 Alpine (usuários)
- **mongo_db**: MongoDB 6.0 (músicas/artistas/álbuns)
- **api**: Backend Node.js/Express (porta 3000)
- **frontend**: Nginx com React (porta 5173)

**Rede**: Todos os serviços conectados em `music_network` para comunicação interna.

---

## 🧪 Testando as Funcionalidades

### 1. Registro de Usuário
```bash
curl -X POST http://localhost:3000/api/auth/registrar \
  -H "Content-Type: application/json" \
  -d '{
    "nome":"João Silva",
    "email":"joao@example.com",
    "senha":"Senha@123",
    "role":"user"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email":"joao@example.com",
    "senha":"Senha@123"
  }'
```

### 3. Criar Música (com token)
```bash
curl -X POST http://localhost:3000/api/musicas \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <seu_token_jwt>" \
  -d '{
    "titulo":"Minha Música",
    "artista":"Artista",
    "duracao":180,
    "genero":"Pop",
    "anoLancamento":2024
  }'
```

---

## ✨ Destaques da Implementação

### Context API para Estado Global
- **AuthContext**: Gerencia autenticação (token, user data, login/logout)
- **PlayerContext**: Gerencia reprodução de música (play, pause, seek, progresso)

### Interceptors JWT
O Axios interceptor automaticamente:
- Adiciona token em toda requisição autenticada
- Trata erros 401 (token inválido)
- Pode fazer refresh de token (extensível)

### Componentes Reutilizáveis
- `Modal`: Genérico para forms
- `Input`: Estilizado com Tailwind
- `ConfirmDialog`: Confirmação de deletar
- `Toast`: Notificações flutuantes

### Responsividade
- Layout fluido com Tailwind Grid
- Menu mobile-friendly
- Tabelas responsivas com scroll em mobile

---

## 🚨 Possíveis Problemas e Soluções

| Problema | Solução |
|----------|---------|
| Containers não se comunicam | Verificar rede `music_network` e healthchecks |
| CORS errors | Verificar configuração de CORS no backend |
| Token expirado | Fazer logout e login novamente |
| Porta 5173 em uso | `docker compose down` e tentar novamente |

---

## 📝 Requisitos Implementados

- ✅ Frontend em React
- ✅ Tailwind CSS para estilização
- ✅ Docker + Docker Compose
- ✅ Login e autenticação JWT
- ✅ Controle de acesso por rotas protegidas
- ✅ Navegação entre páginas
- ✅ CRUD completo (usuários, músicas, artistas, álbuns)
- ✅ Mensagens de sucesso/erro
- ✅ Interface responsiva
- ✅ Não depende de `npm start` (roda via Docker)
- ✅ Integração funcional com backend

---

## 📚 Recursos Úteis

- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Docker Docs](https://docs.docker.com)
- [Axios](https://axios-http.com)

---

## 👨‍💻 Autor

Desenvolvido como atividade do Laboratório de Programação Full Stack.

---

**Status**: ✅ Pronto para produção via Docker


```
music-platform-frontend/
├── src/
│   ├── components/
│   │   ├── Layout/         # Sidebar, TopBar, PlayerBar, AppLayout
│   │   ├── ui/             # Modal, Toast, Input, ConfirmDialog
│   │   └── ProtectedRoute.jsx
│   ├── contexts/
│   │   └── AuthContext.jsx # Estado global JWT + roles
│   ├── pages/
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── HomePage.jsx
│   │   ├── MusicasPage.jsx
│   │   ├── ArtistasPage.jsx
│   │   ├── AlbunsPage.jsx
│   │   └── UsuariosPage.jsx  # Admin only
│   ├── services/
│   │   ├── api.js           # Axios + interceptors
│   │   ├── authService.js
│   │   ├── musicaService.js
│   │   ├── artistaService.js
│   │   ├── albumService.js
│   │   └── usuarioService.js
│   └── config/
│       └── env.js
├── Dockerfile
├── nginx.conf
└── .env.example
```

---

## ⚙️ Variáveis de Ambiente

Copie `.env.example` para `.env`:

```bash
cp .env.example .env
```

| Variável        | Descrição                   | Padrão                    |
|-----------------|-----------------------------|---------------------------|
| `VITE_API_URL`  | URL base da API backend     | `http://localhost:3000`   |

> **Importante:** Como o Vite injeta as variáveis em build-time, o `VITE_API_URL` deve apontar para onde o **browser** acessa a API (não dentro da rede Docker). Por isso usamos `localhost:3000`.

---

## 🔐 Controle de Acesso

| Funcionalidade        | user | premium | admin |
|-----------------------|:----:|:-------:|:-----:|
| Ver músicas           | ✅   | ✅      | ✅    |
| Ver artistas          | ✅   | ✅      | ✅    |
| Ver álbuns            | ✅   | ✅      | ✅    |
| CRUD músicas          | ❌   | ❌      | ✅    |
| CRUD artistas         | ❌   | ❌      | ✅    |
| CRUD álbuns           | ❌   | ❌      | ✅    |
| Gerenciar usuários    | ❌   | ❌      | ✅    |

---

## 🐳 Docker — Detalhes

- **Porta frontend:** `5173` (mapeada para Nginx na `80` interna)
- **Build:** multi-stage (Node 20 → Nginx 1.25)
- **Roteamento SPA:** Nginx redireciona todas as rotas para `index.html`
- **Comunicação:** frontend → API via `localhost:3000` (requisições do browser)

---

## 🛠️ Desenvolvimento local (sem Docker)

```bash
cd music-platform-frontend
npm install
npm run dev
# Acesse: http://localhost:5173
```

Certifique-se que a API esteja rodando em `http://localhost:3000`.
