# ── Stage 1: Build ──────────────────────────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app

# ARG para receber a URL da API em build-time (Vite injeta via import.meta.env)
ARG VITE_API_URL=http://localhost:3000
ENV VITE_API_URL=$VITE_API_URL

# Copia arquivos de dependências
COPY package*.json ./

# Instala dependências
RUN npm ci

# Copia código-fonte
COPY . .

# Build de produção
RUN npm run build

# ── Stage 2: Serve com Nginx ─────────────────────────────────────────────────
FROM nginx:1.25-alpine

# Copia build gerado para o diretório do Nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Copia configuração customizada do Nginx (SPA routing)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
