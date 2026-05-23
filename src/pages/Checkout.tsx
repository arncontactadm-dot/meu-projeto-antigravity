import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Store, ArrowLeft } from 'lucide-react';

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

const DEFAULT_CHECKOUT: CheckoutData = {
  name: '',
  whatsapp: '',
  deliveryType: 'delivery',
  cep: '',
  address: '',
  number: '',
  complement: '',
  neighborhood: '',
  reference: '',
};

const inputClass =
  'w-full bg-dark border border-dark-border rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary transition-colors placeholder-light-muted';

export default function Checkout() {
  const navigate = useNavigate();
  const [data, setData] = useState<CheckoutData>(() => {
    const saved = localStorage.getItem('checkoutData');
    const parsed = saved ? JSON.parse(saved) : {};
    return { ...DEFAULT_CHECKOUT, ...parsed };
  });

  const [loadingCep, setLoadingCep] = useState(false);
  const [cepError, setCepError] = useState('');

  const set = (field: keyof CheckoutData, value: string) =>
    setData(prev => ({ ...prev, [field]: value }));

  const handleWhatsappChange = (val: string) => {
    let numeric = val.replace(/\D/g, '');
    if (numeric.length > 11) numeric = numeric.slice(0, 11);
    
    let formatted = numeric;
    if (numeric.length > 2) {
      const ddd = numeric.slice(0, 2);
      const rest = numeric.slice(2);
      if (rest.length > 5) {
        formatted = `(${ddd}) ${rest.slice(0, 5)}-${rest.slice(5)}`;
      } else if (rest.length > 0) {
        formatted = `(${ddd}) ${rest}`;
      }
    } else if (numeric.length > 0) {
      formatted = `(${numeric}`;
    }
    set('whatsapp', formatted);
  };

  const handleCepChange = async (val: string) => {
    let numeric = val.replace(/\D/g, '');
    if (numeric.length > 8) numeric = numeric.slice(0, 8);
    
    let formatted = numeric;
    if (numeric.length > 5) {
      formatted = `${numeric.slice(0, 5)}-${numeric.slice(5)}`;
    }
    
    set('cep', formatted);
    setCepError('');

    if (numeric.length === 8) {
      setLoadingCep(true);
      try {
        const response = await fetch(`https://viacep.com.br/ws/${numeric}/json/`);
        const result = await response.json();
        if (result.erro) {
          setCepError('CEP não encontrado');
        } else {
          setData(prev => ({
            ...prev,
            cep: formatted,
            address: result.logradouro || prev.address,
            neighborhood: result.bairro || prev.neighborhood,
          }));
          setTimeout(() => {
            const numInput = document.getElementById('number-input');
            if (numInput) (numInput as HTMLInputElement).focus();
          }, 50);
        }
      } catch (err) {
        setCepError('Erro ao buscar CEP');
      } finally {
        setLoadingCep(false);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('checkoutData', JSON.stringify(data));
    navigate('/pagamento');
  };

  return (
    <div className="max-w-xl mx-auto space-y-4">

      {/* Back + Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/carrinho')}
          className="w-9 h-9 flex items-center justify-center rounded-xl bg-dark-card border border-dark-border text-light-muted hover:text-white transition-colors shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-lg sm:text-2xl font-bold text-white leading-tight">Seus dados</h1>
          <p className="text-xs text-light-muted">Preencha para garantir sua entrega</p>
        </div>
      </div>

      <div className="glass rounded-2xl p-4 sm:p-6">
        <form className="space-y-4" onSubmit={handleSubmit}>

          {/* Name + Phone — stack on mobile, side-by-side on sm+ */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-light-muted">Nome completo *</label>
              <input
                required
                type="text"
                value={data.name}
                onChange={e => set('name', e.target.value)}
                placeholder="Seu nome"
                className={inputClass}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-light-muted">WhatsApp *</label>
              <input
                required
                type="tel"
                value={data.whatsapp}
                onChange={e => handleWhatsappChange(e.target.value)}
                placeholder="(11) 99999-9999"
                className={inputClass}
              />
            </div>
          </div>

          {/* Delivery type */}
          <div>
            <h3 className="text-sm font-bold text-white mb-2">Tipo de entrega</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { type: 'delivery' as const, icon: <MapPin className="w-4 h-4" />, label: 'Delivery' },
                { type: 'takeaway' as const, icon: <Store className="w-4 h-4" />, label: 'Retirar no local' },
              ].map(opt => (
                <button
                  key={opt.type}
                  type="button"
                  onClick={() => set('deliveryType', opt.type)}
                  className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-medium transition-all ${data.deliveryType === opt.type ? 'bg-primary/10 border-primary text-primary-light' : 'bg-dark border-dark-border text-light-muted'}`}
                >
                  {opt.icon}
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Delivery address fields */}
          {data.deliveryType === 'delivery' && (
            <div className="space-y-3 animate-in fade-in duration-200">
              
              {/* CEP Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-light-muted flex justify-between">
                  <span>CEP *</span>
                  {loadingCep && <span className="text-[10px] text-secondary animate-pulse">Buscando endereço...</span>}
                  {cepError && <span className="text-[10px] text-red-500 font-bold">{cepError}</span>}
                  {!loadingCep && !cepError && data.cep.replace(/\D/g, '').length === 8 && (
                    <span className="text-[10px] text-green-500 font-medium">Endereço preenchido!</span>
                  )}
                </label>
                <input
                  required
                  type="text"
                  value={data.cep}
                  onChange={e => handleCepChange(e.target.value)}
                  placeholder="00000-000"
                  className={inputClass}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-light-muted">Endereço *</label>
                <input
                  required
                  type="text"
                  value={data.address}
                  onChange={e => set('address', e.target.value)}
                  placeholder="Nome da rua, avenida..."
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-light-muted">Número *</label>
                  <input
                    required
                    id="number-input"
                    type="text"
                    value={data.number}
                    onChange={e => set('number', e.target.value)}
                    placeholder="123"
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-light-muted">Complemento</label>
                  <input
                    type="text"
                    value={data.complement}
                    onChange={e => set('complement', e.target.value)}
                    placeholder="Apto, bloco..."
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-light-muted">Bairro *</label>
                  <input
                    required
                    type="text"
                    value={data.neighborhood}
                    onChange={e => set('neighborhood', e.target.value)}
                    placeholder="Seu bairro"
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-light-muted">Ponto de referência</label>
                  <input
                    type="text"
                    value={data.reference}
                    onChange={e => set('reference', e.target.value)}
                    placeholder="Próximo a..."
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          )}

          {data.deliveryType === 'takeaway' && (
            <div className="bg-dark/50 p-4 rounded-xl border border-dark-border text-sm text-light-muted animate-in fade-in duration-200">
              Retirada em: <strong className="text-white">Rua Los Angeles, 645 – Jd. Angélica, Carapicuíba/SP</strong>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-primary hover:bg-primary-light text-white py-4 rounded-xl font-bold text-base transition-all shadow-lg shadow-primary/20"
          >
            Continuar para pagamento
          </button>
        </form>
      </div>
    </div>
  );
}
