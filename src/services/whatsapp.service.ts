import { paymentConfig } from '../config/payment-config';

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

export const WhatsAppService = {
  buildOrderMessage(order: OrderDetails): string {
    const { checkout, cartItems, subtotal, deliveryTax, total, orderId, paymentMethod, cardType, needChange, changeFor } = order;
    
    const getPaymentLabel = () => {
      if (paymentMethod === 'pix') return 'PIX';
      if (paymentMethod === 'money') return 'Dinheiro';
      return `Cartão de ${cardType === 'credit' ? 'Crédito' : 'Débito'}`;
    };

    let message = `Olá, realizei o pagamento do meu pedido.\n\n`;
    message += `Pedido: #${orderId}\n\n`;
    
    message += `Cliente:\n`;
    message += `${checkout.name}\n\n`;
    
    message += `Telefone:\n`;
    message += `${checkout.whatsapp}\n\n`;

    message += `Itens:\n`;
    cartItems.forEach(item => {
      const sizeStr = item.size ? ` (${item.size})` : '';
      const borderStr = item.border ? ` [Borda: ${item.border}]` : '';
      const obsStr = item.observation ? ` [Obs: ${item.observation}]` : '';
      message += `• ${item.quantity}x ${item.name}${sizeStr}${borderStr}${obsStr} - ${formatCurrency(item.price * item.quantity)}\n`;
    });
    message += `\n`;

    message += `Subtotal: ${formatCurrency(subtotal)}\n`;
    message += `Entrega: ${formatCurrency(deliveryTax)}\n`;
    message += `Total: ${formatCurrency(total)}\n\n`;

    if (checkout.deliveryType === 'delivery') {
      message += `Endereço:\n`;
      message += `${checkout.address}, ${checkout.number}\n`;
      if (checkout.neighborhood) message += `${checkout.neighborhood}\n`;
      if (checkout.cep) message += `${checkout.cep}\n`;
      if (checkout.reference) message += `Ref: ${checkout.reference}\n`;
      message += `\n`;
      
      if (checkout.complement) {
        message += `Complemento:\n`;
        message += `${checkout.complement}\n\n`;
      }
    } else {
      message += `Endereço:\n`;
      message += `Retirada no local\n\n`;
    }

    message += `Pagamento:\n`;
    message += `${getPaymentLabel()}\n`;
    if (paymentMethod === 'money' && needChange && changeFor) {
      message += `Troco para: ${changeFor}\n`;
    }
    message += `\n`;

    if (paymentMethod === 'pix') {
      message += `Estou enviando o comprovante em anexo para confirmação.`;
    } else {
      message += `_Obrigado pela preferência!_ 🙏`;
    }

    return `https://wa.me/${paymentConfig.whatsapp.phone}?text=${encodeURIComponent(message)}`;
  }
};
