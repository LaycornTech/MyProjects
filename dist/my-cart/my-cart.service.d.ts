import { CreateCartDto } from '../dto/createcart.dto';
import { OrderDto } from '../dto/order.dto';
interface CartItem {
    name: string;
    price: number;
    description: string;
    imageUrl: string;
    quantityOrdered: number;
}
export declare class MyCartService {
    private products;
    private cartItems;
    private wishlistItems;
    getProducts(): {
        id: number;
        name: string;
        Available_Quantity: number;
        description: string;
        imageUrl: string;
        price: number;
    }[] | "All products gotten successfully....";
    getProductsTotalAmount(): number;
    addToCart(createCartDto: CreateCartDto): {
        message: string;
        cart: CartItem[];
    };
    getCart(): {
        message: string;
        cart: any[];
    } | {
        cart: CartItem[];
        message?: undefined;
    };
    moveToWishlist(list: OrderDto): {
        message: string;
        wishlist: CartItem[];
        cart: CartItem[];
    };
    wishlists(): {
        message: string;
        wishlist: any[];
    } | {
        wishlist: CartItem[];
        message?: undefined;
    };
    orderProducts(createCartDto: CreateCartDto): {
        message: string;
        orderDetails: any[];
    };
    listOfOrders(list: OrderDto): any[];
}
export {};
