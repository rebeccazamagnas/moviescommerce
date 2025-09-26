# --- build ---
FROM node:22-alpine AS build
WORKDIR /app

# Copia manifestos primeiro (se houver lock, ele vai junto; se não houver, ok)
COPY package.json package-lock.json* ./
RUN npm install

# Copia o restante do projeto e compila
COPY . .
RUN npm run build

# --- runtime ---
FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/ng-ecommerce /usr/share/nginx/html
EXPOSE 80
