import { MessageCircle, Phone } from 'lucide-react';
import { paymentConfig } from '../config/payment-config';
import { formatWhatsAppDisplay, getWhatsAppContactUrl } from '../utils/whatsapp-contact';

export default function Contact() {
  const whatsappUrl = getWhatsAppContactUrl();
  const whatsappLabel = paymentConfig.whatsapp.isConfigured
    ? formatWhatsAppDisplay(paymentConfig.whatsapp.phoneDigits)
    : null;
  return (
    <div className="max-w-5xl mx-auto">
      
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-white mb-4">Fale Conosco</h1>
        <p className="text-light-muted text-lg">
          Pedidos, dúvidas ou sugestões? Estamos aqui!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Contatos Diretos */}
        <div className="glass rounded-3xl p-8 lg:p-12 space-y-8">
          
          <div className="flex items-start gap-5">
            <div className="w-14 h-14 rounded-full bg-[#25D366]/10 flex items-center justify-center text-[#25D366] shrink-0">
              <MessageCircle className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">WhatsApp</h3>
              <p className="text-light-muted mb-2">Para pedidos e atendimento rápido.</p>
              {whatsappUrl && whatsappLabel ? (
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-xl font-bold text-white hover:text-[#25D366] transition-colors">
                  {whatsappLabel}
                </a>
              ) : (
                <p className="text-sm text-light-muted">Configure VITE_WHATSAPP_PHONE no ambiente.</p>
              )}
            </div>
          </div>

          <div className="w-full h-px bg-dark-border"></div>

          <div className="flex items-start gap-5">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <Phone className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">Disk Pizza</h3>
              <p className="text-light-muted mb-2">Para ligar e fazer seu pedido.</p>
              <a href="tel:+551141879175" className="text-xl font-bold text-white hover:text-primary transition-colors">
                (11) 4187-9175
              </a>
            </div>
          </div>




        </div>

        {/* Formulário */}
        <div className="glass rounded-3xl p-8 lg:p-12">
          <h2 className="text-2xl font-bold text-white mb-6">Envie uma mensagem</h2>
          
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-sm font-medium text-light-muted">Nome completo</label>
              <input type="text" placeholder="Seu nome" className="w-full bg-dark border border-dark-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-light-muted">WhatsApp ou Telefone</label>
              <input type="tel" placeholder="(11) 00000-0000" className="w-full bg-dark border border-dark-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-light-muted">Mensagem</label>
              <textarea rows={5} placeholder="Como podemos ajudar?" className="w-full bg-dark border border-dark-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary resize-none transition-colors"></textarea>
            </div>

            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#1ebe57] text-white py-4 px-6 rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Chamar no WhatsApp
              </a>
            ) : null}
          </form>
        </div>

      </div>

    </div>
  );
}
