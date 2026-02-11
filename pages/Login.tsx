
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Icons } from '../constants';

const Login: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-organic-pattern">
      <div className="max-w-md w-full bg-white p-12 rounded-[3rem] shadow-2xl shadow-entrelaco-barro/10 border border-entrelaco-barro/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-entrelaco-gradient" />
        
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-entrelaco-barro rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-entrelaco-barro/20 transform rotate-6 hover:rotate-0 transition-transform duration-500">
            <Icons.Knot className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-serif italic text-entrelaco-mata mb-3">Bem-vindo(a)</h1>
          <p className="text-entrelaco-noite/50 font-medium">Reencontre os laços do seu condomínio</p>
        </div>

        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); navigate('/dashboard'); }}>
          <div className="space-y-1">
            <label className="text-xs font-bold text-entrelaco-mata uppercase tracking-widest ml-1">Email</label>
            <input 
              type="email" 
              placeholder="seu@vizinho.com"
              className="w-full px-6 py-4 bg-entrelaco-areia border border-transparent rounded-2xl focus:ring-4 focus:ring-entrelaco-barro/10 focus:bg-white outline-none transition-all text-entrelaco-noite font-medium"
            />
          </div>
          <div className="space-y-1">
            <div className="flex justify-between items-center px-1">
               <label className="text-xs font-bold text-entrelaco-mata uppercase tracking-widest">Senha</label>
               <button type="button" className="text-[10px] font-bold text-entrelaco-barro uppercase hover:underline">Esqueci</button>
            </div>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full px-6 py-4 bg-entrelaco-areia border border-transparent rounded-2xl focus:ring-4 focus:ring-entrelaco-barro/10 focus:bg-white outline-none transition-all text-entrelaco-noite font-medium"
            />
          </div>

          <button 
            type="submit"
            className="w-full py-5 bg-entrelaco-mata text-white font-bold text-lg rounded-2xl shadow-2xl shadow-entrelaco-mata/20 hover:scale-[1.02] active:scale-95 hover:bg-entrelaco-noite transition-all mt-4"
          >
            Entrar no Entrelaço
          </button>
        </form>

        <div className="mt-12 pt-8 border-t border-entrelaco-barro/5 text-center">
          <p className="text-entrelaco-noite/50 text-sm font-medium">
            Não tem uma conta? <button className="text-entrelaco-barro font-bold hover:underline underline-offset-4 decoration-2">Cadastre seu condomínio</button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
