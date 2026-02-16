# Abisearch NestJS Integration

Drop-in NestJS module for the [Abisearch](https://abisearch.abigel.ai) semantic search API.

## Setup

1. Copy `src/abisearch/` into your NestJS project.

2. Set environment variables:

```env
ABISEARCH_API_URL=https://abisearch-api.abigel.ai
ABISEARCH_API_KEY=ak_your_api_key
```

3. Import the module:

```typescript
import { AbisearchModule } from './abisearch'

@Module({
  imports: [AbisearchModule],
})
export class AppModule {}
```

## Usage

Inject `AbisearchService` anywhere:

```typescript
import { AbisearchService } from './abisearch'

@Injectable()
export class ProductService {
  constructor(private readonly abisearch: AbisearchService) {}

  async onModuleInit() {
    await this.abisearch.createCollection({ name: 'products' })

    await this.abisearch.uploadDocuments('products', {
      documents: [
        { name: 'Red Sneakers', price: 89, category: 'shoes' },
        { name: 'Blue Running Shoes', price: 120, category: 'shoes' },
        { name: 'Black Leather Boots', price: 199, category: 'boots' },
      ],
    })
  }

  async search(query: string) {
    return this.abisearch.search('products', {
      query,
      limit: 10,
      filters: [
        { field: 'category', match: 'shoes' },
        { field: 'price', range: { gte: 50, lte: 200 } },
      ],
    })
  }
}
```

## Files

```
src/abisearch/
  abisearch.module.ts    # NestJS module
  abisearch.service.ts   # API client service
  abisearch.controller.ts # REST controller (optional)
  dto/index.ts           # TypeScript interfaces
  index.ts               # Barrel export
```

## Controller Endpoints

The included controller exposes all Abisearch operations under `/search`:

| Method | Path | Description |
|--------|------|-------------|
| POST | /search/collections | Create collection |
| GET | /search/collections | List collections |
| GET | /search/collections/:name | Get collection |
| DELETE | /search/collections/:name | Delete collection |
| POST | /search/collections/:name/documents | Upload documents |
| GET | /search/collections/:name/documents/:id | Get document |
| PUT | /search/collections/:name/documents/:id | Update document |
| DELETE | /search/collections/:name/documents/:id | Delete document |
| POST | /search/collections/:name/search | Search |

Remove `AbisearchController` from the module if you only need the service.
