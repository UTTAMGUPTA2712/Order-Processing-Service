export interface MessageBody {
  order_id: string;
  products: {
    id: string;
    quantity: number;
  }[];
  customer_id: string;
  order_total: number;
}
