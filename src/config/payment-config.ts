import {
  isValidPixKey,
  isValidWhatsAppPhone,
  normalizePhoneDigits,
  sanitizePixField,
  sanitizeSingleLine,
} from '../utils/security';

const env = import.meta.env;

const readEnv = (key: string): string => {
  const value = env[key as keyof ImportMetaEnv];
  return typeof value === 'string' ? value.trim() : '';
};

const pixKey = readEnv('VITE_PIX_KEY');
const pixCpf = readEnv('VITE_PIX_CPF');
const whatsappPhone = readEnv('VITE_WHATSAPP_PHONE');

const merchantName = sanitizePixField(readEnv('VITE_PIX_MERCHANT_NAME') || 'Bom Sabor Pizzaria', 25);
const merchantCity = sanitizePixField(readEnv('VITE_PIX_MERCHANT_CITY') || 'SAO PAULO', 15);

export const paymentConfig = {
  pix: {
    key: pixKey,
    keyType: 'cpf' as const,
    cpf: sanitizeSingleLine(pixCpf, 20),
    merchantName,
    merchantCity,
    isConfigured: isValidPixKey(pixKey) && Boolean(pixCpf),
  },
  whatsapp: {
    phone: whatsappPhone,
    phoneDigits: normalizePhoneDigits(whatsappPhone),
    isConfigured: isValidWhatsAppPhone(whatsappPhone),
  },
} as const;

if (import.meta.env.DEV) {
  if (!paymentConfig.pix.isConfigured) {
    console.warn(
      '[segurança] Configure VITE_PIX_KEY e VITE_PIX_CPF no arquivo .env para habilitar PIX.',
    );
  }
  if (!paymentConfig.whatsapp.isConfigured) {
    console.warn(
      '[segurança] Configure VITE_WHATSAPP_PHONE no arquivo .env para links de WhatsApp.',
    );
  }
}
