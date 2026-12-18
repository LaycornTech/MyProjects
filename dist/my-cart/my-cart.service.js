"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MyCartService = void 0;
const common_1 = require("@nestjs/common");
const db_1 = require("../db/db");
let MyCartService = class MyCartService {
    constructor() {
        this.products = db_1.products.map((product) => ({ ...product }));
        this.cartItems = [];
        this.wishlistItems = [];
    }
    getProducts() {
        if (this.products.length > 0) {
            return this.products;
        }
        return 'All products gotten successfully....';
    }
    getProductsTotalAmount() {
        return this.products.reduce((previousValue, currentValue) => {
            return previousValue + currentValue.price * currentValue.Available_Quantity;
        }, 0);
    }
    addToCart(createCartDto) {
        const { name, requiredQuantity } = createCartDto;
        if (!name || !requiredQuantity || requiredQuantity <= 0) {
            throw new Error('Please provide a valid product name and required quantity.');
        }
        const product = this.products.find((item) => item.name.toLowerCase() === name.toLowerCase());
        if (!product) {
            throw new Error('Sorry, the product you are trying to add to cart does not exist.');
        }
        if (product.Available_Quantity < requiredQuantity) {
            throw new Error('Sorry, the required quantity is not available in stock.');
        }
        const existingCartItem = this.cartItems.find((item) => item.name.toLowerCase() === name.toLowerCase());
        if (existingCartItem) {
            existingCartItem.quantityOrdered += requiredQuantity;
        }
        else {
            this.cartItems.push({
                name: product.name,
                price: product.price,
                description: product.description,
                imageUrl: product.imageUrl,
                quantityOrdered: requiredQuantity,
            });
        }
        return {
            message: 'Item added to cart successfully.',
            cart: this.cartItems,
        };
    }
    getCart() {
        if (this.cartItems.length === 0) {
            return { message: 'Your cart is currently empty.', cart: [] };
        }
        return { cart: this.cartItems };
    }
    moveToWishlist(list) {
        const { name, quantityOrdered } = list;
        if (!name || !quantityOrdered || quantityOrdered <= 0) {
            throw new Error('Please provide a valid product name and quantity to save for later.');
        }
        const cartItem = this.cartItems.find((item) => item.name.toLowerCase() === name.toLowerCase());
        if (!cartItem) {
            throw new Error('This item is not currently in your cart.');
        }
        if (cartItem.quantityOrdered < quantityOrdered) {
            throw new Error('You cannot move more than the quantity you have in your cart.');
        }
        cartItem.quantityOrdered -= quantityOrdered;
        if (cartItem.quantityOrdered === 0) {
            this.cartItems = this.cartItems.filter((item) => item.name.toLowerCase() !== name.toLowerCase());
        }
        const existingWishItem = this.wishlistItems.find((item) => item.name.toLowerCase() === name.toLowerCase());
        if (existingWishItem) {
            existingWishItem.quantityOrdered += quantityOrdered;
        }
        else {
            this.wishlistItems.push({
                name: cartItem.name,
                price: cartItem.price,
                description: cartItem.description,
                imageUrl: cartItem.imageUrl,
                quantityOrdered,
            });
        }
        return {
            message: 'Item moved to wishlist successfully.',
            wishlist: this.wishlistItems,
            cart: this.cartItems,
        };
    }
    wishlists() {
        if (this.wishlistItems.length === 0) {
            return { message: 'Your wishlist is empty.', wishlist: [] };
        }
        return { wishlist: this.wishlistItems };
    }
    orderProducts(createCartDto) {
        let myCart = [];
        if (createCartDto.name && createCartDto.requiredQuantity) {
            const stockLeft = this.products.find((product) => product.name.toLowerCase() === createCartDto.name.toLowerCase());
            if (stockLeft) {
                if (stockLeft.Available_Quantity >= createCartDto.requiredQuantity) {
                    stockLeft.Available_Quantity -= createCartDto.requiredQuantity;
                    this.products.map((product) => {
                        if (product.name.toLowerCase() === createCartDto.name.toLowerCase()) {
                            myCart.push({
                                name: product.name,
                                price: product.price,
                                description: product.description,
                                imageUrl: product.imageUrl,
                                quantityOrdered: createCartDto.requiredQuantity,
                            });
                        }
                    });
                    return {
                        message: 'Your order has been placed successfully....',
                        orderDetails: myCart,
                    };
                }
                throw new Error('Sorry, the required quantity is not available in stock.');
            }
            throw new Error('Sorry, the product you are trying to order does not exist.');
        }
        throw new Error('Please provide both the name of the product and the required quantity to place an order.');
    }
    listOfOrders(list) {
        const orders = [];
        if (list.name) {
            this.products.map((product) => {
                if (product.name.toLowerCase() === list.name.toLowerCase()) {
                    orders.push({
                        name: product.name,
                        price: product.price,
                        description: product.description,
                        imageUrl: product.imageUrl,
                        quantityOrdered: list.quantityOrdered,
                    });
                }
            });
            if (orders.length > 0) {
                return orders;
            }
            throw new Error('Sorry, no orders found for the specified product name.');
        }
        throw new Error('Please provide the name of the product to retrieve the list of orders.');
    }
};
exports.MyCartService = MyCartService;
exports.MyCartService = MyCartService = __decorate([
    (0, common_1.Injectable)()
], MyCartService);
//# sourceMappingURL=my-cart.service.js.map