import { Test, TestingModule } from '@nestjs/testing';
import { CustomerController } from './customer.controller';

describe('ControllerService', () => {
  let service: CustomerController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CustomerController],
    }).compile();

    service = module.get<CustomerController>(CustomerController);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
