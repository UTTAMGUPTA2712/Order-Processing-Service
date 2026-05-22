import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('shipping_product')
export class Product {
  deductStock(quantity: number) {
    this.quantity_on_hand = +this.quantity_on_hand - +quantity;
  }

  @PrimaryColumn('uuid')
  product_id: string;

  @Column({ type: 'integer', nullable: true })
  quantity_on_hand: number;
}
