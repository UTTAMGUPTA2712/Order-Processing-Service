export interface AddSalesOrderInterface {
  order_id: string;
  products_id: [
    {
      id: string;
      quantity: number;
    },
  ];
  customer_id: string;
  total_amount?: number;
}

