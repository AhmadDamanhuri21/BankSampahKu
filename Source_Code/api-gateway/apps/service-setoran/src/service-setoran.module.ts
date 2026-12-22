import { Module } from '@nestjs/common';

import { ServiceSetoranController } from './service-setoran.controller';
import { ServiceSetoranService } from './service-setoran.service';
import { DatabaseModule } from './database/database.module';
import { NasabahClientModule } from './nasabah-client/nasabah-client.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    DatabaseModule,
    NasabahClientModule,
    AuthModule,
  ],
  controllers: [
    ServiceSetoranController,
  ],
  providers: [
    ServiceSetoranService,
  ],
})
export class ServiceSetoranModule {}