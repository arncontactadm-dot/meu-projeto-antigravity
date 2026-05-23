import { Link } from 'react-router-dom';
import { Search, ShoppingCart, Check } from 'lucide-react';
import { useState } from 'react';
import { playCartSound } from '../utils/audio';

export const PIZZAS = [
  { id: 1,  nome: 'Mussarela',           ingredientes: ['mussarela'],                                                              preco: 37.0 },
  { id: 2,  nome: 'Calabresa',           ingredientes: ['calabresa', 'rodelas de cebola'],                                         preco: 37.0 },
  { id: 3,  nome: 'Chilena',             ingredientes: ['calabresa', 'cebola', 'vinagrete'],                                       preco: 37.0 },
  { id: 4,  nome: 'Clássica',            ingredientes: ['calabresa', 'ovos', 'cebola'],                                            preco: 37.0 },
  { id: 5,  nome: 'Lombo',               ingredientes: ['mussarela', 'lombo', 'cebola'],                                           preco: 37.0 },
  { id: 6,  nome: 'Milho Verde',         ingredientes: ['milho verde', 'mussarela'],                                               preco: 37.0 },
  { id: 7,  nome: 'Baiana',              ingredientes: ['calabresa', 'ovos', 'cebola', 'pimenta'],                                 preco: 37.0 },
  { id: 8,  nome: 'Alho',               ingredientes: ['alho frito', 'mussarela'],                                                 preco: 37.0 },
  { id: 9,  nome: 'Bauru',              ingredientes: ['presunto', 'mussarela', 'tomate'],                                         preco: 37.0 },
  { id: 10, nome: 'Siciliana',           ingredientes: ['presunto', 'ovos', 'catupiry'],                                           preco: 37.0 },
  { id: 11, nome: 'Palmito',             ingredientes: ['palmito', 'mussarela'],                                                   preco: 37.0 },
  { id: 12, nome: 'Veneza',              ingredientes: ['lombo', 'palmito', 'mussarela'],                                          preco: 37.0 },
  { id: 13, nome: 'Atum',               ingredientes: ['atum', 'rodelas de cebola'],                                               preco: 38.0 },
  { id: 14, nome: 'Escarola',            ingredientes: ['escarola', 'cobertura de mussarela', 'bacon'],                           preco: 38.0 },
  { id: 15, nome: 'Marguerita',          ingredientes: ['mussarela', 'rodelas de tomate', 'manjericão', 'parmesão'],              preco: 38.0 },
  { id: 16, nome: 'Bacon',              ingredientes: ['mussarela', 'bacon'],                                                       preco: 38.0 },
  { id: 17, nome: 'Peruana',             ingredientes: ['atum', 'cebola', 'mussarela'],                                            preco: 38.0 },
  { id: 18, nome: 'Tomate Seco',         ingredientes: ['tomate seco', 'mussarela'],                                               preco: 38.0 },
  { id: 19, nome: 'Provolone',           ingredientes: ['provolone', 'rodelas de tomate'],                                         preco: 39.0 },
  { id: 20, nome: 'Toscana',             ingredientes: ['calabresa', 'cebola', 'mussarela'],                                       preco: 39.0 },
  { id: 21, nome: 'À Moda do Pizzaiolo', ingredientes: ['calabresa', 'mussarela', 'bacon'],                                        preco: 40.0 },
  { id: 22, nome: 'Portuguesa',          ingredientes: ['presunto', 'ovos', 'cebola', 'ervilha', 'coberta com mussarela'],        preco: 40.0 },
  { id: 23, nome: 'Frango c/ Catupiry',  ingredientes: ['frango', 'catupiry'],                                                    preco: 40.0 },
  { id: 24, nome: 'Brócolis',            ingredientes: ['brócolis', 'bacon', 'mussarela'],                                        preco: 40.0 },
  { id: 25, nome: 'Fiorentina',          ingredientes: ['atum', 'palmito', 'ovos', 'mussarela'],                                  preco: 41.0 },
  { id: 26, nome: 'Italiana',            ingredientes: ['presunto', 'palmito', 'ovos', 'bacon', 'mussarela'],                     preco: 41.0 },
  { id: 27, nome: '4 Queijos',           ingredientes: ['mussarela', 'catupiry', 'provolone', 'parmesao'],                        preco: 41.0 },
  { id: 28, nome: 'À Moda Guilim',       ingredientes: ['calabresa', 'presunto', 'ovos', 'tomate', 'cebola', 'pimenta', 'coberta com mussarela'], preco: 41.0 },
  { id: 29, nome: 'Bom Sabor',           ingredientes: ['carne seca', 'bacon', 'cebola', 'coberta com mussarela'],                preco: 42.0 },
  { id: 30, nome: 'Americana',           ingredientes: ['calabresa', 'presunto', 'palmito', 'mussarela'],                         preco: 42.0 },
  { id: 31, nome: 'X-Tudo',             ingredientes: ['presunto', 'bacon', 'ovos', 'catupiry', 'mussarela'],                     preco: 42.0 },
  { id: 32, nome: 'À Moda do Cliente',   ingredientes: ['5 ingredientes à escolha'],                                              preco: 42.0 },
  { id: 101, nome: 'Dolly 2L',           ingredientes: ['Refrigerante'],                                                          preco: 10.0, categoria: 'Bebidas' },
  { id: 102, nome: 'Coca-Cola 2L',       ingredientes: ['Refrigerante'],                                                          preco: 15.0, categoria: 'Bebidas' },
  { id: 103, nome: 'Fanta Laranja 2L',   ingredientes: ['Refrigerante'],                                                          preco: 14.0, categoria: 'Bebidas' },
  { id: 104, nome: 'Pepsi 2L',           ingredientes: ['Refrigerante'],                                                          preco: 14.0, categoria: 'Bebidas' },
  { id: 105, nome: 'Guaraná Antártica 2L', ingredientes: ['Refrigerante'],                                                        preco: 14.0, categoria: 'Bebidas' },
];

