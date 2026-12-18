import { Test, TestingModule } from '@nestjs/testing';
import { MyCartService } from './my-cart.service';

describe('MyCartService', () => {
  let service: MyCartService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MyCartService],
    }).compile();

    service = module.get<MyCartService>(MyCartService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should add an item to the cart', () => {
    const result = service.addToCart({ name: 'Laptop', requiredQuantity: 2 });
    expect(result).toEqual({
      message: 'Item added to cart successfully.',
      cart: [
        expect.objectContaining({
          name: 'Laptop',
          quantityOrdered: 2,
        }),
      ],
    });
  });

  it('should move item from cart to wishlist', () => {
    service.addToCart({ name: 'Laptop', requiredQuantity: 2 });
    const result = service.moveToWishlist({ name: 'Laptop', quantityOrdered: 1 });

    expect(result).toEqual({
      message: 'Item moved to wishlist successfully.',
      wishlist: [
        expect.objectContaining({
          name: 'Laptop',
          quantityOrdered: 1,
        }),
      ],
      cart: [
        expect.objectContaining({
          name: 'Laptop',
          quantityOrdered: 1,
        }),
      ],
    });
  });

  it('should return empty wishlist message when no items are saved', () => {
    expect(service.wishlists()).toEqual({ message: 'Your wishlist is empty.', wishlist: [] });
  });
});
