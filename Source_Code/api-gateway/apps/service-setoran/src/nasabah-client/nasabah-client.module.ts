import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { NasabahClientService } from './nasabah-client.service';

@Module({
  imports: [
    HttpModule.register({
      timeout: 5000,
      maxRedirects: 0,
    }),
  ],
  providers: [NasabahClientService],
  exports: [NasabahClientService],
})
export class NasabahClientModule {}