export const PIZZA_IMAGES: Record<number, string> = {
  1:  '/images/pizzas/1-mussarela.jpeg',
  2:  '/images/pizzas/2-calabresa.jpeg',
  3:  '/images/pizzas/3-chilena.jpeg',
  4:  '/images/pizzas/4-classica.jpeg',
  5:  '/images/pizzas/5-lombo.jpeg',
  6:  '/images/pizzas/6-milhoverde.jpeg',
  7:  '/images/pizzas/7-baiana.jpeg',
  8:  '/images/pizzas/8-alho.jpeg',
  9:  '/images/pizzas/9-bauru.jpeg',
  10: '/images/pizzas/10-siciliana.jpeg',
  11: '/images/pizzas/11-palmito.jpeg',
  12: '/images/pizzas/12-veneza.jpeg',
  13: '/images/pizzas/13-atum.jpeg',
  14: '/images/pizzas/14-escarola.jpeg',
  15: '/images/pizzas/15-marguerita.jpeg',
  16: '/images/pizzas/16-bacon.jpeg',
  17: '/images/pizzas/17-peruana.jpeg',
  18: '/images/pizzas/18-tomateseco.jpeg',
  19: '/images/pizzas/19-provolone.jpeg',
  20: '/images/pizzas/20-toscana.jpeg',
  21: '/images/pizzas/21-modapizzaiolo.jpeg',
  22: '/images/pizzas/22-portuguesa.jpeg',
  23: '/images/pizzas/23-frangocatupiry.jpeg',
  24: '/images/pizzas/24-brocolis.jpeg',
  25: '/images/pizzas/25-fiorentina.jpeg',
  26: '/images/pizzas/26-italiana.jpeg',
  27: '/images/pizzas/27-quatroqueijos.jpeg',
  28: '/images/pizzas/28-modaguilim.jpeg',
  29: '/images/pizzas/29-bomsabor.jpeg',
  30: '/images/pizzas/30-americana.jpeg',
  31: '/images/pizzas/31-xtudo.jpeg',
  32: '/images/pizzas/32-modacliente.jpeg',
  101: '/images/bebidas/dolly.jpg',
  102: '/images/bebidas/coca.jpg',
  103: '/images/bebidas/fanta.jpg',
  104: '/images/bebidas/pepsi.jpg',
  105: '/images/bebidas/antartica.jpg',
};

export const FALLBACK_IMGS = [
  '/images/pizzas/1-mussarela.jpeg',
  '/images/pizzas/2-calabresa.jpeg',
  '/images/pizzas/27-quatroqueijos.jpeg',
  '/images/pizzas/23-frangocatupiry.jpeg',
];

export const getPizzaImg = (id: number) => PIZZA_IMAGES[id] ?? FALLBACK_IMGS[id % FALLBACK_IMGS.length];

const PRICE_FILTERS = ['Todos', 'Bebidas', 'R$ 37', 'R$ 38', 'R$ 39', 'R$ 40', 'R$ 41', 'R$ 42'];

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

