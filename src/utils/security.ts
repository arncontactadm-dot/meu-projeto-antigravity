const ALLOWED_EXTERNAL_PREFIXES = [
  'https://wa.me/',
  'https://api.whatsapp.com/',
  'https://web.whatsapp.com/',
] as const;

const CONTROL_CHARS = /[\u0000-\u001F\u007F-\u009F]/g;

/** Remove caracteres de controle e limita quebras de linha (evita injeção em mensagens WhatsApp). */
export const sanitizeUserText = (value: string, maxLength = 500): string =>
  value
    .replace(CONTROL_CHARS, '')
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, maxLength);

/** Uma linha sem quebras — adequado para campos em mensagens estruturadas. */
export const sanitizeSingleLine = (value: string, maxLength = 200): string =>
  sanitizeUserText(value, maxLength).replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();

export const normalizePhoneDigits = (phone: string): string => phone.replace(/\D/g, '');

export const isValidWhatsAppPhone = (phone: string): boolean => {
  const digits = normalizePhoneDigits(phone);
  return digits.length >= 10 && digits.length <= 15;
};

export const isValidPixKey = (key: string): boolean => {
  const trimmed = key.trim();
  if (!trimmed || trimmed.length > 77) return false;
  return /^[a-zA-Z0-9@.+_-]+$/.test(trimmed);
};

export const sanitizePixField = (value: string, maxLength: number): string =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9 ]/g, '')
    .trim()
    .slice(0, maxLength);

export const isSafeImageUrl = (url: string): boolean => {
  const trimmed = url.trim();
  if (!trimmed || trimmed.length > 300) return false;

  const lower = trimmed.toLowerCase();
  if (lower.startsWith('javascript:') || lower.startsWith('data:') || lower.startsWith('vbscript:')) {
    return false;
  }

  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return !trimmed.includes('..') && !/[\s<>"']/.test(trimmed);
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return false;
    return Boolean(parsed.hostname);
  } catch {
    return false;
  }
};

export const isAllowedExternalUrl = (url: string): boolean => {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:') return false;
    return ALLOWED_EXTERNAL_PREFIXES.some(prefix => url.startsWith(prefix));
  } catch {
    return false;
  }
};

export const buildWhatsAppUrl = (phoneDigits: string, message?: string): string | null => {
  const digits = normalizePhoneDigits(phoneDigits);
  if (!isValidWhatsAppPhone(digits)) return null;

  const base = `https://wa.me/${digits}`;
  if (!message?.trim()) {
    return isAllowedExternalUrl(base) ? base : null;
  }

  const url = `${base}?text=${encodeURIComponent(sanitizeSingleLine(message, 1500))}`;
  return isAllowedExternalUrl(url) ? url : null;
};

export const clampPixAmount = (amount: number): number => {
  if (!Number.isFinite(amount) || amount <= 0) return 0;
  return Math.min(amount, 10_000);
};
