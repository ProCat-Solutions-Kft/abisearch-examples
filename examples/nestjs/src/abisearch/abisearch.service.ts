import { Injectable, HttpException } from '@nestjs/common'
import {
  CollectionInfo,
  CreateCollectionDto,
  UploadDocumentsDto,
  UploadResult,
  SearchDto,
  SearchResponse,
  AbisearchDocument,
} from './dto'

@Injectable()
export class AbisearchService {
  private readonly baseUrl: string
  private readonly apiKey: string

  constructor() {
    this.baseUrl = process.env.ABISEARCH_API_URL || 'https://abisearch-api.abigel.ai'
    this.apiKey = process.env.ABISEARCH_API_KEY || ''
  }

  private async request<T>(method: string, path: string, body?: unknown): Promise<T> {
    const res = await fetch(`${this.baseUrl}${path}`, {
      method,
      headers: {
        'X-API-Key': this.apiKey,
        'Content-Type': 'application/json',
      },
      body: body ? JSON.stringify(body) : undefined,
    })

    if (!res.ok) {
      const error = await res.json().catch(() => ({ detail: res.statusText }))
      throw new HttpException(error.detail || 'Abisearch API error', res.status)
    }

    return res.json()
  }

  // --- Collections ---

  async createCollection(dto: CreateCollectionDto): Promise<CollectionInfo> {
    return this.request('POST', '/collections', dto)
  }

  async listCollections(): Promise<CollectionInfo[]> {
    return this.request('GET', '/collections')
  }

  async getCollection(name: string): Promise<CollectionInfo> {
    return this.request('GET', `/collections/${encodeURIComponent(name)}`)
  }

  async deleteCollection(name: string): Promise<void> {
    await this.request('DELETE', `/collections/${encodeURIComponent(name)}`)
  }

  // --- Documents ---

  async uploadDocuments(collection: string, dto: UploadDocumentsDto): Promise<UploadResult> {
    return this.request('POST', `/collections/${encodeURIComponent(collection)}/documents`, dto)
  }

  async getDocument(collection: string, id: string): Promise<AbisearchDocument> {
    return this.request('GET', `/collections/${encodeURIComponent(collection)}/documents/${encodeURIComponent(id)}`)
  }

  async updateDocument(collection: string, id: string, data: Record<string, unknown>): Promise<AbisearchDocument> {
    return this.request('PUT', `/collections/${encodeURIComponent(collection)}/documents/${encodeURIComponent(id)}`, data)
  }

  async deleteDocument(collection: string, id: string): Promise<void> {
    await this.request('DELETE', `/collections/${encodeURIComponent(collection)}/documents/${encodeURIComponent(id)}`)
  }

  async bulkDeleteDocuments(collection: string, ids: string[]): Promise<void> {
    await this.request('POST', `/collections/${encodeURIComponent(collection)}/documents/delete`, { ids })
  }

  // --- Search ---

  async search(collection: string, dto: SearchDto): Promise<SearchResponse> {
    return this.request('POST', `/collections/${encodeURIComponent(collection)}/search`, dto)
  }
}
