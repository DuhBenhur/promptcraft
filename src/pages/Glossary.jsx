import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ArrowLeft, BookOpen, Search, Hash, Zap, Target, Brain, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const Glossary = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'Todas', icon: Hash, color: 'text-zinc-400' },
    { id: 'techniques', name: 'Técnicas', icon: Zap, color: 'text-blue-400' },
    { id: 'concepts', name: 'Conceitos', icon: Brain, color: 'text-green-400' },
    { id: 'quality', name: 'Qualidade', icon: Target, color: 'text-purple-400' },
    { id: 'safety', name: 'Segurança', icon: Shield, color: 'text-red-400' }
  ];

  const terms = [
    {
      term: 'Prompt Engineering',
      definition: 'A arte e ciência de criar instruções claras e eficazes para modelos de IA, visando obter respostas de alta qualidade e relevantes.',
      category: 'concepts',
      examples: ['Criar prompts para ChatGPT', 'Otimizar instruções para Claude', 'Desenvolver templates para IA']
    },
    {
      term: 'PECRA',
      definition: 'Framework estruturado para prompts: Propósito, Expectativa, Contexto, Requisição e Ação. Ideal para tarefas complexas que requerem planejamento.',
      category: 'techniques',
      examples: ['Planejamento de projetos', 'Análise de problemas complexos', 'Desenvolvimento de estratégias']
    },
    {
      term: 'RTF',
      definition: 'Abordagem simples e direta: Role (papel), Task (tarefa) e Format (formato). Perfeito para tarefas específicas com formato de saída definido.',
      category: 'techniques',
      examples: ['Geração de relatórios', 'Criação de conteúdo específico', 'Conversão de formatos']
    },
    {
      term: 'CRISPE',
      definition: 'Framework holístico: Capacity, Role, Insight, Steps, Persona e Evaluation. Abordagem completa para projetos que requerem expertise.',
      category: 'techniques',
      examples: ['Consultoria especializada', 'Desenvolvimento de metodologias', 'Análise estratégica']
    },
    {
      term: 'ReAct',
      definition: 'Metodologia iterativa: Raciocinar, Agir e Observar. Ideal para resolução de problemas complexos que requerem múltiplas iterações.',
      category: 'techniques',
      examples: ['Debugging de código', 'Resolução de problemas técnicos', 'Investigação de incidentes']
    },
    {
      term: 'Few-shot Learning',
      definition: 'Técnica que fornece exemplos específicos no prompt para guiar o modelo sobre o formato e estilo de resposta desejado.',
      category: 'techniques',
      examples: ['Templates de email', 'Formatação de documentos', 'Padrões de resposta']
    },
    {
      term: 'Chain of Thought',
      definition: 'Método que solicita ao modelo para mostrar seu processo de raciocínio passo a passo, melhorando a qualidade e transparência das respostas.',
      category: 'techniques',
      examples: ['Resolução de problemas matemáticos', 'Análise lógica', 'Tomada de decisões']
    },
    {
      term: 'Guardrails',
      definition: 'Restrições e regras definidas no prompt para garantir que a IA siga diretrizes específicas e evite comportamentos indesejados.',
      category: 'safety',
      examples: ['Limitação de conteúdo', 'Diretrizes éticas', 'Restrições de formato']
    },
    {
      term: 'Hallucination',
      definition: 'Fenômeno onde a IA gera informações incorretas ou inventadas, não baseadas em dados reais ou treinamento.',
      category: 'quality',
      examples: ['Fatos incorretos', 'Citações inventadas', 'Informações desatualizadas']
    },
    {
      term: 'Context Window',
      definition: 'Quantidade de texto que o modelo pode processar em uma única interação, incluindo o prompt e a resposta.',
      category: 'concepts',
      examples: ['Limitação de caracteres', 'Gerenciamento de memória', 'Otimização de prompts']
    },
    {
      term: 'Temperature',
      definition: 'Parâmetro que controla a criatividade e aleatoriedade das respostas da IA. Valores baixos são mais determinísticos, altos mais criativos.',
      category: 'concepts',
      examples: ['Respostas consistentes', 'Criatividade controlada', 'Variabilidade de saída']
    },
    {
      term: 'Token',
      definition: 'Unidade básica de processamento de texto para modelos de IA, que pode ser uma palavra, parte de palavra ou caractere.',
      category: 'concepts',
      examples: ['Contagem de palavras', 'Limitação de entrada', 'Otimização de custos']
    },
    {
      term: 'Zero-shot',
      definition: 'Capacidade da IA de executar uma tarefa sem exemplos prévios, baseando-se apenas na descrição da tarefa.',
      category: 'concepts',
      examples: ['Tarefas novas', 'Adaptação rápida', 'Flexibilidade de uso']
    },
    {
      term: 'Prompt Injection',
      definition: 'Técnica de manipulação onde usuários tentam fazer com que a IA ignore suas instruções originais e siga comandos maliciosos.',
      category: 'safety',
      examples: ['Bypass de restrições', 'Manipulação de comportamento', 'Ataques de segurança']
    },
    {
      term: 'Bias',
      definition: 'Tendências sistemáticas nos modelos de IA que podem refletir preconceitos presentes nos dados de treinamento.',
      category: 'quality',
      examples: ['Preconceitos culturais', 'Vieses de gênero', 'Tendências políticas']
    }
  ];

  const filteredTerms = terms.filter(term => {
    const matchesSearch = term.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         term.definition.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || term.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100">
      {/* Header */}
      <div className="bg-zinc-800 border-b border-zinc-700">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 text-zinc-300 hover:text-white transition-colors">
              <ArrowLeft className="h-5 w-5" />
              Voltar ao Início
            </Link>
            <div className="text-center">
              <h1 className="text-2xl font-bold">Glossário</h1>
              <p className="text-zinc-400 text-sm">Conheça os termos fundamentais de prompt engineering</p>
            </div>
            <div className="w-20"></div> {/* Spacer para centralizar */}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Introdução */}
        <Card className="bg-zinc-800 border-zinc-700 mb-8">
          <CardContent className="p-8 text-center">
            <div className="inline-flex p-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl mb-4">
              <BookOpen className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-zinc-100 mb-4">
              Dicionário de Prompt Engineering
            </h2>
            <p className="text-zinc-300 max-w-3xl mx-auto">
              Explore nossa coleção completa de termos, técnicas e conceitos relacionados à 
              engenharia de prompts. Cada definição inclui exemplos práticos para facilitar 
              o entendimento e aplicação.
            </p>
          </CardContent>
        </Card>

        {/* Filtros */}
        <Card className="bg-zinc-800 border-zinc-700 mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Buscar Termos
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-zinc-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Buscar por termo ou definição..."
                    className="w-full pl-10 pr-4 py-2 bg-zinc-700 border border-zinc-600 text-zinc-100 placeholder-zinc-400 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div className="md:w-48">
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Categoria
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-zinc-700 border border-zinc-600 text-zinc-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Estatísticas */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {categories.slice(1).map(category => {
            const count = terms.filter(term => term.category === category.id).length;
            return (
              <Card key={category.id} className="bg-zinc-800 border-zinc-700">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 bg-zinc-700 rounded-lg`}>
                      <category.icon className={`h-6 w-6 ${category.color}`} />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-zinc-100">{count}</div>
                      <div className="text-sm text-zinc-400">{category.name}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Lista de Termos */}
        <div className="space-y-6">
          {filteredTerms.length === 0 ? (
            <Card className="bg-zinc-800 border-zinc-700">
              <CardContent className="p-12 text-center">
                <BookOpen className="h-16 w-16 mx-auto mb-4 text-zinc-600" />
                <h3 className="text-lg font-semibold text-zinc-300 mb-2">
                  Nenhum termo encontrado
                </h3>
                <p className="text-zinc-400">
                  Tente ajustar os filtros de busca ou categoria.
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredTerms.map((term, index) => (
              <Card key={index} className="bg-zinc-800 border-zinc-700 hover:border-zinc-600 transition-colors">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-zinc-100">{term.term}</h3>
                      <span className={`px-2 py-1 bg-zinc-700 text-zinc-300 text-xs rounded-full`}>
                        {categories.find(c => c.id === term.category)?.name}
                      </span>
                    </div>
                    <p className="text-zinc-300 leading-relaxed">
                      {term.definition}
                    </p>
                  </div>
                  
                  {term.examples && (
                    <div>
                      <h4 className="text-sm font-medium text-zinc-300 mb-2">Exemplos de Uso:</h4>
                      <ul className="space-y-1">
                        {term.examples.map((example, exampleIndex) => (
                          <li key={exampleIndex} className="text-sm text-zinc-400 flex items-start gap-2">
                            <span className="text-blue-400 mt-1">•</span>
                            {example}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* CTA Final */}
        <Card className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border-blue-500/20 mt-12">
          <CardContent className="p-8 text-center">
            <h3 className="text-xl font-bold text-zinc-100 mb-4">
              Quer aprender mais?
            </h3>
            <p className="text-zinc-300 mb-6">
              Aplique esses conceitos criando prompts profissionais com nosso gerador
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/tutorial">
                <Button variant="outline" className="border-zinc-600 text-zinc-300 hover:bg-zinc-800">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Ver Tutorial
                </Button>
              </Link>
              <Link to="/gerar">
                <Button className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white border-0">
                  <Zap className="h-4 w-4 mr-2" />
                  Criar Prompt
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Glossary;
