import { Star, MessageSquare } from 'lucide-react';

const REVIEWS = [
  { id: 1, name: 'Juliana M.', date: 'Há 2 dias', avatar: 'https://i.pravatar.cc/150?u=1', rating: 5, text: '"Melhor pizza da região! Massa perfeita e ingredientes de qualidade. Chegou super rápida e bem quente."' },
  { id: 2, name: 'Carlos A.', date: 'Há 1 semana', avatar: 'https://i.pravatar.cc/150?u=2', rating: 5, text: '"Chegou quentinha e muito saborosa. Super recomendo a de Calabresa Especial, a borda de cheddar é um espetáculo à parte."' },
  { id: 3, name: 'Mariana S.', date: 'Há 2 semanas', avatar: 'https://i.pravatar.cc/150?u=3', rating: 4, text: '"Atendimento rápido e pizza deliciosa. Já virei cliente! O entregador foi super educado também."' },
  { id: 4, name: 'Roberto F.', date: 'Há 1 mês', avatar: 'https://i.pravatar.cc/150?u=4', rating: 5, text: '"Sempre peço a de 4 queijos, é imbatível. A massa de fermentação natural faz toda a diferença."' },
  { id: 5, name: 'Camila T.', date: 'Há 1 mês', avatar: 'https://i.pravatar.cc/150?u=5', rating: 5, text: '"Pedi a doce de chocolate com morango para sobremesa... sem palavras. Muito recheio e morangos fresquinhos."' },
  { id: 6, name: 'Fernando L.', date: 'Há 2 meses', avatar: 'https://i.pravatar.cc/150?u=6', rating: 4, text: '"Ótima pizza! Só o aplicativo que deu uma leve travada no meu celular antigo, mas o pedido chegou certinho e muito bom."' },
];

export default function ReviewsList() {
  return (
    <div className="max-w-5xl mx-auto">
      
      {/* Header Avaliações */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-white mb-4 flex items-center gap-3">
            <span className="w-1.5 h-8 bg-primary rounded-full"></span>
            Avaliações de Clientes
          </h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center text-secondary">
              <Star className="w-6 h-6" fill="currentColor" />
              <Star className="w-6 h-6" fill="currentColor" />
              <Star className="w-6 h-6" fill="currentColor" />
              <Star className="w-6 h-6" fill="currentColor" />
              <Star className="w-6 h-6" fill="currentColor" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-white">4.8</span>
              <span className="text-secondary font-bold text-lg">/5</span>
              <span className="text-sm text-light-muted ml-1">(de 1.248 avaliações)</span>
            </div>
          </div>
        </div>

        <button className="bg-dark-card border border-dark-border hover:bg-dark-border text-white px-6 py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-colors">
          <MessageSquare className="w-5 h-5" />
          Deixar avaliação
        </button>
      </div>

      {/* Grid de Avaliações */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {REVIEWS.map(review => (
          <div key={review.id} className="glass rounded-2xl p-6 flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <img src={review.avatar} alt={review.name} className="w-10 h-10 rounded-full object-cover border border-dark-border" />
                <div>
                  <h3 className="font-bold text-white text-sm">{review.name}</h3>
                  <span className="text-xs text-light-muted">{review.date}</span>
                </div>
              </div>
              <div className="flex items-center text-secondary">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-3.5 h-3.5 ${i < review.rating ? 'fill-secondary' : 'text-dark-border'}`} />
                ))}
              </div>
            </div>
            <p className="text-light-muted text-sm leading-relaxed italic flex-1">
              {review.text}
            </p>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="mt-10 flex justify-center">
        <button className="text-primary hover:text-primary-light font-medium flex items-center gap-2 transition-colors">
          Ver todas as avaliações
        </button>
      </div>

    </div>
  );
}
