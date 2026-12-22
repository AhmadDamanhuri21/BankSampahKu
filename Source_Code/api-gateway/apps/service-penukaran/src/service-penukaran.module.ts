import { Module } from '@nestjs/common';

import { ServicePenukaranController } from './service-penukaran.controller';
import { ServicePenukaranService } from './service-penukaran.service';

import { DatabaseModule } from './database/database.module';
import { NasabahClientModule } from './nasabah-client/nasabah-client.module';
import { AuthModule } from './auth/auth.module';
import { RolesGuard } from './auth/roles.guard';

@Module({
  imports: [
    DatabaseModule,
    NasabahClientModule,
    AuthModule,
  ],
  controllers: [ServicePenukaranController],
  providers: [
    ServicePenukaranService,
    RolesGuard,
  ],
})
export class ServicePenukaranModule {}
