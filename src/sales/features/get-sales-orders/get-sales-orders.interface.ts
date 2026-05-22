import { StatusEnum } from 'src/sales/domain/order/enums/status.enum';

export interface SalesOrdersInterface {
  order_id: string;
  products_id: string[];
  customer_id: string;
  order_total: number;
  status: StatusEnum;
}
