import { useMemo } from 'react';
import { PixQrCode } from './PixQrCode';
import { PixCopyPaste } from './PixCopyPaste';
import { PixCpfCopy } from './PixCpfCopy';
import { SendReceiptWhatsapp } from './SendReceiptWhatsapp';
import { paymentConfig } from '../../config/payment-config';
import { generatePixPayload, generateTxId } from '../../utils/pix';
import type { OrderDetails } from '../../services/whatsapp.service';

interface PixPaymentReceiptProps {
  order: OrderDetails;
  onSend: () => void;
}

export function PixPaymentReceipt({ order, onSend }: PixPaymentReceiptProps) {
  const payload = useMemo(() => {
    if (!paymentConfig.pix.isConfigured) return '';

    try {
      const txId = generateTxId(order.orderId);

      return generatePixPayload(
        paymentConfig.pix.key,
        paymentConfig.pix.merchantName,
        paymentConfig.pix.merchantCity,
        txId,
        order.total,
      );
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error('Erro ao gerar PIX payload', err);
      }
      return '';
    }
  }, [order.orderId, order.total]);

  return (
    <div className="mt-6 pt-6 border-t-2 border-dashed border-gray-300">
      <div className="text-center mb-5">
        <h3 className="font-bold text-sm tracking-wide text-gray-800 uppercase">Pagamento: PIX</h3>
      </div>

      {!paymentConfig.pix.isConfigured && (
        <p className="text-center text-xs text-red-600 mb-4">
          PIX indisponível no momento. Entre em contato pelo WhatsApp para concluir o pedido.
        </p>
      )}

      {payload && (
        <div className="animate-in fade-in duration-500">
          <PixQrCode payload={payload} />
          
          <div className="text-center mt-3 mb-6">
            <p className="text-xs text-gray-500 max-w-[250px] mx-auto leading-relaxed">
              Escaneie o QR Code ou copie o código PIX para realizar o pagamento
            </p>
          </div>

          <PixCopyPaste payload={payload} />
          <PixCpfCopy />
          
          <SendReceiptWhatsapp onSend={onSend} />
        </div>
      )}
    </div>
  );
}
