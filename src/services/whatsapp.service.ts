import { paymentConfig } from '../config/payment-config';
import { buildWhatsAppUrl, sanitizeSingleLine } from '../utils/security';

export interface CartItem {
  id: string | number;
  name: string;
  price: number;
  quantity: number;
  size?: string;
  border?: string;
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

export interface OrderDetails {
  orderId: number | string;
  checkout: CheckoutData;
  cartItems: CartItem[];
  subtotal: number;
  deliveryTax: number;
  total: number;
  paymentMethod: 'pix' | 'money' | 'card';
  cardType?: 'credit' | 'debit';
  needChange?: boolean;
  changeFor?: string;
}

const formatCurrency = (val: number) => {
  return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

const line = (value: string, max = 200) => sanitizeSingleLine(value, max);

export const WhatsAppService = {
  buildOrderMessage(order: OrderDetails): string {
    if (!paymentConfig.whatsapp.isConfigured) {
      throw new Error('WhatsApp não configurado');
    }

    const {
      checkout,
      cartItems,
      subtotal,
      deliveryTax,
      total,
      orderId,
      paymentMethod,
      cardType,
      needChange,
      changeFor,
    } = order;

    const getPaymentLabel = () => {
      if (paymentMethod === 'pix') return 'PIX';
      if (paymentMethod === 'money') return 'Dinheiro';
      return `Cartão de ${cardType === 'credit' ? 'Crédito' : 'Débito'}`;
    };

    let message = `Olá, realizei o pagamento do meu pedido.\n\n`;
    message += `Pedido: #${line(String(orderId), 10)}\n\n`;

    message += `Cliente:\n`;
    message += `${line(checkout.name, 100)}\n\n`;

    message += `Telefone:\n`;
    message += `${line(checkout.whatsapp, 30)}\n\n`;

    message += `Itens:\n`;
    cartItems.forEach(item => {
      const sizeStr = item.size ? ` (${line(item.size, 60)})` : '';
      const borderStr = item.border ? ` [Borda: ${line(item.border, 60)}]` : '';
      const obsStr = item.observation ? ` [Obs: ${line(item.observation, 200)}]` : '';
      message += `• ${item.quantity}x ${line(item.name, 120)}${sizeStr}${borderStr}${obsStr} - ${formatCurrency(item.price * item.quantity)}\n`;
    });
    message += `\n`;

    message += `Subtotal: ${formatCurrency(subtotal)}\n`;
    message += `Entrega: ${formatCurrency(deliveryTax)}\n`;
    message += `Total: ${formatCurrency(total)}\n\n`;

    if (checkout.deliveryType === 'delivery') {
      message += `Endereço:\n`;
      message += `${line(checkout.address, 160)}, ${line(checkout.number, 30)}\n`;
      if (checkout.neighborhood) message += `${line(checkout.neighborhood, 120)}\n`;
      if (checkout.cep) message += `${line(checkout.cep, 12)}\n`;
      if (checkout.reference) message += `Ref: ${line(checkout.reference, 160)}\n`;
      message += `\n`;

      if (checkout.complement) {
        message += `Complemento:\n`;
        message += `${line(checkout.complement, 120)}\n\n`;
      }
    } else {
      message += `Endereço:\n`;
      message += `Retirada no local\n\n`;
    }

    message += `Pagamento:\n`;
    message += `${getPaymentLabel()}\n`;
    if (paymentMethod === 'money' && needChange && changeFor) {
      message += `Troco para: ${line(changeFor, 40)}\n`;
    }
    message += `\n`;

    if (paymentMethod === 'pix') {
      message += `Estou enviando o comprovante em anexo para confirmação.`;
    } else {
      message += `_Obrigado pela preferência!_ 🙏`;
    }

    const url = buildWhatsAppUrl(paymentConfig.whatsapp.phoneDigits, message);
    if (!url) {
      throw new Error('URL de WhatsApp inválida');
    }
    return url;
  },
};
