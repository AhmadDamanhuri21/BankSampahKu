import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HttpModule } from '@nestjs/axios';
import { JwtModule } from '@nestjs/jwt';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import type { Request } from 'express';

import { AppController } from './app.controller';
import { GatewayController } from './gateway/gateway.controller';
import { GatewayV2Controller } from './gateway/gateway-v2.controller';
import { GatewayService } from './gateway/gateway.service';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { NasabahResolver } from './graphql/nasabah.resolver';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    HttpModule,
    JwtModule.registerAsync({
      useFactory: () => ({
        secret: process.env.JWT_SECRET,
        signOptions: { expiresIn: '1d' },
      }),
    }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(
        process.cwd(),
        'apps/api-gateway/src/graphql/schema.gql',
      ),
      path: '/graphql',
      sortSchema: true,
      context: (context: { req: Request }) => ({
        req: context.req,
      }),
    }),
  ],
  controllers: [
    AppController,
    GatewayController,
    GatewayV2Controller,
  ],
  providers: [
    GatewayService,
    JwtAuthGuard,
    NasabahResolver,
  ],
})
export class AppModule {}
