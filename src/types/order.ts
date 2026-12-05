export type OrderStatus = 'todo' | 'done' | 'send';

export interface OrderProductItem {
  id: string;
  productName: string;
  price: string;
  quantity: string;
  pay: string;
}

export interface OrderItem {
  id: string;
  code: string;
  clientName: string;
  products: OrderProductItem[];
  status: OrderStatus;
  createdAt: string;
}