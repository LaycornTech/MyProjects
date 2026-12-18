import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Product{
    @PrimaryGeneratedColumn({type:"bigint"})
    id: number

    @Column({type: "varchar"})
    name: string;

    // @Column({type: "bigint"})
    // categoryId: number

    @Column({type: "bigint"})
    Available_Quantity: number;

    @Column({type: "varchar"})
    description: string;

    @Column({type: "varchar"})
    imageUrl: string;
    

    @Column({type: "bigint"})
    price: number;

    // @OneToMany(()=> CartDetails, (cartdetails)=> cartdetails.productId)
    // cartdetailsId: CartDetails[]

}