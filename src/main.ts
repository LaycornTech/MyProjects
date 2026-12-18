import { NestFactory } from '@nestjs/core';
import {MyCartModule } from './my-cart/my-cart.module';

async function bootstrap() {
  const app = await NestFactory.create(MyCartModule);
  await app.listen(4000);
}
bootstrap();
