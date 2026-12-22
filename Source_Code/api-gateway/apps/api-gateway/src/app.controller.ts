import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  health() {
    return {
      service: 'BankSampahKu API Gateway',
      status: 'OK',
      version: '1.0.0',
    };
  }
}