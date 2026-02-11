
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Icons } from '../constants';
import StarRating from '../components/StarRating';
import { Avaliacao } from '../types';

const MOCK_REVIEWS: Avaliacao[] = [
  {
    id: 1,
    servico_id: 1,
    autor_id: 201,
    nota: 5,
    comentario: "A Clara é de uma sensibilidade incrível. As aulas de piano no condomínio se tornaram o momento preferido da minha semana.",
    created_at: "2024-03-10T10:00:00Z",
    autor: { id: 201, user_id: 'u1', nome_completo: "Renata (Ed. Sibipiruna)", unidade: "Apto 102", bio: null, avatar_url: null, created_at: "" }
  },
  {
    id: 2,
    servico_id: 1,
    autor_id: 202,
    nota: 5,
    comentario: "Pontualidade e método excelente. Recomendo muito para iniciantes.",
    created_at: "2024-03-05T14:30:00Z",
    autor: { id: 202, user_id: 'u2', nome_completo: "André Matos", unidade: "Casa 08", bio: null, avatar_url: null, created_at: "" }
  }
];

const ServiceDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);

  const service = {
    id: Number(id),
    titulo: "Aulas de Piano e Percepção Musical",
    descricao: "Minha proposta é um ensino de música orgânico, focado no prazer de tocar. Utilizo métodos que mesclam a técnica clássica com a liberdade da percepção auditiva.\n\nAtendo exclusivamente moradores do condomínio em horários flexíveis. Podemos realizar as aulas no meu estúdio (Ed. Jequitibá) ou na sua residência.\n\nTraga a música para o seu dia a dia!",
    preco_estimado: "R$ 90,00",
    preco_detalhe: "por sessão de 60min",
    foto_url: "https://images.unsplash.com/photo-1552422535-c45813c61732?auto=format&fit=crop&q=80&w=1200",
    prestador: {
      id: 101,
      nome_completo: "Clara Mendonça",
      unidade: "Ed. Jequitibá, Apto 402",
      bio: "Pianista formada com especialização em musicalização de adultos e crianças. Moradora ativa do condomínio há 4 anos.",
      avatar_url: "https://i.pravatar.cc/150?u=clara",
      rating: 5.0,
      total_avaliacoes: 14
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-entrelaco-mata hover:text-entrelaco-barro mb-10 font-bold transition-all group"
      >
        <Icons.ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        Explorar outros laços
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          <div className="rounded-4xl overflow-hidden shadow-2xl border-4 border-white">
            <img src={service.foto_url} alt={service.titulo} className="w-full aspect-[16/9] object-cover" />
          </div>

          <div className="bg-white p-10 rounded-4xl shadow-xl shadow-slate-100/50">
            <h1 className="text-4xl font-serif italic text-entrelaco-mata mb-6">{service.titulo}</h1>
            <div className="flex flex-wrap items-center gap-6 mb-8">
              <StarRating rating={service.prestador.rating} count={service.prestador.total_avaliacoes} size="md" />
              <div className="w-px h-6 bg-entrelaco-barro/20" />
              <span className="bg-entrelaco-barro/10 text-entrelaco-barro px-4 py-1 rounded-full font-bold text-lg">
                {service.preco_estimado} <span className="text-slate-400 font-medium text-sm ml-1">{service.preco_detalhe}</span>
              </span>
            </div>
            
            <div className="prose prose-entrelaco max-w-none">
              <h3 className="text-2xl font-serif italic text-entrelaco-mata mb-4 underline decoration-entrelaco-ouro decoration-4">Sobre o Serviço</h3>
              <p className="text-entrelaco-noite/70 text-lg whitespace-pre-line leading-loose">
                {service.descricao}
              </p>
            </div>
          </div>

          {/* Avaliações */}
          <div className="bg-white p-10 rounded-4xl shadow-xl shadow-slate-100/50">
            <h3 className="text-2xl font-serif italic text-entrelaco-mata mb-10">O que os vizinhos dizem</h3>
            <div className="space-y-10">
              {MOCK_REVIEWS.map((rev) => (
                <div key={rev.id} className="relative pl-12 border-l-2 border-entrelaco-barro/10">
                  <div className="absolute left-[-11px] top-0 w-5 h-5 bg-entrelaco-barro rounded-full border-4 border-white" />
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-entrelaco-mata/5 flex items-center justify-center text-entrelaco-mata font-bold text-xl border border-entrelaco-mata/10">
                        {rev.autor?.nome_completo?.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-entrelaco-noite text-lg">{rev.autor?.nome_completo}</div>
                        <div className="text-sm text-entrelaco-barro/70 font-medium">{rev.autor?.unidade}</div>
                      </div>
                    </div>
                    <StarRating rating={rev.nota} />
                  </div>
                  <p className="text-entrelaco-noite/60 italic text-lg leading-relaxed">"{rev.comentario}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Prestador Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 space-y-6">
            <div className="bg-entrelaco-mata p-8 rounded-4xl shadow-2xl text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              
              <div className="relative mb-6">
                <img 
                  src={service.prestador.avatar_url} 
                  alt={service.prestador.nome_completo}
                  className="w-32 h-32 rounded-full border-4 border-entrelaco-barro mx-auto shadow-2xl"
                />
                <div className="absolute bottom-1 right-1/2 translate-x-16 bg-entrelaco-ouro text-entrelaco-mata p-2 rounded-full border-2 border-white shadow-lg">
                   <Icons.Knot className="w-4 h-4" />
                </div>
              </div>
              
              <h4 className="text-2xl font-serif italic text-white mb-1">{service.prestador.nome_completo}</h4>
              <p className="text-entrelaco-barro font-bold text-sm mb-6 uppercase tracking-widest">{service.prestador.unidade}</p>
              <p className="text-white/70 text-sm mb-8 leading-relaxed font-light">
                {service.prestador.bio}
              </p>

              <div className="flex flex-col gap-4">
                <button className="w-full py-4 bg-white text-entrelaco-mata font-bold rounded-2xl shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 group">
                  <Icons.Message className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  Iniciar Conversa
                </button>
                <button 
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`w-full py-4 font-bold rounded-2xl border-2 transition-all flex items-center justify-center gap-3 ${
                    isFavorite 
                    ? 'border-entrelaco-barro bg-entrelaco-barro/10 text-entrelaco-barro' 
                    : 'border-white/20 text-white/80 hover:bg-white/5'
                  }`}
                >
                  <Icons.Heart filled={isFavorite} className="w-5 h-5" />
                  {isFavorite ? 'Salvo' : 'Salvar Favorito'}
                </button>
              </div>
            </div>

            <div className="bg-entrelaco-barro/5 p-8 rounded-4xl border border-entrelaco-barro/10">
              <h5 className="font-serif italic text-entrelaco-barro text-xl mb-3 flex items-center gap-2">
                Dica Entrelaço
              </h5>
              <p className="text-entrelaco-noite/60 text-sm leading-relaxed">
                Nossa comunidade se baseia no respeito. Lembre-se de avaliar o vizinho após o serviço para fortalecer os laços de confiança!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetails;
