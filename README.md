# Stack: API (Node/Express + SQLite) + Front (Angular + Bootstrap) via Docker Compose

## Estrutura esperada
```
docker-compose-bundle/
  docker-compose.yml
  .env.example
  README.md
  api/
    Dockerfile
    .dockerignore
    # coloque aqui **TODO o código** da API (o conteúdo de movies-api do seu ZIP)
    package.json
    index.js
    db.js
    ...
    data/        # (persistência do SQLite - mapeada em volume)
  web/
    Dockerfile
    nginx.conf
    # coloque aqui o **projeto Angular** (o ZIP ng-ecommerce-bootstrap-full que gerei)
    package.json
    angular.json
    src/
    ...
```

## Passos
1. Crie um arquivo `.env` na raiz, baseado em `.env.example`.
2. Copie o **código da API** para `api/` (toda a pasta `movies-api/`).
3. Copie o **projeto Angular** para `web/` (conteúdo do ZIP `ng-ecommerce-bootstrap-full.zip`).

### Importante (API_BASE do Angular)
No front, edite `src/app/shared/api.ts` e defina:
```ts
// opção A: usar proxy do Nginx (recomendado)
export const API_BASE = '';
```
> Com `API_BASE = ''`, os serviços usam caminhos relativos (`/movies`, `/login`, etc). O Nginx irá **proxy** para a API.

Alternativa:
```ts
// opção B: usar prefixo /api
export const API_BASE = '/api';
```
e então ajuste o `nginx.conf` (já configurado com /api).

## Subir os serviços
```bash
docker compose build
docker compose up -d
```
- Front: http://localhost:4200
- API:   http://localhost:3000

## Login & admin
Crie um usuário (ex.: via `POST /users`). Faça login no front. Para ver botões de **editar/remover**, o usuário deve ter `role: "admin"`.
