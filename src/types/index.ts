export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image?: string;
  category: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  deliveryAddress: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
  orderDate: string;
  status: 'pending' | 'confirmed' | 'delivered';
}

export interface User {
  email: string;
  name?: string;
}
