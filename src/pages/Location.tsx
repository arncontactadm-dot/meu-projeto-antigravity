import { MapPin, Clock, Navigation, Phone, MessageCircle } from 'lucide-react';
import { paymentConfig } from '../config/payment-config';
import { formatWhatsAppDisplay, getWhatsAppContactUrl } from '../utils/whatsapp-contact';

export default function Location() {
  const whatsappUrl = getWhatsAppContactUrl();
  const whatsappLabel = paymentConfig.whatsapp.isConfigured
    ? formatWhatsAppDisplay(paymentConfig.whatsapp.phoneDigits)
    : null;
  return (
    <div className="max-w-6xl mx-auto">
      
      <div className="mb-10 text-center max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-4">Nossa Localização</h1>
        <p className="text-light-muted">
          Venha nos visitar ou faça seu pedido para retirar no local.
          Estamos no Jd. Angélica com fácil acesso e estacionamento.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Info Cards */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass p-6 rounded-2xl">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-white mb-2">Endereço</h3>
            <p className="text-light-muted text-sm">
              Rua Los Angeles, 645<br />
              Jd. Angélica – Carapicuíba, SP<br />
              Brasil
            </p>
            <a 
              href="https://www.google.com/maps/search/?api=1&query=Rua+Los+Angeles+645+Jd+Angelica+Carapicuiba+SP"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-secondary hover:text-secondary-dark text-sm font-medium mt-4 transition-colors"
            >
              <Navigation className="w-4 h-4" />
              Ver rotas no Google Maps
            </a>
          </div>

          <div className="glass p-6 rounded-2xl">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-white mb-3">Contato</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                <div>
                  <p className="text-light-muted text-xs mb-0.5">WhatsApp / Celular</p>
                  {whatsappUrl && whatsappLabel ? (
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-white font-bold hover:text-[#25D366] transition-colors">
                      {whatsappLabel}
                    </a>
                  ) : (
                    <span className="text-light-muted">Indisponível</span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <div>
                  <p className="text-light-muted text-xs mb-0.5">Disk Pizza</p>
                  <a href="tel:+551141879175" className="text-white font-bold hover:text-primary transition-colors">
                    (11) 4187-9175
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="glass p-6 rounded-2xl">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-white mb-2">Horário de Funcionamento</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center pb-2 border-b border-dark-border">
                <span className="text-light-muted">Terça a Domingo</span>
                <span className="text-white font-medium">18:00 – 00:00</span>
              </div>
              <div className="flex justify-between items-center pt-1">
                <span className="text-light-muted">Segunda-feira</span>
                <span className="text-white font-medium">Fechado</span>
              </div>
            </div>
            <div className="mt-4 inline-flex items-center gap-2 bg-green-500/10 text-green-500 px-3 py-1 rounded-full text-xs font-bold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Aberto de Terça a Domingo
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="lg:col-span-2 glass rounded-2xl p-2 h-[400px] lg:h-auto min-h-[500px] relative overflow-hidden">
          <div className="absolute inset-0 m-2 rounded-xl overflow-hidden bg-[#2a2a2a]">
            <iframe
              src="https://maps.google.com/maps?q=Rua%20Los%20Angeles%2C%20645%2C%20Jardim%20Ang%C3%A9lica%2C%20Carapicu%C3%ADba%20-%20SP&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ 
                border: 0, 
                filter: 'invert(90%) hue-rotate(180deg) contrast(1.2) grayscale(10%)' 
              }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Bom Sabor Pizzaria Localização"
              className="w-full h-full rounded-xl opacity-90 hover:opacity-100 transition-all duration-300"
            />
          </div>
        </div>

      </div>
    </div>
  );
}
