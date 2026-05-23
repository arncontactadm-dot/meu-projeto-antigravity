
export default function About() {
  return (
    <div className="max-w-6xl mx-auto">
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
        <div className="order-2 lg:order-1">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6 font-serif italic">Sobre a Bom Sabor</h1>
          <div className="w-20 h-1.5 bg-primary mb-8 rounded-full"></div>
          
          <div className="space-y-6 text-light-muted text-lg leading-relaxed">
            <p>
              Desde 2015, a Pizzaria Bom Sabor tem um único propósito: levar a <strong className="text-white">melhor pizza artesanal</strong> para as famílias de Carapicuíba e região.
            </p>
            <p>
              Com 32 sabores únicos no cardápio — do clássico ao especial — cada pizza é preparada com ingredientes selecionados e muito carinho, porque, para nós, <span className="text-secondary font-medium">pizza é paixão.</span>
            </p>
          </div>
        </div>
        
        <div className="order-1 lg:order-2">
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=800&q=80" 
                alt="Forno a Lenha" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decoração offset */}
            <div className="absolute -bottom-6 -left-6 w-48 h-48 rounded-2xl overflow-hidden border-4 border-dark shadow-xl hidden md:block">
              <img 
                src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=400&q=80" 
                alt="Ingredientes Frescos" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="glass rounded-3xl p-10 lg:p-16">
        <h2 className="text-2xl font-bold text-white mb-10 text-center">Nossos Diferenciais</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
              <span className="text-3xl">🍅</span>
            </div>
            <h3 className="font-bold text-white text-xl mb-3">Ingredientes Selecionados</h3>
            <p className="text-light-muted">
              Molho de tomate pelati italiano, farinha premium e laticínios de alta qualidade compõem nossa base perfeita.
            </p>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center text-secondary mb-6">
              <span className="text-3xl">🥖</span>
            </div>
            <h3 className="font-bold text-white text-xl mb-3">Fermentação Natural</h3>
            <p className="text-light-muted">
              Nossa massa descansa por 48 horas antes de ser assada, resultando em leveza, crocância e fácil digestão.
            </p>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-[#fca5a5]/10 flex items-center justify-center text-[#fca5a5] mb-6">
              <span className="text-3xl">🔥</span>
            </div>
            <h3 className="font-bold text-white text-xl mb-3">Forno na Temperatura Certa</h3>
            <p className="text-light-muted">
              Assadas em alta temperatura, garantindo aquelas cobiçadas bolhas tostadas nas bordas e o queijo derretido no ponto.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
