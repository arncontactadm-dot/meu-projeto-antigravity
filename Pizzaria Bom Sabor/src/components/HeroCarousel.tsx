import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    img: '/images/pizzas/30-americana.jpeg',
    tag: 'Pizzaria Bom Sabor',
    title: 'Amo Pizza!',
    subtitle: 'Massa artesanal, ingredientes selecionados e muito sabor em cada fatia.',
    cta: { label: 'Pedir Agora', to: '/cardapio' },
    accent: 'from-dark/95 via-dark/70 to-transparent',
  },
  {
    id: 2,
    img: '/images/pizzas/27-quatroqueijos.jpeg',
    tag: 'Destaque da Semana',
    title: '4 Queijos',
    subtitle: 'Mussarela, catupiry, provolone e parmesão numa combinação irresistível.',
    cta: { label: 'Ver no Cardápio', to: '/cardapio' },
    accent: 'from-dark/95 via-dark/60 to-transparent',
  },
  {
    id: 3,
    img: '/images/pizzas/23-frangocatupiry.jpeg',
    tag: 'Favorita da Casa',
    title: 'Frango c/ Catupiry',
    subtitle: 'Frango desfiado com catupiry cremoso — nosso sabor mais pedido!',
    cta: { label: 'Adicionar ao Pedido', to: '/cardapio' },
    accent: 'from-dark/95 via-dark/65 to-transparent',
  },
  {
    id: 4,
    img: '/images/pizzas/10-siciliana.jpeg',
    tag: 'Promoção Especial',
    title: 'Broto por R$ 27',
    subtitle: 'Qualquer sabor do cardápio no tamanho broto. Ideal para quem quer variar!',
    cta: { label: 'Aproveitar Agora', to: '/cardapio' },
    accent: 'from-dark/95 via-dark/60 to-transparent',
  },
  {
    id: 5,
    img: '/images/pizzas/2-calabresa.jpeg',
    tag: 'Peça pelo WhatsApp',
    title: 'Entrega Rápida',
    subtitle: 'Delivery na região de Carapicuíba. Taxa de entrega apenas R$ 7,00.',
    cta: { label: 'Fazer Pedido', to: '/carrinho' },
    accent: 'from-dark/95 via-dark/65 to-transparent',
  },
];

const AUTO_DELAY = 5000;

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [animating, setAnimating] = useState<'next' | 'prev' | null>(null);
  const [displayed, setDisplayed] = useState(0);

  const goTo = useCallback((index: number, direction: 'next' | 'prev') => {
    if (animating) return;
    setAnimating(direction);
    setCurrent(index);
    setTimeout(() => {
      setDisplayed(index);
      setAnimating(null);
    }, 500);
  }, [animating]);

  const next = useCallback(() => {
    goTo((current + 1) % SLIDES.length, 'next');
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + SLIDES.length) % SLIDES.length, 'prev');
  }, [current, goTo]);

  // Auto-advance
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, AUTO_DELAY);
    return () => clearInterval(timer);
  }, [paused, next]);

  const slide = SLIDES[current];

  return (
    <div
      className="relative rounded-2xl overflow-hidden h-[300px] sm:h-[420px] lg:h-[540px] group select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Images */}
      {SLIDES.map((s, i) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${i === current ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
        >
          <img
            src={s.img}
            alt={s.title}
            loading={i === 0 ? 'eager' : 'lazy'}
            className="w-full h-full object-cover object-center"
          />
          {/* Gradient overlay */}
          <div className={`absolute inset-0 bg-gradient-to-r ${s.accent}`} />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col justify-end sm:justify-center px-5 sm:px-10 lg:px-14 pb-14 sm:pb-0 max-w-2xl">
        <p
          key={`tag-${current}`}
          className="text-secondary font-bold tracking-widest uppercase text-[10px] sm:text-xs mb-2 animate-in fade-in slide-in-from-left-4 duration-500"
        >
          {slide.tag}
        </p>
        <h1
          key={`title-${current}`}
          className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight font-serif italic mb-2 sm:mb-3 animate-in fade-in slide-in-from-left-6 duration-500 delay-75"
        >
          {slide.title}
        </h1>
        <p
          key={`sub-${current}`}
          className="text-light/80 text-sm sm:text-base mb-5 leading-relaxed max-w-md animate-in fade-in slide-in-from-left-4 duration-500 delay-150"
        >
          {slide.subtitle}
        </p>
        <div className="animate-in fade-in duration-500 delay-200">
          <Link
            to={slide.cta.to}
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-light text-white px-6 py-3 rounded-full font-bold text-sm sm:text-base transition-all shadow-xl shadow-primary/30"
          >
            {slide.cta.label} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Prev/Next buttons */}
      <button
        onClick={prev}
        aria-label="Slide anterior"
        className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-dark/60 hover:bg-dark/90 backdrop-blur-sm border border-white/10 text-white flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 hover:scale-105 active:scale-95"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        aria-label="Próximo slide"
        className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-dark/60 hover:bg-dark/90 backdrop-blur-sm border border-white/10 text-white flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 hover:scale-105 active:scale-95"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i, i > current ? 'next' : 'prev')}
            aria-label={`Ir para o slide ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${i === current ? 'bg-white w-6 h-2' : 'bg-white/40 hover:bg-white/70 w-2 h-2'}`}
          />
        ))}
      </div>

      {/* Progress bar */}
      {!paused && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 z-30 bg-white/10">
          <div
            key={current}
            className="h-full bg-primary origin-left"
            style={{ animation: `grow ${AUTO_DELAY}ms linear forwards` }}
          />
        </div>
      )}

      {/* Slide counter */}
      <div className="absolute top-4 right-4 z-30 bg-dark/60 backdrop-blur-sm border border-white/10 text-white text-xs font-bold px-2.5 py-1 rounded-full">
        {current + 1} / {SLIDES.length}
      </div>

      <style>{`
        @keyframes grow {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>
    </div>
  );
}
