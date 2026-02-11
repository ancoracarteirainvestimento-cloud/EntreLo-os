
import React from 'react';
import { Link } from 'react-router-dom';
import { ServicoDestaque } from '../types';
import StarRating from './StarRating';

interface ServiceCardProps {
  servico: ServicoDestaque;
}

const getCategoryName = (id: number) => {
  const categories: Record<number, string> = {
    1: 'Reparos',
    2: 'Aulas',
    3: 'Artesanal',
    4: 'Pets',
    5: 'Bem-estar'
  };
  return categories[id] || 'Geral';
};

const ServiceCard: React.FC<ServiceCardProps> = ({ servico }) => {
  return (
    <Link 
      to={`/servico/${servico.id}`}
      className="group bg-white rounded-4xl shadow-xl shadow-slate-200/50 border border-white p-2 overflow-hidden hover:-translate-y-2 transition-all duration-500"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl mb-4">
        <img 
          src={servico.foto_url || `https://picsum.photos/seed/${servico.id}/800/600`} 
          alt={servico.titulo}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-entrelaco-mata uppercase tracking-widest">
          {getCategoryName(servico.categoria)}
        </div>
      </div>
      
      <div className="px-3 pb-4">
        <div className="flex items-center gap-2 mb-3">
          <div className="relative">
            <img 
              src={servico.prestador_avatar || `https://i.pravatar.cc/150?u=${servico.prestador_nome}`} 
              alt={servico.prestador_nome}
              className="w-10 h-10 rounded-full ring-2 ring-entrelaco-barro/20"
            />
            <div className="absolute -bottom-1 -right-1 bg-entrelaco-barro text-white w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
              <svg className="w-2 h-2" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/></svg>
            </div>
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-xs font-bold text-entrelaco-noite truncate">
              {servico.prestador_nome}
            </span>
            <span className="text-[10px] text-entrelaco-barro/70 font-medium">Selo de Confiança</span>
          </div>
        </div>
        
        <h3 className="font-serif text-xl text-entrelaco-noite mb-2 line-clamp-1 group-hover:text-entrelaco-barro transition-colors italic">
          {servico.titulo}
        </h3>
        
        <div className="flex justify-between items-center mt-4">
          <StarRating rating={servico.media_estrelas} count={servico.total_avaliacoes} />
          <span className="bg-entrelaco-areia px-3 py-1 rounded-full text-entrelaco-mata font-bold text-xs">
            {servico.preco_estimado || 'A Combinar'}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ServiceCard;
