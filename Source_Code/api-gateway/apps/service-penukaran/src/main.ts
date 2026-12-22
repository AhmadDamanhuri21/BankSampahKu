import 'dotenv/config';

import { NestFactory } from '@nestjs/core';
import { ServicePenukaranModule } from './service-penukaran.module';

async function bootstrap() {
  const app = await NestFactory.create(ServicePenukaranModule);

  await app.listen(process.env.PORT ?? 3003);
}

void bootstrap();