export default function Menu() {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('Todos');
  const [added, setAdded] = useState<number | null>(null);

  const filtered = PIZZAS.filter(p => {
    const matchSearch =
      p.nome.toLowerCase().includes(search.toLowerCase()) ||
      (p.ingredientes && p.ingredientes.some(i => i.toLowerCase().includes(search.toLowerCase())));
    
    // Default to 'Pizza' if no category is defined to maintain backward compatibility
    const itemCategory = (p as any).categoria || 'Pizza';
    
    const matchCat = catFilter === 'Todos' || 
                     (itemCategory === 'Bebidas' && catFilter === 'Bebidas') || 
                     (itemCategory !== 'Bebidas' && catFilter === `R$ ${p.preco.toFixed(0)}`);
                     
    return matchSearch && matchCat;
  });

  const addToCart = (item: typeof PIZZAS[0]) => {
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
    <div className="space-y-4">

      {/* Search bar — full width on mobile */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-light-muted w-4 h-4" />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Buscar pizza ou ingrediente..."
          className="w-full bg-dark-card border border-dark-border rounded-xl py-3 pl-10 pr-4 text-sm text-light placeholder-light-muted focus:outline-none focus:border-primary transition-colors"
        />
      </div>

      {/* Price filter — horizontal scroll on mobile */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide -mx-3 px-3 sm:mx-0 sm:px-0 sm:flex-wrap">
        {PRICE_FILTERS.map(f => (
          <button
            key={f}
            onClick={() => setCatFilter(f)}
            className={`shrink-0 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors ${catFilter === f ? 'bg-primary text-white' : 'bg-dark-card text-light-muted hover:bg-dark-border hover:text-white border border-dark-border'}`}
          >
            {f}
          </button>
        ))}
        <span className="shrink-0 ml-auto text-xs text-light-muted whitespace-nowrap pr-1">{filtered.length} pizzas</span>
      </div>

      {/* Note */}
      <p className="text-xs text-light-muted bg-dark-card border border-dark-border rounded-lg px-3 py-2">
        Pizzas meio a meio são cobradas pelo valor do sabor mais caro.
      </p>

      {/* Main layout: sidebar + grid on lg */}
      <div className="flex gap-6">

        {/* Sidebar — only desktop */}
        <aside className="hidden lg:block w-52 shrink-0">
          <div className="glass rounded-xl p-5 sticky top-20 space-y-5">
            <div>
              <h2 className="text-sm font-bold text-white mb-3 uppercase tracking-wide">Preço</h2>
              <nav className="space-y-1">
                {PRICE_FILTERS.map(f => (
                  <button
                    key={f}
                    onClick={() => setCatFilter(f)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${catFilter === f ? 'bg-primary text-white' : 'text-light-muted hover:bg-dark-border hover:text-white'}`}
                  >
                    {f}
                  </button>
                ))}
              </nav>
            </div>
            <div className="p-4 rounded-xl bg-secondary/10 border border-secondary/20">
              <p className="text-secondary font-bold text-xs mb-1">Broto Especial</p>
              <p className="text-xs text-light-muted">Qualquer sabor no broto</p>
              <p className="text-xl font-bold text-white mt-1">R$ 27,00</p>
            </div>
            <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
              <p className="text-primary-light font-bold text-xs mb-1">Entrega</p>
              <p className="text-xs text-light-muted">Taxa fixa região</p>
              <p className="text-xl font-bold text-white mt-1">R$ 7,00</p>
            </div>
          </div>
        </aside>

        {/* Grid */}
        <div className="flex-1 min-w-0">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {filtered.map(pizza => (
                <div key={pizza.id} className="glass rounded-xl overflow-hidden flex flex-col group">
                  <Link to={`/produto/${pizza.id}`} className="block relative aspect-square overflow-hidden">
                    <img
                      src={getPizzaImg(pizza.id)}
                      alt={pizza.nome}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2 left-2 bg-dark/75 backdrop-blur-sm text-secondary text-[10px] font-bold px-1.5 py-0.5 rounded">
                      #{pizza.id.toString().padStart(2, '0')}
                    </span>
                  </Link>
                  <div className="p-2.5 sm:p-3 flex flex-col flex-1">
                    <Link to={`/produto/${pizza.id}`}>
                      <h3 className="text-xs sm:text-sm font-bold text-white leading-tight mb-0.5">{pizza.nome}</h3>
                      <p className="text-[10px] sm:text-xs text-light-muted line-clamp-1 mb-2 capitalize">
                        {pizza.ingredientes.join(', ')}
                      </p>
                    </Link>
                    <div className="mt-auto flex items-center justify-between gap-1">
                      <div>
                        <span className="text-primary-light font-bold text-xs sm:text-sm">
                          R$ {pizza.preco.toFixed(2).replace('.', ',')}
                        </span>
                      </div>
                      <Link
                        to={`/produto/${pizza.id}`}
                        className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center transition-all shrink-0 bg-primary hover:bg-primary-light text-white"
                        title="Personalizar e adicionar"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-light-muted">
              <p className="text-4xl mb-3">?</p>
              <p className="text-sm">Nenhum resultado para <strong>"{search}"</strong></p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
