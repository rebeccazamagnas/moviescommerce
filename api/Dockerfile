# Usa Node 22 (compatível com better-sqlite3 12.x)
FROM node:22-bookworm-slim

WORKDIR /app

# Se faltar binário prebuilt, garante toolchain para compilar
RUN apt-get update \
 && apt-get install -y --no-install-recommends python3 make g++ libsqlite3-dev \
 && rm -rf /var/lib/apt/lists/*

# Instala dependências (com ou sem package-lock)
COPY package.json package-lock.json* ./
RUN npm ci --omit=dev || npm install --omit=dev

# Copia o restante do código
COPY . .

ENV NODE_ENV=production
EXPOSE 3000
CMD ["node", "index.js"]
