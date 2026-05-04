import { Test, TestingModule } from '@nestjs/testing';
import { TramiteController } from './tramite.controller';

describe('TramiteController', () => {
  let controller: TramiteController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TramiteController],
    }).compile();

    controller = module.get<TramiteController>(TramiteController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
