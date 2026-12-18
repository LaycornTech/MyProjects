import { MyCartService } from './my-cart.service';
import { CreateCartDto } from 'src/dto/createcart.dto';
import { OrderDto } from 'src/dto/order.dto';
export declare class MyCartController {
    private readonly MyCartService;
    constructor(MyCartService: MyCartService);
    checkAllProducts(): import("../entities/product.entities").Product[] | "All products gotten successfully....";
    getTotalAmountOfProducts(): number;
    orderProducts(createCartDto: CreateCartDto): {
        message: string;
        orderDetails: any[];
    };
    listOfOrders(list: OrderDto): any[];
    saveForLater(wish: OrderDto): void;
}
