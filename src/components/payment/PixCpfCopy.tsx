import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { paymentConfig } from '../../config/payment-config';

export function PixCpfCopy() {
  const [copied, setCopied] = useState(false);

  if (!paymentConfig.pix.cpf) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(paymentConfig.pix.cpf);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mt-4">
      <p className="text-xs font-bold mb-1.5 text-gray-700">CPF PIX:</p>
      <div className="flex gap-2">
        <input 
          type="text" 
          value={paymentConfig.pix.cpf} 
          readOnly 
          className="flex-1 bg-white border border-gray-300 rounded-lg px-3 py-2.5 text-xs font-mono text-gray-600 focus:outline-none focus:ring-1 focus:ring-gray-400 transition-all cursor-text selection:bg-gray-200"
          onClick={(e) => e.currentTarget.select()}
        />
        <button 
          onClick={handleCopy}
          className={`shrink-0 px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all min-w-[50px] sm:min-w-[120px] ${
            copied ? 'bg-[#25D366] text-white shadow-md shadow-[#25D366]/20' : 'bg-[#1a1a1a] text-white hover:bg-gray-800'
          }`}
          title="Copiar CPF"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              <span className="hidden sm:inline text-sm font-medium">Copiado!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span className="hidden sm:inline text-sm font-medium">Copiar CPF</span>
            </>
          )}
          <span className="sr-only">Copiar CPF</span>
        </button>
      </div>
    </div>
  );
}
