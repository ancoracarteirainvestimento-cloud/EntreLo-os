
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Icons } from '../constants';

const Navbar: React.FC = () => {
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 bg-entrelaco-areia/80 backdrop-blur-xl border-b border-entrelaco-barro/5 px-4 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-entrelaco-barro rounded-2xl flex items-center justify-center shadow-lg shadow-entrelaco-barro/20 transform -rotate-6">
            <Icons.Knot className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-serif italic font-bold text-entrelaco-mata tracking-tight">
            Entre<span className="text-entrelaco-barro">laço</span>
          </span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-entrelaco-noite/70 hover:text-entrelaco-barro font-bold text-sm transition-colors">Descobrir</Link>
          <Link to="/dashboard" className="text-entrelaco-noite/70 hover:text-entrelaco-barro font-bold text-sm transition-colors">Meu Espaço</Link>
          <button 
            onClick={() => navigate('/login')}
            className="px-6 py-2.5 rounded-full bg-entrelaco-mata text-white font-bold text-sm hover:bg-entrelaco-noite transition-all shadow-lg shadow-entrelaco-mata/10"
          >
            Fazer Parte
          </button>
        </div>
        
        <button className="md:hidden text-entrelaco-mata">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
