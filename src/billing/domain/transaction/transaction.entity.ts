import { Column, Entity, PrimaryColumn, PrimaryGeneratedColumn } from 'typeorm';
import { TypeEnum } from '../order/enums/type.enum';

@Entity('billing-transaction')
export class Transaction {
  @PrimaryColumn()
  @PrimaryGeneratedColumn('uuid')
  transaction_id: string;

  @Column({ type: 'uuid', nullable: false })
  order_id: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  amount: number;

  @Column({ type: 'timestamp', nullable: true })
  order_timestamp: Date;

  @Column({ type: 'enum', enum: TypeEnum, default: TypeEnum.DEBIT })
  type: TypeEnum;
}
