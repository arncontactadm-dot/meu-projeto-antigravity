import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageCircle, Edit3 } from 'lucide-react';
import { PixPaymentReceipt } from '../components/payment/PixPaymentReceipt';
import { WhatsAppService } from '../services/whatsapp.service';
import type { OrderDetails } from '../services/whatsapp.service';

interface CartItem {
  id: string | number;
  name: string;
  price: number;
  quantity: number;
  size?: string;
  border?: string;
  observation?: string;
}

interface CheckoutData {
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

interface PaymentData {
  method: 'pix' | 'money' | 'card';
  cardType: 'credit' | 'debit';
  needChange: boolean;
  changeFor: string;
}

const DEFAULT_CART: CartItem[] = [
  { id: '1', name: 'Calabresa Especial', price: 54.90, quantity: 1, size: 'Média', border: 'Cheddar' },
  { id: '2', name: '4 Queijos', price: 59.90, quantity: 1, size: 'Grande', border: 'Sem borda' },
  { id: '3', name: 'Coca-Cola 2L', price: 14.90, quantity: 1 }
];

const DEFAULT_CHECKOUT: CheckoutData = {
  name: 'Alan Cardoso',
  whatsapp: '(98) 99123-4567',
  deliveryType: 'delivery',
  cep: '65000-000',
  address: 'Rua das Palmeiras',
  number: '123',
  complement: 'Apto 101',
  neighborhood: 'Centro',
  reference: 'Próximo ao Supermercado Mateus'
};

const DEFAULT_PAYMENT: PaymentData = {
  method: 'money',
  cardType: 'credit',
  needChange: true,
  changeFor: 'R$ 150,00'
};

export default function Review() {
  const navigate = useNavigate();

  const [cartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cartItems');
    return saved ? JSON.parse(saved) : DEFAULT_CART;
  });

  const [checkout] = useState<CheckoutData>(() => {
    const saved = localStorage.getItem('checkoutData');
    return saved ? JSON.parse(saved) : DEFAULT_CHECKOUT;
  });

  const [payment] = useState<PaymentData>(() => {
    const saved = localStorage.getItem('paymentData');
    return saved ? JSON.parse(saved) : DEFAULT_PAYMENT;
  });

  const [orderNumber] = useState<number>(() => {
    const saved = sessionStorage.getItem('currentOrderId');
    if (saved) return parseInt(saved, 10);
    const newId = Math.floor(10000 + Math.random() * 90000);
    sessionStorage.setItem('currentOrderId', newId.toString());
    return newId;
  });

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryTax = checkout.deliveryType === 'delivery' ? 7.00 : 0.00;
  const total = subtotal + deliveryTax;

  const orderDetails: OrderDetails = {
    orderId: orderNumber,
    checkout,
    cartItems,
    subtotal,
    deliveryTax,
    total,
    paymentMethod: payment.method,
    cardType: payment.cardType,
    needChange: payment.needChange,
    changeFor: payment.changeFor
  };

  const clearCartAndSend = () => {
    localStorage.removeItem('cartItems');
    localStorage.removeItem('checkoutData');
    localStorage.removeItem('paymentData');
    sessionStorage.removeItem('currentOrderId');
    window.dispatchEvent(new Event('cartUpdated'));
    window.open(WhatsAppService.buildOrderMessage(orderDetails), '_blank', 'noreferrer');
    navigate('/');
  };

