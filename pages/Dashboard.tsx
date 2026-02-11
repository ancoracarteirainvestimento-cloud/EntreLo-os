
import React, { useState } from 'react';
import { Icons } from '../constants';
import { Servico } from '../types';

const MOCK_MY_SERVICES: Servico[] = [
  {
    id: 1,
    titulo: "Aulas de Piano para Iniciantes",
    descricao: "Aulas personalizadas para todas as idades.",
    categoria: 2,
    preco_estimado: "R$ 80/h",
    foto_url: "https://images.unsplash.com/photo-1520529986991-d4c3093229e5?auto=format&fit=crop&q=80&w=800",
    created_at: new Date().toISOString(),
    terceiro: false,
    eu_mesmo: true,
    whatsapp: "11999999999",
    preco_detalhe: "Por hora",
    criado_por: 101
  }
];

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'ads' | 'favorites' | 'messages'>('ads');

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <aside className="w-full md:w-64 space-y-2">
          <button 
            onClick={() => setActiveTab('ads')}
            className={`w-full text-left px-6 py-4 rounded-xl font-bold flex items-center gap-3 transition-all ${
              activeTab === 'ads' ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Icons.Star className={`w-5 h-5 ${activeTab === 'ads' ? 'text-white' : 'text-slate-400'}`} />
            Meus Anúncios
          </button>
          <button 
            onClick={() => setActiveTab('favorites')}
            className={`w-full text-left px-6 py-4 rounded-xl font-bold flex items-center gap-3 transition-all ${
              activeTab === 'favorites' ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Icons.Heart filled={activeTab === 'favorites'} className={`w-5 h-5 ${activeTab === 'favorites' ? 'text-white' : 'text-slate-400'}`} />
            Favoritos
          </button>
          <button 
            onClick={() => setActiveTab('messages')}
            className={`w-full text-left px-6 py-4 rounded-xl font-bold flex items-center gap-3 transition-all ${
              activeTab === 'messages' ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Icons.Message className={`w-5 h-5 ${activeTab === 'messages' ? 'text-white' : 'text-slate-400'}`} />
            Mensagens
          </button>
        </aside>

        {/* Content Area */}
        <main className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          {activeTab === 'ads' && (
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-slate-800">Meus Anúncios</h2>
                <button className="px-6 py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all flex items-center gap-2">
                  <Icons.Plus className="w-5 h-5" />
                  Novo Anúncio
                </button>
              </div>

              {MOCK_MY_SERVICES.length > 0 ? (
                <div className="space-y-4">
                  {MOCK_MY_SERVICES.map(service => (
                    <div key={service.id} className="flex flex-col sm:flex-row items-center gap-6 p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
                      <img src={service.foto_url!} className="w-24 h-24 rounded-lg object-cover" alt={service.titulo} />
                      <div className="flex-1">
                        <h3 className="font-bold text-slate-800 text-lg">{service.titulo}</h3>
                        <p className="text-slate-500 text-sm line-clamp-1">{service.descricao}</p>
                        <div className="mt-2 text-emerald-600 font-bold">{service.preco_estimado}</div>
                      </div>
                      <div className="flex gap-2 w-full sm:w-auto">
                        <button className="flex-1 sm:flex-none px-4 py-2 border border-slate-200 rounded-lg text-slate-600 font-semibold hover:bg-white">Editar</button>
                        <button className="flex-1 sm:flex-none px-4 py-2 border border-red-100 rounded-lg text-red-500 font-semibold hover:bg-red-50">Excluir</button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                    <Icons.Star className="w-10 h-10" />
                  </div>
                  <p className="text-slate-500">Você ainda não anunciou nenhum serviço.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'messages' && (
            <div className="flex h-[600px]">
              {/* WhatsApp Web Style Interface */}
              <div className="w-1/3 border-r border-slate-100 flex flex-col">
                <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-slate-800">Mensagens</div>
                <div className="overflow-y-auto flex-1">
                  {[1, 2, 3].map(i => (
                    <div key={i} className={`p-4 flex items-center gap-3 cursor-pointer hover:bg-slate-50 transition-colors ${i === 1 ? 'bg-emerald-50' : ''}`}>
                      <img src={`https://i.pravatar.cc/150?u=${i}`} className="w-12 h-12 rounded-full" alt="User" />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-baseline">
                          <span className="font-bold text-slate-800 truncate">Vizinho {i}</span>
                          <span className="text-[10px] text-slate-400">14:20</span>
                        </div>
                        <p className="text-xs text-slate-500 truncate">Olá, gostaria de saber sobre as aulas...</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-1 flex flex-col bg-slate-50">
                <div className="p-4 bg-white border-b border-slate-100 flex items-center gap-3">
                   <img src={`https://i.pravatar.cc/150?u=1`} className="w-10 h-10 rounded-full" alt="User" />
                   <div>
                    <div className="font-bold text-slate-800">Vizinho 1</div>
                    <div className="text-xs text-emerald-500 font-medium">Online agora</div>
                   </div>
                </div>
                <div className="flex-1 p-6 overflow-y-auto space-y-4">
                  <div className="flex justify-end">
                    <div className="bg-emerald-600 text-white p-3 rounded-2xl rounded-tr-none max-w-xs text-sm shadow-sm">
                      Olá! Vi que você se interessou pelas aulas de piano. Como posso ajudar?
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="bg-white text-slate-700 p-3 rounded-2xl rounded-tl-none max-w-xs text-sm shadow-sm border border-slate-100">
                      Olá, Ana! Gostaria de saber se você atende aos sábados também.
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-white border-t border-slate-100">
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Digite sua mensagem..." 
                      className="flex-1 bg-slate-100 border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-200 transition-all"
                    />
                    <button className="p-3 bg-emerald-600 text-white rounded-xl shadow-lg hover:bg-emerald-700 transition-all">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'favorites' && (
             <div className="p-8 text-center py-20">
                <h2 className="text-2xl font-bold text-slate-800 mb-8 text-left">Meus Favoritos</h2>
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                  <Icons.Heart className="w-10 h-10" />
                </div>
                <p className="text-slate-500">Você ainda não favoritou nenhum serviço.</p>
             </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
