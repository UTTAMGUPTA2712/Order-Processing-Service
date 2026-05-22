import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('shipping_order')
export class Order {
  markAsBilled() {
    this.is_billed = true;
  }

  markAsPlaced() {
    this.is_placed = true;
  }

  setProducts(products: any) {
    this.products_id = products;
  }

  isValidated() {
    return this.is_billed && this.is_placed;
  }

  @PrimaryColumn('uuid')
  order_id: string;

  @Column({ type: 'json', nullable: true })
  products_id: [
    {
      id: string;
      quantity: number;
    },
  ];

  @Column({ type: 'varchar', nullable: false })
  shipping_address: string;

  @Column({ type: 'boolean', default: false })
  is_placed: boolean;

  @Column({ type: 'boolean', default: false })
  is_billed: boolean;
}
