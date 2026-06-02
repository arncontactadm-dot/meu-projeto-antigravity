import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ArrowLeft } from 'lucide-react';
import {
  getPaymentData,
  hasCartItems,
  hasPaymentData,
  hasSavedCheckoutData,
  savePaymentData,
} from '../utils/order-storage';
import type { PaymentData } from '../utils/order-storage';
import { sanitizeSingleLine } from '../utils/security';

export default function Payment() {
  const navigate = useNavigate();
  const [data, setData] = useState<PaymentData>(getPaymentData);

  useEffect(() => {
    if (!hasCartItems()) {
      navigate('/carrinho', { replace: true });
      return;
    }

    if (!hasSavedCheckoutData()) navigate('/checkout', { replace: true });
  }, [navigate]);

  const handleMethodChange = (method: 'pix' | 'money' | 'card') => {
    setData(prev => ({ ...prev, method }));
  };

  const handleCardTypeChange = (cardType: 'credit' | 'debit') => {
    setData(prev => ({ ...prev, cardType }));
  };

  const handleNeedChangeToggle = (needChange: boolean) => {
    setData(prev => ({ ...prev, needChange }));
  };

  const handleChangeFor = (changeFor: string) => {
    setData(prev => ({ ...prev, changeFor: sanitizeSingleLine(changeFor, 40) }));
  };

  const handleContinue = () => {
    if (!hasPaymentData(data)) return;
    savePaymentData(data);
    navigate('/revisao');
  };

  return (
    <div className="max-w-xl mx-auto space-y-4">
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/checkout')}
          className="w-9 h-9 flex items-center justify-center rounded-xl bg-dark-card border border-dark-border text-light-muted hover:text-white transition-colors shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-lg sm:text-2xl font-bold text-white leading-tight">Forma de pagamento</h1>
          <p className="text-xs text-light-muted">Como você prefere pagar?</p>
        </div>
      </div>

      <div className="glass rounded-2xl p-4 sm:p-6">
        <div className="space-y-3 mb-6">

          {/* PIX */}
          <button
            onClick={() => handleMethodChange('pix')}
            className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${data.method === 'pix' ? 'bg-dark/80 border-[#32BCAD] ring-1 ring-[#32BCAD]' : 'bg-dark border-dark-border hover:border-light-muted'}`}
          >
            <div className="flex items-center gap-4">
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${data.method === 'pix' ? 'border-[#32BCAD]' : 'border-dark-border'}`}>
                {data.method === 'pix' && <div className="w-3 h-3 rounded-full bg-[#32BCAD]"></div>}
              </div>
              <div className="flex flex-col items-start text-left">
                <span className="font-bold text-white">PIX</span>
                <span className="text-xs text-[#32BCAD]">Aprovação imediata</span>
              </div>
            </div>
          </button>

          {/* Dinheiro */}
          <div className={`rounded-xl border transition-all ${data.method === 'money' ? 'bg-dark/80 border-primary ring-1 ring-primary' : 'bg-dark border-dark-border hover:border-light-muted'}`}>
            <button
              onClick={() => handleMethodChange('money')}
              className="w-full flex items-center justify-between p-4"
            >
              <div className="flex items-center gap-4">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${data.method === 'money' ? 'border-primary' : 'border-dark-border'}`}>
                  {data.method === 'money' && <div className="w-3 h-3 rounded-full bg-primary"></div>}
                </div>
                <div className="flex flex-col items-start text-left">
                  <span className="font-bold text-white">Dinheiro</span>
                  <span className="text-xs text-light-muted">Pague na entrega</span>
                </div>
              </div>
            </button>

            {data.method === 'money' && (
              <div className="px-4 sm:px-14 pb-4 pt-2 animate-in fade-in slide-in-from-top-2">
                <label className="flex items-center gap-3 mb-4 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={data.needChange}
                    onChange={(e) => handleNeedChangeToggle(e.target.checked)}
                    className="w-5 h-5 rounded border-dark-border text-primary focus:ring-primary bg-dark"
                  />
                  <span className="text-sm font-medium text-white">Precisa de troco?</span>
                </label>

                {data.needChange && (
                  <div className="space-y-2">
                    <label className="text-xs text-light-muted">Troco para quanto?</label>
                    <input
                      type="text"
                      value={data.changeFor}
                      onChange={(e) => handleChangeFor(e.target.value)}
                      placeholder="R$ 150,00"
                      className="w-full bg-dark border border-dark-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Cartão */}
          <div className={`rounded-xl border transition-all ${data.method === 'card' ? 'bg-dark/80 border-primary ring-1 ring-primary' : 'bg-dark border-dark-border hover:border-light-muted'}`}>
            <button
              onClick={() => handleMethodChange('card')}
              className="w-full flex items-center justify-between p-4"
            >
              <div className="flex items-center gap-4">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${data.method === 'card' ? 'border-primary' : 'border-dark-border'}`}>
                  {data.method === 'card' && <div className="w-3 h-3 rounded-full bg-primary"></div>}
                </div>
                <div className="flex flex-col items-start text-left">
                  <span className="font-bold text-white">Cartão</span>
                  <span className="text-xs text-light-muted">Débito ou Crédito na entrega</span>
                </div>
              </div>
            </button>

            {data.method === 'card' && (
              <div className="px-4 sm:px-14 pb-5 pt-2 animate-in fade-in slide-in-from-top-2">
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <button
                    onClick={() => handleCardTypeChange('credit')}
                    className={`py-2 rounded-lg border text-sm font-bold transition-colors ${data.cardType === 'credit' ? 'border-primary bg-primary/10 text-primary-light' : 'border-dark-border bg-dark-card text-light-muted hover:text-white'}`}
                  >
                    Crédito
                  </button>
                  <button
                    onClick={() => handleCardTypeChange('debit')}
                    className={`py-2 rounded-lg border text-sm font-bold transition-colors ${data.cardType === 'debit' ? 'border-primary bg-primary/10 text-primary-light' : 'border-dark-border bg-dark-card text-light-muted hover:text-white'}`}
                  >
                    Débito
                  </button>
                </div>

                <p className="text-[11px] text-light-muted mb-2 font-medium">Bandeiras aceitas na entrega:</p>
                <div className="flex flex-wrap items-center gap-1 bg-dark/40 p-2 rounded-xl border border-dark-border/40 justify-center w-full max-w-[260px] mx-auto">
                  <img src="/images/pagamento/visa.png" alt="Visa" className="w-8 sm:w-9 md:w-[52px] h-auto object-contain rounded-md hover:-translate-y-1 hover:scale-105 transition-all duration-300 cursor-pointer" />
                  <img src="/images/pagamento/mastercard.png" alt="Mastercard" className="w-8 sm:w-9 md:w-[52px] h-auto object-contain rounded-md hover:-translate-y-1 hover:scale-105 transition-all duration-300 cursor-pointer" />
                  <img src="/images/pagamento/elo.png" alt="Elo" className="w-8 sm:w-9 md:w-[52px] h-auto object-contain rounded-md hover:-translate-y-1 hover:scale-105 transition-all duration-300 cursor-pointer" />
                  <img src="/images/pagamento/redeshop.png" alt="Redeshop" className="w-8 sm:w-9 md:w-[52px] h-auto object-contain rounded-md hover:-translate-y-1 hover:scale-105 transition-all duration-300 cursor-pointer" />
                </div>
              </div>
            )}
          </div>

        </div>

        <button
          onClick={handleContinue}
          disabled={!hasPaymentData(data)}
          className="w-full bg-primary hover:bg-primary-light text-white py-4 px-6 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary/20 text-base"
        >
          Ver resumo do pedido
          <CheckCircle2 className="w-5 h-5" />
        </button>

      </div>
    </div>
  );
}
