import {
  getCatalogProductName,
  MAX_CART_QUANTITY,
  normalizeCartUnitPrice,
  parseCartItemKey,
} from './cart-pricing';
import { isAllowedExternalUrl, isSafeImageUrl, sanitizeSingleLine, sanitizeUserText } from './security';

export interface CartItem {
  id: string | number;
  name: string;
  size?: string;
  border?: string;
  quantity: number;
  price: number;
  img?: string;
  observation?: string;
}

export interface CheckoutData {
  name: string;
  whatsapp: string;
  deliveryType: 'delivery' | 'takeaway';
  cep: string;
  address: string;
  number: string;
  complement: string;
  neighborhood: string;
  reference: string;
}

export interface PaymentData {
  method: 'pix' | 'money' | 'card';
  cardType: 'credit' | 'debit';
  needChange: boolean;
  changeFor: string;
}

export const DEFAULT_CHECKOUT: CheckoutData = {
  name: '',
  whatsapp: '',
  deliveryType: 'delivery',
  cep: '',
  address: '',
  number: '',
  complement: '',
  neighborhood: '',
  reference: '',
};

export const DEFAULT_PAYMENT: PaymentData = {
  method: 'pix',
  cardType: 'credit',
  needChange: false,
  changeFor: '',
};

const CART_KEY = 'cartItems';
const CHECKOUT_KEY = 'checkoutData';
const PAYMENT_KEY = 'paymentData';
const ORDER_ID_KEY = 'currentOrderId';

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const safeString = (value: unknown, maxLength = 500) =>
  typeof value === 'string' ? sanitizeUserText(value, maxLength) : '';

const safeLine = (value: unknown, maxLength = 200) =>
  typeof value === 'string' ? sanitizeSingleLine(value, maxLength) : '';

const readJson = (key: string): unknown => {
  const raw = localStorage.getItem(key);
  if (!raw) return undefined;

  try {
    return JSON.parse(raw);
  } catch {
    localStorage.removeItem(key);
    return undefined;
  }
};

const writeJson = (key: string, value: unknown) => {
  localStorage.setItem(key, JSON.stringify(value));
};

const isValidNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= 0;

const sanitizeCartItem = (value: unknown): CartItem | null => {
  if (!isRecord(value)) return null;
  if (!isValidNumber(value.price) || !isValidNumber(value.quantity) || value.quantity < 1) return null;

  const id = typeof value.id === 'string' || typeof value.id === 'number' ? value.id : crypto.randomUUID();
  const quantity = Math.min(Math.floor(value.quantity), MAX_CART_QUANTITY);
  const price = normalizeCartUnitPrice(id, value.price);
  if (price <= 0) return null;

  const parsedKey = parseCartItemKey(id);
  const catalogName = parsedKey ? getCatalogProductName(parsedKey.productId) : null;
  const name = catalogName ?? safeLine(value.name, 120);
  if (!name) return null;

  const rawImg = safeString(value.img, 300);
  const img = rawImg && isSafeImageUrl(rawImg) ? rawImg : undefined;

  return {
    id,
    name,
    size: safeLine(value.size, 60),
    border: safeLine(value.border, 60),
    quantity,
    price,
    img,
    observation: safeLine(value.observation, 300) || undefined,
  };
};

export const getCartItems = (): CartItem[] => {
  const parsed = readJson(CART_KEY);
  if (!Array.isArray(parsed)) return [];
  return parsed.map(sanitizeCartItem).filter((item): item is CartItem => item !== null);
};

export const saveCartItems = (items: CartItem[]) => {
  writeJson(CART_KEY, items.map(sanitizeCartItem).filter(Boolean));
};

export const getCheckoutData = (): CheckoutData => {
  const parsed = readJson(CHECKOUT_KEY);
  if (!isRecord(parsed)) return DEFAULT_CHECKOUT;

  return {
    name: safeLine(parsed.name, 100),
    whatsapp: safeString(parsed.whatsapp, 30),
    deliveryType: parsed.deliveryType === 'takeaway' ? 'takeaway' : 'delivery',
    cep: safeString(parsed.cep, 12),
    address: safeLine(parsed.address, 160),
    number: safeLine(parsed.number, 30),
    complement: safeLine(parsed.complement, 120),
    neighborhood: safeLine(parsed.neighborhood, 120),
    reference: safeLine(parsed.reference, 160),
  };
};

