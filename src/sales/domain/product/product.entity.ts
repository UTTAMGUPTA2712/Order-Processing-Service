import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('sales_product')
export class Product {
  @PrimaryColumn('uuid')
  product_id: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  price: number;
}
