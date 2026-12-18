import { Module } from '@nestjs/common';
import { MyCartController } from 'src/my-cart/my-cart.controller';
import { MyCartModule } from 'src/my-cart/my-cart.module';
import { MyCartService } from 'src/my-cart/my-cart.service';

@Module({
imports: [MyCartModule],

controllers: [MyCartController],
providers: [MyCartService]

})
export class AppModule {}
