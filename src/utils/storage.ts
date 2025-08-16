import AsyncStorage from '@react-native-async-storage/async-storage';
import { Product, CartItem, Order } from '../types';

const STORAGE_KEYS = {
  PRODUCTS: 'products',
  CART: 'cart',
  ORDERS: 'orders',
  USER: 'user'
};

export const storage = {
  // Products
  async getProducts(): Promise<Product[]> {
    try {
      const products = await AsyncStorage.getItem(STORAGE_KEYS.PRODUCTS);
      return products ? JSON.parse(products) : [];
    } catch (error) {
      console.error('Error getting products:', error);
      return [];
    }
  },

  async saveProducts(products: Product[]): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch (error) {
      console.error('Error saving products:', error);
    }
  },

  // Cart
  async getCart(): Promise<CartItem[]> {
    try {
      const cart = await AsyncStorage.getItem(STORAGE_KEYS.CART);
      return cart ? JSON.parse(cart) : [];
    } catch (error) {
      console.error('Error getting cart:', error);
      return [];
    }
  },

  async saveCart(cart: CartItem[]): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch (error) {
      console.error('Error saving cart:', error);
    }
  },

  // Orders
  async getOrders(): Promise<Order[]> {
    try {
      const orders = await AsyncStorage.getItem(STORAGE_KEYS.ORDERS);
      return orders ? JSON.parse(orders) : [];
    } catch (error) {
      console.error('Error getting orders:', error);
      return [];
    }
  },

  async saveOrders(orders: Order[]): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch (error) {
      console.error('Error saving orders:', error);
    }
  },

  // User
  async getUser(): Promise<any> {
    try {
      const user = await AsyncStorage.getItem(STORAGE_KEYS.USER);
      return user ? JSON.parse(user) : null;
    } catch (error) {
      console.error('Error getting user:', error);
      return null;
    }
  },

  async saveUser(user: any): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } catch (error) {
      console.error('Error saving user:', error);
    }
  },

  // Clear all data
  async clearAll(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.PRODUCTS,
        STORAGE_KEYS.CART,
        STORAGE_KEYS.ORDERS,
        STORAGE_KEYS.USER
      ]);
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  }
};