export const saveCheckoutData = (data: CheckoutData) => {
  writeJson(CHECKOUT_KEY, getSanitizedCheckout(data));
};

export const getPaymentData = (): PaymentData => {
  const parsed = readJson(PAYMENT_KEY);
  if (!isRawPaymentData(parsed)) return DEFAULT_PAYMENT;

  return {
    method: parsed.method,
    cardType: parsed.cardType === 'debit' ? 'debit' : 'credit',
    needChange: parsed.needChange === true,
    changeFor: safeString(parsed.changeFor, 40),
  };
};

export const savePaymentData = (data: PaymentData) => {
  const method = data.method === 'money' || data.method === 'card' ? data.method : 'pix';
  writeJson(PAYMENT_KEY, {
    method,
    cardType: data.cardType === 'debit' ? 'debit' : 'credit',
    needChange: data.needChange === true,
    changeFor: safeString(data.changeFor, 40),
  });
};

export const hasCartItems = () => getCartItems().length > 0;

export const hasSavedCheckoutData = () => {
  const parsed = readJson(CHECKOUT_KEY);
  return isRecord(parsed) && hasCheckoutData(getCheckoutData());
};

export const hasSavedPaymentData = () => {
  const parsed = readJson(PAYMENT_KEY);
  if (!isRawPaymentData(parsed)) return false;
  return hasPaymentData({
    method: parsed.method,
    cardType: parsed.cardType === 'debit' ? 'debit' : 'credit',
    needChange: parsed.needChange === true,
    changeFor: safeString(parsed.changeFor, 40),
  });
};

export const hasCheckoutData = (data = getCheckoutData()) => {
  const hasContact = data.name.trim().length > 1 && data.whatsapp.replace(/\D/g, '').length >= 10;
  if (!hasContact) return false;
  if (data.deliveryType === 'takeaway') return true;

  return Boolean(
    data.cep.replace(/\D/g, '').length === 8 &&
      data.address.trim() &&
      data.number.trim() &&
      data.neighborhood.trim(),
  );
};

export const hasPaymentData = (data = getPaymentData()) => {
  if (data.method === 'money' && data.needChange) return Boolean(data.changeFor.trim());
  return true;
};

export const getCurrentOrderId = () => {
  const saved = sessionStorage.getItem(ORDER_ID_KEY);
  const parsed = saved ? Number.parseInt(saved, 10) : NaN;
  if (Number.isInteger(parsed) && parsed >= 10000 && parsed <= 99999) return parsed;

  const newId = Math.floor(10000 + crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32 * 90000);
  sessionStorage.setItem(ORDER_ID_KEY, newId.toString());
  return newId;
};

export const clearOrderStorage = () => {
  localStorage.removeItem(CART_KEY);
  localStorage.removeItem(CHECKOUT_KEY);
  localStorage.removeItem(PAYMENT_KEY);
  sessionStorage.removeItem(ORDER_ID_KEY);
};

export const openExternalSafely = (url: string) => {
  if (!isAllowedExternalUrl(url)) return;
  const opened = window.open(url, '_blank', 'noopener,noreferrer');
  if (opened) opened.opener = null;
};

const getSanitizedCheckout = (data: CheckoutData): CheckoutData => ({
  name: safeLine(data.name, 100),
  whatsapp: safeString(data.whatsapp, 30),
  deliveryType: data.deliveryType === 'takeaway' ? 'takeaway' : 'delivery',
  cep: safeString(data.cep, 12),
  address: safeLine(data.address, 160),
  number: safeLine(data.number, 30),
  complement: safeLine(data.complement, 120),
  neighborhood: safeLine(data.neighborhood, 120),
  reference: safeLine(data.reference, 160),
});

const isRawPaymentData = (value: unknown): value is Record<string, unknown> & { method: PaymentData['method'] } => {
  if (!isRecord(value)) return false;
  if (value.method !== 'pix' && value.method !== 'money' && value.method !== 'card') return false;
  if (value.method === 'card' && value.cardType !== 'credit' && value.cardType !== 'debit') return false;
  return true;
};
