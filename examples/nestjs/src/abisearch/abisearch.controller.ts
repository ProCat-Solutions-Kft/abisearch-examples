import { Controller, Get, Post, Put, Delete, Param, Body, Query } from '@nestjs/common'
import { AbisearchService } from './abisearch.service'
import { CreateCollectionDto, UploadDocumentsDto, SearchDto } from './dto'

@Controller('search')
export class AbisearchController {
  constructor(private readonly abisearch: AbisearchService) {}

  // --- Collections ---

  @Post('collections')
  createCollection(@Body() dto: CreateCollectionDto) {
    return this.abisearch.createCollection(dto)
  }

  @Get('collections')
  listCollections() {
    return this.abisearch.listCollections()
  }

  @Get('collections/:name')
  getCollection(@Param('name') name: string) {
    return this.abisearch.getCollection(name)
  }

  @Delete('collections/:name')
  deleteCollection(@Param('name') name: string) {
    return this.abisearch.deleteCollection(name)
  }

  // --- Documents ---

  @Post('collections/:name/documents')
  uploadDocuments(@Param('name') name: string, @Body() dto: UploadDocumentsDto) {
    return this.abisearch.uploadDocuments(name, dto)
  }

  @Get('collections/:name/documents/:id')
  getDocument(@Param('name') name: string, @Param('id') id: string) {
    return this.abisearch.getDocument(name, id)
  }

  @Put('collections/:name/documents/:id')
  updateDocument(@Param('name') name: string, @Param('id') id: string, @Body() data: Record<string, unknown>) {
    return this.abisearch.updateDocument(name, id, data)
  }

  @Delete('collections/:name/documents/:id')
  deleteDocument(@Param('name') name: string, @Param('id') id: string) {
    return this.abisearch.deleteDocument(name, id)
  }

  // --- Search ---

  @Post('collections/:name/search')
  search(@Param('name') name: string, @Body() dto: SearchDto) {
    return this.abisearch.search(name, dto)
  }
}
