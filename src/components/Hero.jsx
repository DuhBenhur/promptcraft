import React from 'react';
import { Badge } from './ui/badge';
import { Card } from './ui/card';

const Hero = ({ mode, qualityScore, prodReady, examplesCount }) => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <Card className="p-6 md:p-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold leading-tight">
              Gere prompts completos, <span className="text-amber-500">didáticos</span> e prontos para o trabalho.
            </h2>
            <p className="mt-3 text-zinc-600 dark:text-zinc-300">
              Selecione o papel, técnica de prompting e cenário. O PromptLab monta o prompt com contexto, 
              restrições, formato de saída, critérios de qualidade e exemplos. Inclui análise automática, 
              biblioteca local e glossário com links.
            </p>
            
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge variant="pill">PECRA</Badge>
              <Badge variant="pill">RTF</Badge>
              <Badge variant="pill">CRISPE</Badge>
              <Badge variant="pill">ReAct</Badge>
              <Badge variant="pill">Few‑shot</Badge>
              <Badge variant="pill">Step-by-step</Badge>
            </div>
            
            <div className="mt-6 flex items-center gap-3 text-xs text-zinc-500">
              <span className="kbd">Ctrl</span> + <span className="kbd">Enter</span> para gerar • 
              <span className="kbd">Ctrl</span> + <span className="kbd">Shift</span> + <span className="kbd">C</span> para copiar
            </div>
          </div>
          
          <div className="card p-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-100/60 to-white dark:from-indigo-900/20 dark:to-zinc-900 border border-indigo-200/50 dark:border-indigo-900/30">
                <div className="text-xs text-indigo-600 dark:text-indigo-300 font-semibold">Modo</div>
                <div className="mt-1 font-bold">{mode === 'expert' ? 'Expert' : 'Guiado'}</div>
              </div>
              
              <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-100/60 to-white dark:from-emerald-900/20 dark:to-zinc-900 border border-emerald-200/50 dark:border-emerald-900/30">
                <div className="text-xs text-emerald-600 dark:text-emerald-300 font-semibold">Qualidade</div>
                <div className="mt-1 font-bold">{qualityScore || '–'}</div>
              </div>
              
              <div className="p-3 rounded-xl bg-gradient-to-br from-amber-100/60 to-white dark:from-amber-900/20 dark:to-zinc-900 border border-amber-200/50 dark:border-amber-900/30">
                <div className="text-xs text-amber-600 dark:text-amber-300 font-semibold">Pronto p/ Produção</div>
                <div className="mt-1 font-bold">{prodReady ? 'Sim' : 'Quase lá'}</div>
              </div>
              
              <div className="p-3 rounded-xl bg-gradient-to-br from-pink-100/60 to-white dark:from-pink-900/20 dark:to-zinc-900 border border-pink-200/50 dark:border-pink-900/30">
                <div className="text-xs text-pink-600 dark:text-pink-300 font-semibold">Exemplos</div>
                <div className="mt-1 font-bold">{examplesCount || 0}</div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
};

export default Hero;
