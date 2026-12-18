import { Module } from '@nestjs/common';
import { MyCartService } from './my-cart.service';
import { MyCartController } from './my-cart.controller';
import { SharedModule } from 'src/shared/shared.module';

@Module({
imports: [SharedModule],
    exports:[MyCartService],
    providers: [MyCartService],
    controllers: [MyCartController]

})
export class MyCartModule {}
