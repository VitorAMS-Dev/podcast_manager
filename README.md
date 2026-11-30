# 🎙️ Podcast Manager API

API REST para gerenciamento de podcasts e episódios, construída **sem frameworks web** —
apenas com os módulos nativos do Node.js (`http`, `url`).

## Stack
- Node.js
- TypeScript
- Módulo nativo `http` (roteamento manual)

## Estrutura de pastas
```
podcast-manager/
├── package.json
├── tsconfig.json
├── src/
│   ├── server.ts                 # Entrypoint — cria o servidor http
│   ├── routes/
│   │   └── router.ts             # Roteador manual (method + regex de path)
│   ├── controllers/
│   │   └── podcastController.ts  # Traduz request/response HTTP
│   ├── services/
│   │   └── podcastService.ts     # Regras de negócio e filtros
│   ├── repositories/
│   │   └── podcastRepository.ts  # Acesso aos dados mockados
│   ├── models/
│   │   └── podcast.ts            # Interfaces (Podcast, Episode)
│   ├── data/
│   │   └── podcasts.json         # "Banco de dados" em memória
│   ├── utils/
│   │   └── http.ts               # Helpers de resposta JSON padronizada
│   └── errors/
│       └── AppError.ts           # Erros customizados (AppError, NotFoundError)
```

## Como executar

```bash
npm install
npm run dev        # desenvolvimento (ts-node-dev com hot reload)

# ou, para build de produção:
npm run build
npm start
```

Servidor sobe em `http://localhost:3000`.

## Endpoints

### `GET /api/podcasts`
Lista todos os podcasts. Aceita filtro opcional por categoria.

**Exemplo de requisição:**
```
GET http://localhost:3000/api/podcasts
GET http://localhost:3000/api/podcasts?category=Tecnologia
```

**Exemplo de resposta (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": 1,
      "title": "Tech Insights",
      "category": "Tecnologia",
      "host": "Marina Ferreira",
      "episodes": [
        { "id": 101, "name": "O futuro da IA generativa", "podcastId": 1, "durationMinutes": 42, "releaseDate": "2026-08-01" }
      ]
    }
  ]
}
```

### `GET /api/podcasts/episode`
Filtra episódios por nome do episódio e/ou nome do podcast (busca parcial, case-insensitive).

**Exemplo de requisição:**
```
GET http://localhost:3000/api/podcasts/episode?name=ia
GET http://localhost:3000/api/podcasts/episode?podcast=Economia
GET http://localhost:3000/api/podcasts/episode?name=ia&podcast=Tech
```

**Exemplo de resposta (200):**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "id": 101,
      "name": "O futuro da IA generativa",
      "podcastId": 1,
      "durationMinutes": 42,
      "releaseDate": "2026-08-01",
      "podcastTitle": "Tech Insights"
    }
  ]
}
```

### Erros
Rotas inexistentes retornam `404`:
```json
{ "success": false, "message": "Rota GET /api/xyz não encontrada" }
```

## Observações de design
- O roteador é minimalista de propósito (sem regex libs, sem framework), registrando rotas mais
  específicas (`/api/podcasts/episode`) antes das genéricas (`/api/podcasts`) para evitar colisão.
- `utils/http.ts` centraliza o formato de resposta (`{ success, data, count }` / `{ success, message }`),
  garantindo consistência entre endpoints.
- `readRequestBody` já está pronto em `utils/http.ts` para quando o CRUD for expandido (POST/PUT).
