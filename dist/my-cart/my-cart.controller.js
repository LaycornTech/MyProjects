"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MyCartController = void 0;
const common_1 = require("@nestjs/common");
const my_cart_service_1 = require("./my-cart.service");
const createcart_dto_1 = require("../dto/createcart.dto");
const isAuthGuard_1 = require("../shared/isAuthGuard");
const order_dto_1 = require("../dto/order.dto");
let MyCartController = class MyCartController {
    constructor(MyCartService) {
        this.MyCartService = MyCartService;
    }
    checkAllProducts() {
        return this.MyCartService.getProducts();
    }
    getTotalAmountOfProducts() {
        return this.MyCartService.getProductsTotalAmount();
    }
    addToCart(createCartDto) {
        return this.MyCartService.addToCart(createCartDto);
    }
    getCartItems() {
        return this.MyCartService.getCart();
    }
    saveForLater(wish) {
        return this.MyCartService.moveToWishlist(wish);
    }
    getWishlists() {
        return this.MyCartService.wishlists();
    }
    orderProducts(createCartDto) {
        return this.MyCartService.orderProducts(createCartDto);
    }
    listOfOrders(list) {
        return this.MyCartService.listOfOrders(list);
    }
};
exports.MyCartController = MyCartController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MyCartController.prototype, "checkAllProducts", null);
__decorate([
    (0, common_1.Get)('stock'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MyCartController.prototype, "getTotalAmountOfProducts", null);
__decorate([
    (0, common_1.Post)('cart'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [createcart_dto_1.CreateCartDto]),
    __metadata("design:returntype", void 0)
], MyCartController.prototype, "addToCart", null);
__decorate([
    (0, common_1.Get)('cart'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MyCartController.prototype, "getCartItems", null);
__decorate([
    (0, common_1.Post)('wish'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [order_dto_1.OrderDto]),
    __metadata("design:returntype", void 0)
], MyCartController.prototype, "saveForLater", null);
__decorate([
    (0, common_1.Get)('wishlist'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MyCartController.prototype, "getWishlists", null);
__decorate([
    (0, common_1.Post)('order'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [createcart_dto_1.CreateCartDto]),
    __metadata("design:returntype", void 0)
], MyCartController.prototype, "orderProducts", null);
__decorate([
    (0, common_1.Get)('list'),
    (0, common_1.UseGuards)(isAuthGuard_1.IsAuthGuard),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [order_dto_1.OrderDto]),
    __metadata("design:returntype", void 0)
], MyCartController.prototype, "listOfOrders", null);
exports.MyCartController = MyCartController = __decorate([
    (0, common_1.Controller)('my-cart'),
    __metadata("design:paramtypes", [my_cart_service_1.MyCartService])
], MyCartController);
//# sourceMappingURL=my-cart.controller.js.map