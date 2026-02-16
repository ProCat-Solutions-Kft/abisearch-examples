import { Module } from '@nestjs/common'
import { AbisearchService } from './abisearch.service'
import { AbisearchController } from './abisearch.controller'

@Module({
  providers: [AbisearchService],
  controllers: [AbisearchController],
  exports: [AbisearchService],
})
export class AbisearchModule {}