  return (
    <div className="max-w-xl mx-auto pb-12">
      
      {/* Recibo Estilo Papel Térmico */}
      <div className="relative bg-[#f5f5f5] text-[#1a1a1a] rounded-t-sm shadow-2xl overflow-hidden font-mono text-sm px-6 sm:px-10 pt-10 pb-16 mx-4">
        {/* Borda serrilhada superior */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCI+PHBvbHlnb24gcG9pbnRzPSIwLDAgNSwxMCAxMCwwIiBmaWxsPSIjMEEwQTBBIiAvPjwvc3ZnPg==')] bg-repeat-x"></div>

        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-1">
            <img src="/images/logo-receipt.jpg" alt="Logo Bom Sabor" className="w-12 h-12 object-contain mix-blend-multiply" />
            <h2 className="text-xl font-bold font-serif italic tracking-wide">Bom Sabor Pizzaria</h2>
          </div>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest">Carapicuíba • SP</p>
        </div>

        <div className="flex justify-between text-xs mb-6 border-b-2 border-dashed border-gray-300 pb-2">
          <span>Pedido: #{orderNumber}</span>
          <span>Data: {new Date().toLocaleDateString('pt-BR')}</span>
        </div>

        <div className="mb-6 border-b-2 border-dashed border-gray-300 pb-6">
          <div className="flex justify-between font-bold mb-4">
            <span>ITEM</span>
            <div className="flex gap-4">
              <span>QTD</span>
              <span>VALOR</span>
            </div>
          </div>
          
          {cartItems.map((item) => (
            <div key={item.id} className="flex justify-between mb-3">
              <div className="flex-1 mr-4">
                <span>{item.name}</span>
                {item.size && <span className="text-xs text-gray-500"> ({item.size})</span>}
                {item.border && (
                  <>
                    <br />
                    <span className="text-xs text-gray-500">Borda: {item.border}</span>
                  </>
                )}
                {item.observation && (
                  <>
                    <br />
                    <span className="text-xs text-red-600 font-bold">Obs: "{item.observation}"</span>
                  </>
                )}
              </div>
              <div className="flex gap-4">
                <span className="w-6 text-center">{item.quantity}</span>
                <span className="w-20 text-right">{(item.price * item.quantity).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-2 mb-6 border-b-2 border-dashed border-gray-300 pb-6">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{subtotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
          </div>
          <div className="flex justify-between">
            <span>Taxa de entrega</span>
            <span>{deliveryTax.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
          </div>
          <div className="flex justify-between font-bold text-lg pt-2">
            <span>TOTAL</span>
            <span>{total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
          </div>
        </div>

        <div className="space-y-2 text-xs mb-8">
          <div className="grid grid-cols-[80px_1fr]">
            <span className="font-bold">Cliente:</span>
            <span>{checkout.name}</span>
          </div>
          <div className="grid grid-cols-[80px_1fr]">
            <span className="font-bold">WhatsApp:</span>
            <span>{checkout.whatsapp}</span>
          </div>
          <div className="grid grid-cols-[80px_1fr]">
            <span className="font-bold">Entrega:</span>
            <span>{checkout.deliveryType === 'delivery' ? 'Delivery' : 'Retirada no local'}</span>
          </div>
          {checkout.deliveryType === 'delivery' && (
            <div className="grid grid-cols-[80px_1fr]">
              <span className="font-bold">Endereço:</span>
              <span>
                {checkout.cep && <>📮 CEP: {checkout.cep}<br /></>}
                {checkout.address}, {checkout.number}
                {checkout.complement && `, ${checkout.complement}`}
                <br />
                {checkout.neighborhood}
                {checkout.reference && <><br /><span className="text-gray-500">Ref: {checkout.reference}</span></>}
              </span>
            </div>
          )}
          {payment.method === 'pix' ? (
            <PixPaymentReceipt order={orderDetails} onSend={clearCartAndSend} />
          ) : (
            <div className="grid grid-cols-[80px_1fr] mt-2 pt-2 border-t border-dashed border-gray-300">
              <span className="font-bold">Pagamento:</span>
              <span>{payment.method === 'money' ? 'Dinheiro' : `Cartão de ${payment.cardType === 'credit' ? 'Crédito' : 'Débito'}`}</span>
            </div>
          )}
          {payment.method === 'money' && payment.needChange && (
            <div className="grid grid-cols-[80px_1fr] mt-1">
              <span className="font-bold">Troco para:</span>
              <span>{payment.changeFor || 'Não informado'}</span>
            </div>
          )}
        </div>

        <div className="text-center font-bold text-sm">
          <p>Obrigado pela preferência!</p>
          <p>Bom apetite! 🙏</p>
        </div>

        {/* Borda serrilhada inferior */}
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCI+PHBvbHlnb24gcG9pbnRzPSIwLDEwIDUsMCAxMCwxMCIgZmlsbD0iIzBBMEEwQSIgLz48L3N2Zz4=')] bg-repeat-x"></div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mt-8 px-4">
        <button 
          onClick={() => navigate('/carrinho')}
          className="flex-1 bg-dark-card border border-dark-border hover:bg-dark-border text-white py-4 px-6 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
        >
          <Edit3 className="w-5 h-5" />
          Editar pedido
        </button>
        {payment.method !== 'pix' && (
          <button 
            onClick={clearCartAndSend}
            className="flex-1 bg-[#25D366] hover:bg-[#20bd5a] text-white py-4 px-6 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#25D366]/20"
          >
            <MessageCircle className="w-5 h-5" />
            Enviar via WhatsApp
          </button>
        )}
      </div>
      
      {payment.method !== 'pix' && (
        <p className="text-center text-sm text-light-muted mt-6 flex items-center justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse"></span>
          Seu pedido será enviado pelo WhatsApp para a nossa equipe.
        </p>
      )}

    </div>
  );
}
