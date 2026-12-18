"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const my_cart_module_1 = require("./my-cart/my-cart.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(my_cart_module_1.MyCartModule);
    await app.listen(4000);
}
bootstrap();
//# sourceMappingURL=main.js.map