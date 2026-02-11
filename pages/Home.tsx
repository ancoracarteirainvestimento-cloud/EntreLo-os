
import React, { useState, useMemo } from 'react';
import { Icons } from '../constants';
import ServiceCard from '../components/ServiceCard';
import { ServicoDestaque } from '../types';
import { useNavigate } from 'react-router-dom';

const MOCK_SERVICES: ServicoDestaque[] = [
  {
    id: 1,
    titulo: "Aulas de Piano e Percepção",
    descricao: "Aulas sensíveis para quem busca a música como refúgio.",
    categoria: 2,
    preco_estimado: "R$ 90/h",
    foto_url: "https://images.unsplash.com/photo-1552422535-c45813c61732?auto=format&fit=crop&q=80&w=800",
    created_at: new Date().toISOString(),
    terceiro: false,
    eu_mesmo: true,
    whatsapp: "11999999999",
    preco_detalhe: "Por hora",
    media_estrelas: 5.0,
    total_avaliacoes: 14,
    prestador_nome: "Clara (Ed. Jequitibá)",
    prestador_avatar: "https://i.pravatar.cc/150?u=clara",
    criado_por: 101
  },
  {
    id: 2,
    titulo: "Carpintaria Criativa & Restauro",
    descricao: "Recuperação de móveis com afeto e técnica.",
    categoria: 1,
    preco_estimado: "Sob Orçamento",
    foto_url: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=800",
    created_at: new Date().toISOString(),
    terceiro: true,
    eu_mesmo: false,
    whatsapp: "11888888888",
    preco_detalhe: "Avaliação gratuita",
    media_estrelas: 4.9,
    total_avaliacoes: 32,
    prestador_nome: "Seu José (Vizinho)",
    prestador_avatar: "https://i.pravatar.cc/150?u=jose",
    criado_por: 102
  },
  {
    id: 3,
    titulo: "Gastronomia Afetiva: Pães",
    descricao: "Fermentação natural e entrega na sua porta.",
    categoria: 3,
    preco_estimado: "R$ 28",
    foto_url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800",
    created_at: new Date().toISOString(),
    terceiro: false,
    eu_mesmo: true,
    whatsapp: "11777777777",
    preco_detalhe: "Unidade G",
    media_estrelas: 5.0,
    total_avaliacoes: 61,
    prestador_nome: "Bia (Bloco das Palmeiras)",
    prestador_avatar: "https://i.pravatar.cc/150?u=bia",
    criado_por: 103
  },
  {
    id: 4,
    titulo: "Cuidado & Passeio Pet",
    descricao: "Passeios educativos para vizinhos de quatro patas.",
    categoria: 4,
    preco_estimado: "R$ 40/passeio",
    foto_url: "https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&q=80&w=800",
    created_at: new Date().toISOString(),
    terceiro: false,
    eu_mesmo: true,
    whatsapp: "11666666666",
    preco_detalhe: "45 minutos",
    media_estrelas: 4.8,
    total_avaliacoes: 22,
    prestador_nome: "Lucas (Casa 12)",
    prestador_avatar: "https://i.pravatar.cc/150?u=lucas",
    criado_por: 104
  }
];

const CATEGORIES = ["Todos", "Artesanal", "Bem-estar", "Aulas", "Reparos", "Pets"];

