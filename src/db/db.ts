import { Product } from "src/entities/product.entities";


export const products: Product[] = [
    {
        id: 1,
        name: "Laptop",
        price: 1000,
        description: "A high-performance laptop for work and play.",
        imageUrl: "https://example.com/laptop.jpg",
        Available_Quantity: 60
    },
    {
        id: 2,
        name: "Smartphone",
        price: 500,
        description: "A sleek smartphone with the latest features.",
        imageUrl: "https://example.com/smartphone.jpg",
        Available_Quantity: 45
    },
    {
        id: 3,
        name: "Headphones",
        price: 200,
        description: "Noise-cancelling headphones for immersive sound.",
        imageUrl: "https://example.com/headphones.jpg",
        Available_Quantity: 56
    }
];