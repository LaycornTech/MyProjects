import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { MyCartService } from './my-cart.service';
import { CreateCartDto } from '../dto/createcart.dto';
import { IsAuthGuard } from '../shared/isAuthGuard';
import { OrderDto } from '../dto/order.dto';

@Controller('my-cart')
export class MyCartController {
  constructor(private readonly MyCartService: MyCartService) {}

  @Get()
  checkAllProducts() {
    return this.MyCartService.getProducts();
  }

  @Get('stock')
  getTotalAmountOfProducts() {
    return this.MyCartService.getProductsTotalAmount();
  }

  @Post('cart')
  addToCart(@Body() createCartDto: CreateCartDto) {
    return this.MyCartService.addToCart(createCartDto);
  }

  @Get('cart')
  getCartItems() {
    return this.MyCartService.getCart();
  }

  @Post('wish')
  saveForLater(@Body() wish: OrderDto) {
    return this.MyCartService.moveToWishlist(wish);
  }

  @Get('wishlist')
  getWishlists() {
    return this.MyCartService.wishlists();
  }

  @Post('order')
  orderProducts(@Body() createCartDto: CreateCartDto) {
    return this.MyCartService.orderProducts(createCartDto);
  }

  @Get('list')
  @UseGuards(IsAuthGuard)
  listOfOrders(@Body() list: OrderDto) {
    return this.MyCartService.listOfOrders(list);
  }
}
