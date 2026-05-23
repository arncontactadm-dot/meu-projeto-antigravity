import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface PixCopyCodeProps {
  payload: string;
}

export function PixCopyPaste({ payload }: PixCopyCodeProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(payload);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mt-5">
      <p className="text-xs font-bold mb-1.5 text-gray-700">Código PIX Copia e Cola:</p>
      <div className="flex gap-2">
        <input 
          type="text" 
          value={payload} 
          readOnly 
          className="flex-1 bg-white border border-gray-300 rounded-lg px-3 py-2.5 text-xs font-mono text-gray-600 focus:outline-none focus:ring-1 focus:ring-gray-400 transition-all cursor-text selection:bg-gray-200 truncate"
          onClick={(e) => e.currentTarget.select()}
        />
        <button 
          onClick={handleCopy}
          className={`shrink-0 px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all min-w-[50px] sm:min-w-[120px] ${
            copied ? 'bg-[#25D366] text-white shadow-md shadow-[#25D366]/20' : 'bg-[#1a1a1a] text-white hover:bg-gray-800'
          }`}
          title="Copiar código PIX"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              <span className="hidden sm:inline text-sm font-medium">Copiado!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span className="hidden sm:inline text-sm font-medium">Copiar</span>
            </>
          )}
          <span className="sr-only">Copiar PIX</span>
        </button>
      </div>
    </div>
  );
}
