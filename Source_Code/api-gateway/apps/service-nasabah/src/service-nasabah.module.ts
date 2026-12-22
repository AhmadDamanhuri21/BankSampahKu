import { Module } from '@nestjs/common';
import { ServiceNasabahController } from './service-nasabah.controller';
import { ServiceNasabahService } from './service-nasabah.service';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './auth/auth.module';
import { RolesGuard } from './auth/roles.guard';
import { InternalNasabahController } from './internal/internal-nasabah.controller';
import { InternalTokenGuard } from './internal/internal-token.guard';

@Module({
  imports: [DatabaseModule, AuthModule],
  controllers: [
    ServiceNasabahController,
    InternalNasabahController,
  ],
  providers: [
    ServiceNasabahService,
    RolesGuard,
    InternalTokenGuard,
  ],
})
export class ServiceNasabahModule {}
