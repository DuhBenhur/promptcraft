import React from 'react';
import { Card } from './ui/card';

const Glossary = () => {
  return (
    <section id="glossary" className="max-w-7xl mx-auto px-4 pb-10">
      <Card className="p-6">
        <h3 className="font-bold text-lg">Glossário essencial</h3>
        <div className="grid md:grid-cols-2 gap-6 mt-4 text-sm leading-relaxed">
          <div>
            <p><strong>PECRA</strong>: Propósito, Expectativa, Contexto, Requisição, Ação. Estrutura robusta para tarefas complexas.</p>
            <p className="mt-2"><strong>RTF</strong>: Role, Task, Format. Bom ponto de partida para atividades objetivas.</p>
            <p className="mt-2"><strong>CRISPE</strong>: Capacity, Role, Insight, Steps, Persona, Evaluation.</p>
            <p className="mt-2"><strong>ReAct</strong>: Raciocínio + Ação. Explore/avalie antes de executar ações (útil para ferramentas).</p>
            <p className="mt-2"><strong>Few‑shot</strong>: forneça exemplos de entrada→saída para guiar estilo/estrutura.</p>
            <p className="mt-2"><strong>Chain‑of‑Thought</strong>: peça passos explícitos para problemas difíceis (quando apropriado).</p>
            <p className="mt-2"><strong>RAG</strong>: Recuperar + Gerar. Insira contexto de fontes confiáveis e peça citações.</p>
          </div>
          <div>
            <p><strong>Delimitadores</strong>: use blocos marcados (```contexto```), listas numeradas e seções nomeadas.</p>
            <p className="mt-2"><strong>Guardrails</strong>: "não invente", "cite fontes", "peça esclarecimentos", "respeite privacidade".</p>
            <p className="mt-2"><strong>Aderência ao formato</strong>: peça <em>JSON Schema</em> ou seções fixas para facilitar avaliação.</p>
            <p className="mt-2"><strong>Critérios de sucesso</strong>: defina métricas/qualidade esperada (ex.: precisão, cobertura, tempo).</p>
            <p className="mt-2"><strong>Metaprompt</strong>: peça ao modelo que avalie a própria resposta e proponha melhorias.</p>
            <p className="mt-2"><strong>Iteração</strong>: rode, revise e itere. Pequenas melhorias acumulam grandes ganhos.</p>
          </div>
        </div>
      </Card>
    </section>
  );
};

export default Glossary;
