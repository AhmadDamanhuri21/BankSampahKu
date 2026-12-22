import 'dotenv/config';

import { NestFactory } from '@nestjs/core';
import { ServiceSetoranModule } from './service-setoran.module';

async function bootstrap() {
  const app = await NestFactory.create(ServiceSetoranModule);

  const port = process.env.PORT
    ? Number(process.env.PORT)
    : 3002;

  await app.listen(port);

  console.log(`Service Setoran berjalan pada http://localhost:${port}`);
}

void bootstrap();
