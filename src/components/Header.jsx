import React from 'react';
import { Sparkles, Menu } from 'lucide-react';
import { Badge } from './ui/badge';

const Header = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-950/70 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-amber-400 to-pink-500 flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <h1 className="font-extrabold text-lg">PromptLab</h1>
          <Badge variant="pill">v1.0</Badge>
        </div>
        
        {/* Navegação desktop */}
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#builder" className="link hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors">
            Gerar
          </a>
          <a href="#analyzer" className="link hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors">
            Analisar
          </a>
          <a href="#library" className="link hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors">
            Biblioteca
          </a>
          <a href="#glossary" className="link hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors">
            Glossário
          </a>
          <a href="#usecases" className="link hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors">
            Casos de uso
          </a>
          <a href="#refs" className="link hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors">
            Referências
          </a>
        </nav>

        {/* Menu mobile */}
        <button className="md:hidden p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors">
          <Menu className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
};

export default Header;
