import { paymentConfig } from '../config/payment-config';
import { buildWhatsAppUrl } from './security';

const DEFAULT_GREETING = 'Olá! Quero fazer um pedido 🍕';

export const getWhatsAppContactUrl = (prefilledMessage = DEFAULT_GREETING): string | null => {
  if (!paymentConfig.whatsapp.isConfigured) return null;
  return buildWhatsAppUrl(paymentConfig.whatsapp.phoneDigits, prefilledMessage);
};

export const formatWhatsAppDisplay = (phoneDigits: string): string => {
  const digits = phoneDigits.replace(/\D/g, '');
  if (digits.length < 12) return digits;
  const local = digits.startsWith('55') ? digits.slice(2) : digits;
  if (local.length === 11) {
    return `(${local.slice(0, 2)}) ${local.slice(2, 7)}-${local.slice(7)}`;
  }
  if (local.length === 10) {
    return `(${local.slice(0, 2)}) ${local.slice(2, 6)}-${local.slice(6)}`;
  }
  return digits;
};
