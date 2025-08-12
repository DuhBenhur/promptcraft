import React from 'react';
import { Card } from './ui/card';
import { ExternalLink } from 'lucide-react';
import { references } from '../data/promptData';

const References = () => {
  return (
    <section id="refs" className="max-w-7xl mx-auto px-4 pb-20">
      <Card className="p-6">
        <h3 className="font-bold text-lg">Referências recomendadas</h3>
        <ul className="mt-3 list-disc pl-5 text-sm space-y-1">
          {references.map((ref, index) => (
            <li key={index}>
              <a 
                href={ref.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="link hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors inline-flex items-center gap-1"
              >
                {ref.title}
                <ExternalLink className="h-3 w-3" />
              </a>
              <span className="text-zinc-500 ml-2">• {ref.description}</span>
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
};

export default References;