const CATEGORY_MAP: Record<string, number> = {
  "Reparos": 1,
  "Aulas": 2,
  "Artesanal": 3,
  "Pets": 4,
  "Bem-estar": 5
};

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredServices = useMemo(() => {
    let services = MOCK_SERVICES;

    // Filter by Category
    if (activeCategory !== "Todos") {
      const targetId = CATEGORY_MAP[activeCategory];
      services = services.filter(s => s.categoria === targetId);
    }

    // Filter by Search Query
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      services = services.filter(s => 
        s.titulo.toLowerCase().includes(query) || 
        s.descricao.toLowerCase().includes(query) ||
        s.prestador_nome.toLowerCase().includes(query)
      );
    }

    return services;
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen pb-24">
      {/* Hero Section - Estilo Manifesto */}
      <section className="relative pt-20 pb-32 px-4 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-entrelaco-barro/5 rounded-bl-[200px] -z-10" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-entrelaco-barro/10 rounded-full text-entrelaco-barro font-bold text-xs uppercase tracking-widest mb-6">
              <span className="w-2 h-2 bg-entrelaco-barro rounded-full animate-pulse" />
              Conexões que geram valor
            </div>
            <h1 className="text-5xl md:text-7xl font-serif italic text-entrelaco-mata mb-8 leading-tight">
              A confiança que <span className="text-entrelaco-barro underline decoration-entrelaco-barro/30 underline-offset-8">entrelaça</span> vizinhos e serviços.
            </h1>
            <p className="text-entrelaco-noite/70 text-lg md:text-xl mb-12 max-w-xl leading-relaxed">
              Descubra talentos escondidos no seu condomínio e contrate com a segurança de quem mora ao seu lado.
            </p>
            
            <div className="relative group max-w-lg mb-12">
              <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                <Icons.Search className="h-6 w-6 text-entrelaco-barro/40 group-focus-within:text-entrelaco-barro transition-colors" />
              </div>
              <input 
                type="text" 
                placeholder="O que você precisa hoje?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-16 pr-8 py-6 bg-white border border-entrelaco-barro/10 rounded-4xl shadow-2xl shadow-entrelaco-barro/5 text-lg focus:ring-4 focus:ring-entrelaco-barro/5 transition-all outline-none text-entrelaco-noite placeholder:text-slate-300"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2.5 rounded-full font-bold text-sm transition-all ${
                    activeCategory === cat 
                      ? 'bg-entrelaco-barro text-white shadow-xl shadow-entrelaco-barro/20 scale-105' 
                      : 'bg-white text-entrelaco-noite/50 border border-entrelaco-barro/5 hover:border-entrelaco-barro/20'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden lg:block relative">
             <div className="absolute -top-10 -right-10 w-64 h-64 bg-entrelaco-ouro/20 rounded-full blur-3xl opacity-50" />
             <div className="relative z-10 grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                   <img src="https://images.unsplash.com/photo-1544648397-72fc8f9d8721?auto=format&fit=crop&q=80&w=400" className="rounded-4xl shadow-2xl transform hover:rotate-2 transition-transform" alt="Vizinho" />
                   <img src="https://images.unsplash.com/photo-1590650516494-2c8e4a4460fa?auto=format&fit=crop&q=80&w=400" className="rounded-4xl shadow-2xl" alt="Serviço" />
                </div>
                <div className="space-y-4">
                   <img src="https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&q=80&w=400" className="rounded-4xl shadow-2xl" alt="Comunidade" />
                   <div className="bg-entrelaco-mata p-8 rounded-4xl text-white shadow-2xl">
                      <Icons.Knot className="w-12 h-12 mb-4 text-entrelaco-barro" />
                      <h4 className="text-2xl font-serif italic mb-2">Comunidade Viva</h4>
                      <p className="text-sm text-white/70">Mais que um serviço, uma troca de histórias.</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Grid de Serviços */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-12 gap-4">
          <div>
            <h2 className="text-3xl font-serif italic text-entrelaco-mata">
              {activeCategory === "Todos" ? "Indicações de Confiança" : `Serviços em ${activeCategory}`}
            </h2>
            <p className="text-entrelaco-noite/50 font-medium">Os vizinhos mais bem avaliados desta semana</p>
          </div>
          <button className="text-entrelaco-barro font-bold text-sm hover:underline underline-offset-4 decoration-2">
            Ver todos os serviços →
          </button>
        </div>

        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredServices.map(service => (
              <ServiceCard key={service.id} servico={service} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center bg-white rounded-4xl border border-dashed border-entrelaco-barro/20">
            <div className="w-16 h-16 bg-entrelaco-areia rounded-full flex items-center justify-center mx-auto mb-4 text-entrelaco-barro/30">
              <Icons.Search className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-serif italic text-entrelaco-mata">Nenhum serviço encontrado</h3>
            <p className="text-entrelaco-noite/50">Tente ajustar seus filtros ou busca.</p>
          </div>
        )}
      </section>

      {/* FAB Mobile */}
      <button 
        onClick={() => navigate('/dashboard')}
        className="fixed bottom-8 right-8 w-16 h-16 bg-entrelaco-barro rounded-full shadow-2xl flex items-center justify-center text-white md:hidden hover:scale-110 active:scale-95 transition-transform z-50 border-4 border-white"
      >
        <Icons.Plus className="w-8 h-8" />
      </button>
    </div>
  );
};

export default Home;
