# Abisearch

AI-powered semantic search API. Upload your data (JSON, Excel), get instant vector search with natural language queries.

**Console:** [abisearch.abigel.ai](https://abisearch.abigel.ai) | **API:** `https://abisearch-api.abigel.ai` | **Docs:** [abisearch.abigel.ai/docs](https://abisearch.abigel.ai/docs)

## Quick Start

### 1. Get your API key

Sign up at [abisearch.abigel.ai/register](https://abisearch.abigel.ai/register), create a project, and generate an API key.

### 2. Create a collection

```bash
curl -X POST https://abisearch-api.abigel.ai/collections \
  -H "X-API-Key: ak_your_api_key" \
  -H "Content-Type: application/json" \
  -d '{"name": "products"}'
```

### 3. Upload documents

```bash
curl -X POST https://abisearch-api.abigel.ai/collections/products/documents \
  -H "X-API-Key: ak_your_api_key" \
  -H "Content-Type: application/json" \
  -d '{
  "documents": [
    {"name": "Red Sneakers", "price": 89, "category": "shoes"},
    {"name": "Blue Running Shoes", "price": 120, "category": "shoes"},
    {"name": "Black Leather Boots", "price": 199, "category": "boots"}
  ]
}'
```

### 4. Search

```bash
curl -X POST https://abisearch-api.abigel.ai/collections/products/search \
  -H "X-API-Key: ak_your_api_key" \
  -H "Content-Type: application/json" \
  -d '{"query": "comfortable running shoe", "limit": 5}'
```

```json
{
  "results": [
    {
      "id": "a1b2c3d4-...",
      "score": 0.92,
      "document": {
        "name": "Blue Running Shoes",
        "price": 120,
        "category": "shoes"
      }
    }
  ],
  "took_ms": 45.2
}
```

## API Reference

**Base URL:** `https://abisearch-api.abigel.ai`

**Auth:** `X-API-Key: ak_...` header on every request.

### Collections

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/collections` | Create collection |
| `GET` | `/collections` | List collections |
| `GET` | `/collections/{name}` | Get collection info |
| `DELETE` | `/collections/{name}` | Delete collection |

### Documents

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/collections/{name}/documents` | Upload documents (bulk) |
| `GET` | `/collections/{name}/documents/{id}` | Get document |
| `PUT` | `/collections/{name}/documents/{id}` | Update document |
| `DELETE` | `/collections/{name}/documents/{id}` | Delete document |
| `POST` | `/collections/{name}/documents/delete` | Bulk delete |

### Search

```
POST /collections/{name}/search
```

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `query` | string | yes | Natural language search query |
| `limit` | integer | no | Max results, 1-100 (default: 5) |
| `filters` | array | no | Field filters |

**Filters:**

```json
{"field": "category", "match": "shoes"}
{"field": "price", "range": {"gte": 50, "lte": 200}}
```

### Error Codes

| Status | Description |
|--------|-------------|
| `401` | Missing or invalid API key |
| `402` | Insufficient balance |
| `404` | Collection or document not found |
| `409` | Collection already exists |
| `429` | Free tier daily limit reached |

### Pricing

| Tier | Daily Requests | Upload Limit |
|------|---------------|--------------|
| Free (balance = 0) | 100/day | 5 MB |
| Paid (balance > 0) | Unlimited | Unlimited |

## NestJS Integration Example

See [`examples/nestjs/`](examples/nestjs/) for a full working NestJS module with service, controller, and DTOs.

## Self-Hosting

```bash
docker compose build && docker compose up -d
```

See [`.env.example`](.env.example) for all configuration options.

## OAuth Setup

### Google

1. [Google Cloud Console](https://console.cloud.google.com/) > **APIs & Services** > **Credentials**
2. Create project (if needed)
3. **OAuth consent screen** > External > fill app name, email
4. **Create Credentials** > **OAuth 2.0 Client ID** > Web application
5. Add **Authorized redirect URI**:
   - Local: `http://localhost:5173/auth/callback?provider=google`
   - Production: `https://abisearch.abigel.ai/auth/callback?provider=google`
6. Copy Client ID and Client Secret to `.env`:
   ```
   GOOGLE_CLIENT_ID=123456789.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=GOCSPX-...
   ```

### GitHub

1. [GitHub Developer Settings](https://github.com/settings/developers) > **OAuth Apps** > **New OAuth App**
2. Fill in:
   - **Application name**: Abisearch
   - **Homepage URL**: `https://abisearch.abigel.ai`
   - **Authorization callback URL**: `https://abisearch.abigel.ai/auth/callback?provider=github`
3. Copy Client ID, generate Client Secret, add to `.env`:
   ```
   GITHUB_CLIENT_ID=Ov23li...
   GITHUB_CLIENT_SECRET=...
   ```

## Stripe Setup

1. [Stripe Dashboard](https://dashboard.stripe.com/) > **Developers** > **API keys**
2. Copy keys to `.env`:
   ```
   STRIPE_SECRET_KEY=sk_test_...
   STRIPE_PUBLISHABLE_KEY=pk_test_...
   ```
3. For webhooks: **Developers** > **Webhooks** > **Add endpoint**
   - URL: `https://abisearch-api.abigel.ai/webhooks/stripe`
   - Events: `checkout.session.completed`
   - Copy signing secret:
     ```
     STRIPE_WEBHOOK_SECRET=whsec_...
     ```

## Tech Stack

**Backend:** Python, FastAPI, SQLAlchemy (async), PostgreSQL, Qdrant, PyJWT, aiosmtplib

**Frontend:** React, TypeScript, Vite, Tailwind CSS, React Router, i18next
