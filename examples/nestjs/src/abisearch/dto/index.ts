export interface AbisearchDocument {
  id: string
  [key: string]: unknown
}

export interface CreateCollectionDto {
  name: string
}

export interface CollectionInfo {
  name: string
  document_count: number
  created_at: string
}

export interface UploadDocumentsDto {
  documents: Record<string, unknown>[]
}

export interface UploadResult {
  inserted: number
  collection: string
}

export interface SearchDto {
  query: string
  limit?: number
  filters?: SearchFilter[]
}

export interface SearchFilter {
  field: string
  match?: string | number
  range?: { gte?: number; lte?: number }
}

export interface SearchResult {
  id: string
  score: number
  document: Record<string, unknown>
}

export interface SearchResponse {
  results: SearchResult[]
  took_ms: number
}
