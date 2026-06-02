import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, MapPin, MessageCircle, X, Menu } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getCartItems } from '../utils/order-storage';
import { paymentConfig } from '../config/payment-config';
import { formatWhatsAppDisplay, getWhatsAppContactUrl } from '../utils/whatsapp-contact';

export default function Header() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const getCartData = () => {
    const items = getCartItems();
    const count = items.reduce((sum, i) => sum + i.quantity, 0);
    const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    return { count, total };
  };

  const [cart, setCart] = useState(getCartData);

  useEffect(() => {
    const handleUpdate = () => setCart(getCartData());
    window.addEventListener('cartUpdated', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      window.removeEventListener('cartUpdated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  const whatsappUrl = getWhatsAppContactUrl();
  const whatsappLabel = paymentConfig.whatsapp.isConfigured
    ? formatWhatsAppDisplay(paymentConfig.whatsapp.phoneDigits)
    : '';

  const navLinks = [
    { to: '/', label: 'Início' },
    { to: '/cardapio', label: 'Cardápio' },
    { to: '/avaliacoes', label: 'Avaliações' },
    { to: '/localizacao', label: 'Localização' },
    { to: '/sobre', label: 'Sobre' },
    { to: '/contato', label: 'Contato' },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-dark/95 backdrop-blur-md border-b border-dark-border">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">

          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2 leading-none">
            <img src="/images/logo.png" alt="Bom Sabor Logo" className="w-10 h-10 object-contain rounded-xl border border-dark-border" />
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-bold text-secondary font-serif italic tracking-wide leading-none">Bom Sabor</span>
              <span className="text-[9px] tracking-[0.18em] text-light/60 uppercase mt-0.5">Pizzaria</span>
            </div>
          </Link>

          {/* Desktop Nav — hidden on mobile */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(l => (
              <Link
                key={l.to}
                to={l.to}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${location.pathname === l.to ? 'text-secondary bg-secondary/10' : 'text-light-muted hover:text-white hover:bg-dark-card'}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">


            {/* Cart */}
            <Link to="/carrinho" className="relative flex items-center gap-2 bg-primary hover:bg-primary-light text-white px-3 py-2 rounded-xl transition-all shadow-sm shadow-primary/30">
              <ShoppingCart className="w-5 h-5" />
              {cart.count > 0 ? (
                <>
                  <span className="hidden sm:inline text-sm font-bold">
                    R$ {cart.total.toFixed(2).replace('.', ',')}
                  </span>
                  <span className="absolute -top-1.5 -right-1.5 bg-secondary text-dark text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-dark">
                    {cart.count > 9 ? '9+' : cart.count}
                  </span>
                </>
              ) : (
                <span className="hidden sm:inline text-sm font-bold">Carrinho</span>
              )}
            </Link>

            {/* Hamburger — mobile/tablet */}
            <button
              onClick={() => setMenuOpen(o => !o)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-dark-card border border-dark-border text-light-muted hover:text-white transition-colors"
              aria-label="Menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />

          {/* Drawer */}
          <div className="absolute top-0 right-0 h-full w-72 bg-dark-card border-l border-dark-border flex flex-col shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-dark-border">
              <div className="flex items-center gap-2">
                <img src="/images/logo.png" alt="Bom Sabor Logo" className="w-9 h-9 object-contain rounded-lg border border-dark-border" />
                <div>
                  <p className="font-bold text-secondary font-serif italic text-lg leading-none">Bom Sabor</p>
                  <p className="text-[10px] text-light-muted mt-0.5">Pizzaria</p>
                </div>
              </div>
              <button onClick={() => setMenuOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-lg bg-dark text-light-muted">
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
              {navLinks.map(l => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-colors ${location.pathname === l.to ? 'bg-primary/10 text-secondary border border-primary/20' : 'text-light-muted hover:text-white hover:bg-dark-border'}`}
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            <div className="p-4 border-t border-dark-border space-y-3">
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-xl font-bold text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  {whatsappLabel}
                </a>
              ) : null}
              <div className="flex items-center gap-2 text-xs text-light-muted px-1">
                <MapPin className="w-3 h-3 shrink-0" />
                R. Los Angeles, 645 – Jd. Angélica, Carapicuíba/SP
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
