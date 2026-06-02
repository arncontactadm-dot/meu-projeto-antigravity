import type { CartItem } from './order-storage';

export const DELIVERY_FEE = 7;

export const computeCartSubtotal = (items: CartItem[]): number =>
  +items.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2);

export const computeDeliveryTax = (deliveryType: 'delivery' | 'takeaway', itemCount: number): number =>
  deliveryType === 'delivery' && itemCount > 0 ? DELIVERY_FEE : 0;

export const computeOrderTotal = (subtotal: number, deliveryTax: number): number =>
  +(subtotal + deliveryTax).toFixed(2);
