import { MessageCircle } from 'lucide-react';


interface SendReceiptWhatsappProps {
  onSend: () => void;
}

export function SendReceiptWhatsapp({ onSend }: SendReceiptWhatsappProps) {
  const handleSend = () => {
    onSend();
  };

  return (
    <div className="mt-8 border-t border-dashed border-gray-300 pt-6 text-center animate-in fade-in duration-500">
      <p className="text-sm font-medium text-gray-700 mb-4 px-2">
        Após realizar o pagamento via PIX, envie o comprovante pelo WhatsApp para confirmar seu pedido.
      </p>
      
      <button 
        onClick={handleSend}
        className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-3.5 px-6 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#25D366]/20"
      >
        <MessageCircle className="w-5 h-5" />
        Já paguei • Enviar comprovante
      </button>
    </div>
  );
}
