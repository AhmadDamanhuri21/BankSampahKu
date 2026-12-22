import { Test, TestingModule } from '@nestjs/testing';
import { ServiceNasabahController } from './service-nasabah.controller';
import { ServiceNasabahService } from './service-nasabah.service';

describe('ServiceNasabahController', () => {
  let serviceNasabahController: ServiceNasabahController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [ServiceNasabahController],
      providers: [ServiceNasabahService],
    }).compile();

    serviceNasabahController = app.get<ServiceNasabahController>(ServiceNasabahController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(serviceNasabahController.getHello()).toBe('Hello World!');
    });
  });
});
