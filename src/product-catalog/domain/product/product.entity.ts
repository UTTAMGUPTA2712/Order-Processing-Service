import { Column, Entity, PrimaryColumn } from 'typeorm';
@Entity('product_catalog_product')
export class Product {
  @PrimaryColumn('uuid')
  product_id: string;

  @Column({ type: 'varchar', nullable: false })
  name: string;

  @Column({ type: 'varchar', nullable: false })
  description: string;

  @Column({ type: 'text', nullable: true })
  product_url: string;
}
