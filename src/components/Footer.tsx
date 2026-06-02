import { Link } from 'react-router-dom';
import { Clock, Phone, MessageCircle } from 'lucide-react';
import { paymentConfig } from '../config/payment-config';
import { formatWhatsAppDisplay, getWhatsAppContactUrl } from '../utils/whatsapp-contact';

export default function Footer() {
  const whatsappUrl = getWhatsAppContactUrl();
  const whatsappLabel = paymentConfig.whatsapp.isConfigured
    ? formatWhatsAppDisplay(paymentConfig.whatsapp.phoneDigits)
    : null;
  return (
    <footer className="bg-dark-card border-t border-dark-border mt-auto pt-10 pb-6">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Grid: 2-col on mobile, 4-col on lg */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 mb-8">

          {/* Brand */}
          <div className="col-span-2 lg:col-span-3">
            <Link to="/" className="mb-4 flex items-center gap-2">
              <img src="/images/logo.png" alt="Bom Sabor Logo" className="w-10 h-10 object-contain rounded-xl border border-dark-border" />
              <div className="flex flex-col">
                <span className="text-xl font-bold text-secondary font-serif italic tracking-wide leading-none">Bom Sabor</span>
                <span className="text-[9px] tracking-[0.15em] text-light/60 uppercase mt-0.5">Pizzaria</span>
              </div>
            </Link>
            <p className="text-light-muted text-xs leading-relaxed mb-4 font-medium">Amo Pizza!</p>

            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-dark flex items-center justify-center text-light-muted" aria-hidden="true">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
              </span>
              <span className="w-8 h-8 rounded-full bg-dark flex items-center justify-center text-light-muted" aria-hidden="true">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-1.5">
              <span className="w-1 h-4 bg-primary rounded-full"></span>
              Links
            </h3>
            <ul className="space-y-2">
              {[
                { to: '/cardapio', label: 'Cardápio' },
                { to: '/avaliacoes', label: 'Avaliações' },
                { to: '/localizacao', label: 'Localização' },
                { to: '/sobre', label: 'Sobre Nós' },
                { to: '/contato', label: 'Contato' },
              ].map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="text-light-muted hover:text-primary transition-colors text-xs">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-1 lg:col-span-3">
            <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-1.5">
              <span className="w-1 h-4 bg-primary rounded-full"></span>
              Atendimento
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-xs text-light-muted">
                <MessageCircle className="w-3.5 h-3.5 text-secondary shrink-0" />
                {whatsappUrl && whatsappLabel ? (
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    {whatsappLabel}
                  </a>
                ) : (
                  <span>WhatsApp indisponível</span>
                )}
              </li>
              <li className="flex items-center gap-2 text-xs text-light-muted">
                <Phone className="w-3.5 h-3.5 text-secondary shrink-0" />
                <a href="tel:+551141879175" className="hover:text-white transition-colors">Disk: (11) 4187-9175</a>
              </li>
              <li className="flex items-center gap-2 text-xs text-light-muted">
                <Clock className="w-3.5 h-3.5 text-secondary shrink-0" />
                <span>Terça a Domingo 18:00–00:00</span>
              </li>
            </ul>
          </div>

          {/* Payment */}
          <div className="col-span-2 lg:col-span-4">
            <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-1.5">
              <span className="w-1 h-4 bg-primary rounded-full"></span>
              Pagamento
            </h3>
            <div className="flex flex-wrap gap-1 items-center justify-start">
              <img src="/images/pagamento/visa.png" alt="Visa" className="w-8 sm:w-9 md:w-[52px] h-auto object-contain rounded-md hover:-translate-y-1 hover:scale-105 transition-all duration-300 cursor-pointer" />
              <img src="/images/pagamento/mastercard.png" alt="Mastercard" className="w-8 sm:w-9 md:w-[52px] h-auto object-contain rounded-md hover:-translate-y-1 hover:scale-105 transition-all duration-300 cursor-pointer" />
              <img src="/images/pagamento/elo.png" alt="Elo" className="w-8 sm:w-9 md:w-[52px] h-auto object-contain rounded-md hover:-translate-y-1 hover:scale-105 transition-all duration-300 cursor-pointer" />
              <img src="/images/pagamento/redeshop.png" alt="Redeshop" className="w-8 sm:w-9 md:w-[52px] h-auto object-contain rounded-md hover:-translate-y-1 hover:scale-105 transition-all duration-300 cursor-pointer" />
              <img src="/images/pagamento/pix.png" alt="Pix" className="w-8 sm:w-9 md:w-[52px] h-auto object-contain rounded-md hover:-translate-y-1 hover:scale-105 transition-all duration-300 cursor-pointer" />
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-dark-border flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-light-muted text-[11px]">
            &copy; {new Date().getFullYear()} Pizzaria Bom Sabor. Todos os direitos reservados.
          </p>
          <p className="text-light-muted text-[11px] flex items-center gap-1">
            Feito com <span className="text-primary">&hearts;</span> para nossos clientes
          </p>
        </div>
      </div>
    </footer>
  );
}
