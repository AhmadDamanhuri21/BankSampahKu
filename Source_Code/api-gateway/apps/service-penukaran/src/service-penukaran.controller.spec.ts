import { Test, TestingModule } from '@nestjs/testing';
import { ServicePenukaranController } from './service-penukaran.controller';
import { ServicePenukaranService } from './service-penukaran.service';

describe('ServicePenukaranController', () => {
  let servicePenukaranController: ServicePenukaranController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [ServicePenukaranController],
      providers: [ServicePenukaranService],
    }).compile();

    servicePenukaranController = app.get<ServicePenukaranController>(ServicePenukaranController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(servicePenukaranController.getHello()).toBe('Hello World!');
    });
  });
});
