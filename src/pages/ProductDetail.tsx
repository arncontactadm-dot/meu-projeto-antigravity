import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Star, Minus, Plus, ShoppingCart, ArrowLeft } from 'lucide-react';
import { PIZZAS, getPizzaImg } from '../data/products';
import { playCartSound } from '../utils/audio';
import { getCartItems, saveCartItems } from '../utils/order-storage';
import type { CartItem } from '../utils/order-storage';
import { sanitizeSingleLine } from '../utils/security';

const SIZES = [
  { label: 'Broto', basePrice: 27.0 },
  { label: 'Grande', basePrice: null },
];

const BORDER_EXTRAS: Record<string, number> = {
  'Sem borda': 0,
  'Catupiry': 8,
  'Cheddar': 8,
};

export default function ProductDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const productId = Number.parseInt(id ?? '', 10);
  const product =
    Number.isInteger(productId) && productId > 0 ? PIZZAS.find(p => p.id === productId) : undefined;

  useEffect(() => {
    if (!product) navigate('/cardapio', { replace: true });
  }, [navigate, product]);

  const [size, setSize] = useState('Grande');
  const [edge, setEdge] = useState('Sem borda');
  const [quantity, setQuantity] = useState(1);
  const [obs, setObs] = useState('');

  if (!product) return null;

  const isBebida = product.categoria === 'Bebidas';

  const basePrice = isBebida ? product.preco : (size === 'Broto' ? 27.0 : product.preco);
  const unitPrice = +(basePrice + (isBebida ? 0 : BORDER_EXTRAS[edge])).toFixed(2);
  const totalPrice = +(unitPrice * quantity).toFixed(2);

  const addToCart = () => {
    const cart: CartItem[] = getCartItems();
    const safeObs = sanitizeSingleLine(obs, 300);

    const keyIndexSize = isBebida ? 0 : Math.max(0, SIZES.findIndex(s => s.label === size));
    const keyIndexEdge = isBebida ? 0 : Math.max(0, Object.keys(BORDER_EXTRAS).indexOf(edge));
    const observationKey = safeObs ? crypto.randomUUID() : '';
    const key = `${product.id}-${keyIndexSize}-${keyIndexEdge}-${observationKey}`;

    const existing = cart.find(c => c.id === key);
    if (existing) {
      existing.quantity += quantity;
      if (safeObs) {
        existing.observation = existing.observation
          ? sanitizeSingleLine(`${existing.observation}, ${safeObs}`, 300)
          : safeObs;
      }
    } else {
      cart.push({
        id: key,
        name: product.nome,
        size: isBebida ? '2L' : size,
        border: isBebida ? '' : edge,
        quantity,
        price: unitPrice,
        img: getPizzaImg(product.id),
        observation: safeObs || undefined,
      });
    }
    saveCartItems(cart);
    window.dispatchEvent(new Event('cartUpdated'));
    playCartSound();
    navigate('/carrinho');
  };

  return (
    <div className="max-w-3xl mx-auto">

      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-light-muted hover:text-white mb-4 text-sm transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Voltar
      </button>

      <div className="glass rounded-2xl overflow-hidden">
        {/* Mobile: stacked. Desktop: side-by-side */}
        <div className="flex flex-col lg:flex-row">

          {/* Image */}
          <div className="w-full lg:w-5/12 shrink-0">
            <div className="aspect-square sm:aspect-[4/3] lg:aspect-square relative">
              <img
                src={getPizzaImg(product.id)}
                alt={product.nome}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 bg-dark/80 backdrop-blur text-secondary text-xs font-bold px-2 py-1 rounded-lg">
                #{product.id.toString().padStart(2, '0')}
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 p-4 sm:p-6 lg:p-8 flex flex-col">
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-1">{product.nome}</h1>
            <div className="flex items-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 text-secondary" fill="currentColor" />
              ))}
              <span className="text-light-muted text-xs ml-1">Pizzaria Bom Sabor</span>
            </div>
            <p className="text-light-muted text-sm leading-relaxed mb-4 capitalize">
              {product.ingredientes.join(', ')}
            </p>

            <div className="space-y-4 flex-1">

              {/* Size */}
              {!isBebida && (
                <div>
                  <h3 className="text-xs font-bold text-white mb-2 uppercase tracking-wider">Tamanho</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {SIZES.map(s => (
                      <button
                        key={s.label}
                        onClick={() => setSize(s.label)}
                        className={`py-2.5 px-3 rounded-xl border text-sm font-medium transition-all text-center ${size === s.label ? 'border-primary bg-primary/10 text-primary-light' : 'border-dark-border text-light-muted hover:border-light-muted'}`}
                      >
                        <span className="block font-bold text-sm">{s.label}</span>
                        <span className="text-xs opacity-70">
                          {s.label === 'Broto' ? 'R$ 27,00' : `R$ ${product.preco.toFixed(2).replace('.', ',')}`}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Border */}
              {!isBebida && (
                <div>
                  <h3 className="text-xs font-bold text-white mb-2 uppercase tracking-wider">Borda Recheada</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {Object.entries(BORDER_EXTRAS).map(([b, extra]) => (
                      <button
                        key={b}
                        onClick={() => setEdge(b)}
                        className={`py-2 px-2 rounded-xl border text-xs font-medium transition-all flex flex-col items-center gap-0.5 ${edge === b ? 'border-primary bg-primary/10 text-primary-light' : 'border-dark-border text-light-muted hover:border-light-muted'}`}
                      >
                        <span className="text-center leading-tight">{b}</span>
                        {extra > 0 && <span className="opacity-60 text-[10px]">+R${extra}</span>}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Obs */}
              {!isBebida && (
                <div>
                  <h3 className="text-xs font-bold text-white mb-2 uppercase tracking-wider">Observações</h3>
                  <textarea
                    rows={2}
                    value={obs}
                    onChange={e => setObs(e.target.value)}
                    placeholder="Ex: sem cebola, sem pimenta..."
                    className="w-full bg-dark border border-dark-border rounded-xl p-3 text-sm text-light placeholder-light-muted focus:outline-none focus:border-primary resize-none transition-colors"
                  />
                </div>
              )}
            </div>

            {/* Add to cart bar */}
            <div className="mt-4 pt-4 border-t border-dark-border flex items-center gap-3">
              {/* Qty */}
              <div className="flex items-center bg-dark border border-dark-border rounded-xl overflow-hidden shrink-0">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-11 flex items-center justify-center text-light-muted hover:text-white hover:bg-dark-border transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-bold text-base">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-11 flex items-center justify-center text-light-muted hover:text-white hover:bg-dark-border transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={addToCart}
                className="flex-1 bg-primary hover:bg-primary-light text-white py-3 px-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary/20 text-sm sm:text-base"
              >
                <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                <span>Adicionar — R$ {totalPrice.toFixed(2).replace('.', ',')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
