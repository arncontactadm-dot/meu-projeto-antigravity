import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { PIZZAS, getPizzaImg } from './Menu';
import HeroCarousel from '../components/HeroCarousel';
import { playCartSound } from '../utils/audio';

const DESTAQUES = [
  PIZZAS.find(p => p.id === 29)!,
  PIZZAS.find(p => p.id === 27)!,
  PIZZAS.find(p => p.id === 23)!,
  PIZZAS.find(p => p.id === 15)!,
];

interface CartItem {
  id: number;
  name: string;
  size: string;
  border: string;
  quantity: number;
  price: number;
  img: string;
  observation?: string;
}

export default function Home() {
  const [added, setAdded] = useState<number | null>(null);

  const addToCart = (e: React.MouseEvent, item: typeof PIZZAS[0]) => {
    e.preventDefault();
    e.stopPropagation();
    const saved = localStorage.getItem('cartItems');
    const cart: CartItem[] = saved ? JSON.parse(saved) : [];
    const existing = cart.find(c => c.id === item.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        id: item.id,
        name: item.nome,
        size: 'Grande',
        border: 'Sem borda',
        quantity: 1,
        price: item.preco,
        img: getPizzaImg(item.id),
      });
    }
    localStorage.setItem('cartItems', JSON.stringify(cart));
    window.dispatchEvent(new Event('cartUpdated'));
    playCartSound();
    setAdded(item.id);
    setTimeout(() => setAdded(null), 1500);
  };

  return (
    <div className="space-y-6 sm:space-y-10">

      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Promo Banner */}
      <section className="glass rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-secondary/20">
        <div>
          <p className="text-secondary font-bold uppercase tracking-wider text-xs mb-1">Promoção</p>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Broto por <span className="text-secondary">R$ 27,00</span>
          </h2>
          <p className="text-light-muted text-xs sm:text-sm mt-0.5">
            Qualquer sabor do cardápio no tamanho broto (1 sabor)
          </p>
        </div>
        <Link
          to="/cardapio"
          className="flex items-center justify-center gap-2 bg-secondary hover:bg-secondary-dark text-dark font-bold px-5 py-2.5 rounded-xl text-sm transition-all shrink-0 w-full sm:w-auto"
        >
          Ver Cardápio <ArrowRight className="w-4 h-4" />
        </Link>
      </section>

      {/* Destaques */}
      <section>
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h2 className="text-lg sm:text-2xl font-bold text-white flex items-center gap-2">
            <span className="w-1 h-5 bg-primary rounded-full"></span>
            Em Destaque
          </h2>
          <Link to="/cardapio" className="text-primary hover:text-primary-light text-xs sm:text-sm font-medium flex items-center gap-1">
            Ver todas ({PIZZAS.length}) <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {DESTAQUES.map(pizza => pizza && (
            <div key={pizza.id} className="glass rounded-xl sm:rounded-2xl overflow-hidden group flex flex-col">
              <Link to={`/produto/${pizza.id}`} className="block relative overflow-hidden aspect-square">
                <img
                  src={getPizzaImg(pizza.id)}
                  alt={pizza.nome}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </Link>
              <div className="p-3 sm:p-4 flex-1 flex flex-col">
                <Link to={`/produto/${pizza.id}`}>
                  <h3 className="text-sm sm:text-base font-bold text-white mb-0.5 leading-tight">{pizza.nome}</h3>
                  <p className="text-[11px] sm:text-xs text-light-muted line-clamp-1 sm:line-clamp-2 mb-2 sm:mb-3 capitalize">
                    {pizza.ingredientes.join(', ')}
                  </p>
                </Link>
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-primary-light font-bold text-sm sm:text-base">
                    R$ {pizza.preco.toFixed(2).replace('.', ',')}
                  </span>
                  <Link
                    to={`/produto/${pizza.id}`}
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all shrink-0 bg-primary hover:bg-primary-light text-white"
                    title="Personalizar e adicionar"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>



    </div>
  );
}
