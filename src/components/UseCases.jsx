import React from 'react';
import { Card } from './ui/card';
import { useCases, scenarios } from '../data/promptData';

const UseCases = ({ onFillUseCase }) => {
  return (
    <section id="usecases" className="max-w-7xl mx-auto px-4 pb-14">
      <Card className="p-6">
        <h3 className="font-bold text-lg">Casos de uso (clique para preencher)</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          {useCases.map((useCase) => {
            const scenario = scenarios[useCase.scenario];
            return (
              <button
                key={useCase.id}
                onClick={() => onFillUseCase(useCase)}
                className="p-4 text-left rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-amber-400 hover:shadow transition-all hover:scale-[1.02]"
              >
                <div className="font-semibold">{useCase.title}</div>
                <div className="text-xs text-zinc-500 mt-1 flex items-center gap-2">
                  <span>{scenario.icon}</span>
                  {scenario.title}
                </div>
              </button>
            );
          })}
        </div>
      </Card>
    </section>
  );
};

export default UseCases;
