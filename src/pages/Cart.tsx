import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, ArrowLeft, ShoppingBag } from 'lucide-react';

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

export default function Cart() {
  const navigate = useNavigate();
  const [items, setItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cartItems');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(items));
    window.dispatchEvent(new Event('cartUpdated'));
  }, [items]);

  const updateQuantity = (id: number, delta: number) => {
    setItems(prev =>
      prev
        .map(item => item.id === id ? { ...item, quantity: item.quantity + delta } : item)
        .filter(item => item.quantity > 0)
    );
  };

  const removeItem = (id: number) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryTax = items.length > 0 ? 7.00 : 0.00;
  const total = subtotal + deliveryTax;

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <div className="max-w-lg mx-auto text-center py-16 px-4">
        <div className="w-20 h-20 bg-dark-card border border-dark-border rounded-full flex items-center justify-center mx-auto mb-4">
          <ShoppingBag className="w-8 h-8 text-light-muted" />
        </div>
        <h1 className="text-xl font-bold text-white mb-2">Carrinho vazio</h1>
        <p className="text-light-muted text-sm mb-6">Adicione pizzas ao seu pedido!</p>
        <button
          onClick={() => navigate('/cardapio')}
          className="bg-primary hover:bg-primary-light text-white py-3 px-8 rounded-xl font-bold transition-all"
        >
          Ver Cardápio
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-4">

      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-lg sm:text-2xl font-bold text-white flex items-center gap-2">
          <span className="w-1 h-5 bg-primary rounded-full"></span>
          Meu Pedido
        </h1>
        <button
          onClick={() => navigate('/cardapio')}
          className="text-light-muted hover:text-white text-xs sm:text-sm font-medium flex items-center gap-1 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Continuar
        </button>
      </div>

      {/* Items */}
      <div className="glass rounded-2xl divide-y divide-dark-border overflow-hidden">
        {items.map(item => (
          <div key={item.id} className="flex gap-3 p-3 sm:p-4 items-start">
            {/* Image */}
            {item.img && (item.img.startsWith('http') || item.img.startsWith('/')) ? (
              <img
                src={item.img}
                alt={item.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0"
              />
            ) : (
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-dark flex items-center justify-center border border-dark-border text-2xl shrink-0">
                🍕
              </div>
            )}

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h3 className="font-bold text-white text-sm sm:text-base leading-tight line-clamp-2">{item.name}</h3>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-light-muted hover:text-primary transition-colors p-1 shrink-0"
                  aria-label="Remover"
                >
                  <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
              </div>

              {item.size && (
                <div className="mb-2">
                  <p className="text-[11px] sm:text-xs text-light-muted">{item.size} · {item.border}</p>
                  {item.observation && (
                    <p className="text-[11px] sm:text-xs text-red-500 font-bold mt-1">Obs: {item.observation}</p>
                  )}
                </div>
              )}

              <div className="flex items-center justify-between">
                {/* Quantity control */}
                <div className="flex items-center bg-dark border border-dark-border rounded-lg overflow-hidden h-8">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="px-3 h-full text-light-muted hover:text-white hover:bg-dark-border transition-colors text-base font-bold"
                  >
                    −
                  </button>
                  <span className="w-7 text-center text-sm font-bold">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="px-3 h-full text-light-muted hover:text-white hover:bg-dark-border transition-colors text-base font-bold"
                  >
                    +
                  </button>
                </div>
                <span className="font-bold text-white text-sm sm:text-base">
                  R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary & Actions */}
      <div className="glass rounded-2xl p-4 sm:p-6 space-y-4">




        {/* Totals */}
        <div className="space-y-2 pt-2 border-t border-dark-border">
          <div className="flex justify-between text-sm text-light-muted">
            <span>Subtotal</span>
            <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
          </div>
          <div className="flex justify-between text-sm text-light-muted">
            <span>Taxa de entrega</span>
            <span>R$ {deliveryTax.toFixed(2).replace('.', ',')}</span>
          </div>
          <div className="flex justify-between text-lg sm:text-xl font-bold text-white pt-2 border-t border-dark-border">
            <span>TOTAL</span>
            <span className="text-secondary">R$ {total.toFixed(2).replace('.', ',')}</span>
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={handleCheckout}
          className="w-full bg-primary hover:bg-primary-light text-white py-4 rounded-xl font-bold text-base transition-all shadow-lg shadow-primary/20"
        >
          Finalizar pedido
        </button>
      </div>

    </div>
  );
}
