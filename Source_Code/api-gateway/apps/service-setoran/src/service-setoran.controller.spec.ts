import { Test, TestingModule } from '@nestjs/testing';
import { ServiceSetoranController } from './service-setoran.controller';
import { ServiceSetoranService } from './service-setoran.service';

describe('ServiceSetoranController', () => {
  let serviceSetoranController: ServiceSetoranController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [ServiceSetoranController],
      providers: [ServiceSetoranService],
    }).compile();

    serviceSetoranController = app.get<ServiceSetoranController>(ServiceSetoranController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(serviceSetoranController.getHello()).toBe('Hello World!');
    });
  });
});
