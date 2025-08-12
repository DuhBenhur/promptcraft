import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ArrowLeft, ExternalLink, BookOpen, Video, FileText, Globe, Search, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';

const References = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'Todas', icon: Globe, color: 'text-zinc-400' },
    { id: 'books', name: 'Livros', icon: BookOpen, color: 'text-blue-400' },
    { id: 'courses', name: 'Cursos', icon: Video, color: 'text-green-400' },
    { id: 'papers', name: 'Artigos', icon: FileText, color: 'text-purple-400' },
    { id: 'tools', name: 'Ferramentas', icon: Globe, color: 'text-amber-400' }
  ];

  const references = [
    {
      title: 'Prompt Engineering Guide',
      description: 'Guia oficial da OpenAI sobre engenharia de prompts, incluindo técnicas, exemplos e melhores práticas.',
      url: 'https://platform.openai.com/docs/guides/prompt-engineering',
      category: 'guides',
      type: 'guides',
      difficulty: 'Iniciante',
      tags: ['OpenAI', 'Oficial', 'Técnicas']
    },
    {
      title: 'Learn Prompting',
      description: 'Curso gratuito e abrangente sobre prompt engineering, desde conceitos básicos até técnicas avançadas.',
      url: 'https://learnprompting.org/',
      category: 'courses',
      type: 'courses',
      difficulty: 'Iniciante a Avançado',
      tags: ['Gratuito', 'Interativo', 'Completo']
    },
    {
      title: 'Prompt Engineering Patterns',
      description: 'Coleção de padrões e templates para diferentes tipos de prompts e casos de uso.',
      url: 'https://promptingpatterns.com/',
      category: 'tools',
      type: 'tools',
      difficulty: 'Intermediário',
      tags: ['Padrões', 'Templates', 'Casos de Uso']
    },
    {
      title: 'Anthropic Claude Guide',
      description: 'Documentação oficial da Anthropic sobre como criar prompts eficazes para Claude.',
      url: 'https://docs.anthropic.com/claude/docs',
      category: 'guides',
      type: 'guides',
      difficulty: 'Iniciante',
      tags: ['Claude', 'Oficial', 'Documentação']
    },
    {
      title: 'Prompt Engineering Course - DeepLearning.AI',
      description: 'Curso estruturado sobre prompt engineering ministrado por especialistas da área.',
      url: 'https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/',
      category: 'courses',
      type: 'courses',
      difficulty: 'Intermediário',
      tags: ['Pago', 'Profissional', 'Andrew Ng']
    },
    {
      title: 'Prompt Engineering Research Papers',
      description: 'Coleção de artigos acadêmicos sobre prompt engineering e técnicas relacionadas.',
      url: 'https://arxiv.org/search/?query=prompt+engineering',
      category: 'papers',
      type: 'papers',
      difficulty: 'Avançado',
      tags: ['Acadêmico', 'Pesquisa', 'ArXiv']
    },
    {
      title: 'LangChain Documentation',
      description: 'Framework para desenvolvimento de aplicações com LLMs, incluindo técnicas de prompt engineering.',
      url: 'https://python.langchain.com/docs/get_started/introduction',
      category: 'tools',
      type: 'tools',
      difficulty: 'Intermediário',
      tags: ['Framework', 'Python', 'Desenvolvimento']
    },
    {
      title: 'Prompt Engineering for Developers',
      description: 'Curso prático focado em desenvolvedores que querem integrar LLMs em suas aplicações.',
      url: 'https://www.coursera.org/learn/prompt-engineering',
      category: 'courses',
      type: 'courses',
      difficulty: 'Intermediário',
      tags: ['Coursera', 'Desenvolvedores', 'Prático']
    },
    {
      title: 'Prompt Engineering Best Practices',
      description: 'Artigo da Microsoft sobre melhores práticas para engenharia de prompts em aplicações empresariais.',
      url: 'https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/prompt-engineering',
      category: 'guides',
      type: 'guides',
      difficulty: 'Intermediário',
      tags: ['Microsoft', 'Azure', 'Empresarial']
    },
    {
      title: 'Prompt Engineering Tools & Libraries',
      description: 'Coleção de ferramentas e bibliotecas para auxiliar no desenvolvimento de prompts.',
      url: 'https://github.com/topics/prompt-engineering',
      category: 'tools',
      type: 'tools',
      difficulty: 'Variado',
      tags: ['GitHub', 'Open Source', 'Ferramentas']
    },
    {
      title: 'Advanced Prompt Engineering Techniques',
      description: 'Artigo acadêmico sobre técnicas avançadas de prompt engineering e suas aplicações.',
      url: 'https://arxiv.org/abs/2303.07839',
      category: 'papers',
      type: 'papers',
      difficulty: 'Avançado',
      tags: ['Acadêmico', 'Técnicas Avançadas', 'Pesquisa']
    },
    {
      title: 'Prompt Engineering Community',
      description: 'Comunidade online para discussão e compartilhamento de experiências em prompt engineering.',
      url: 'https://discord.gg/prompt-engineering',
      category: 'community',
      type: 'community',
      difficulty: 'Todos os Níveis',
      tags: ['Comunidade', 'Discord', 'Networking']
    }
  ];

  const filteredReferences = references.filter(reference => {
    const matchesSearch = reference.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reference.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reference.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || reference.type === selectedCategory;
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
              <h1 className="text-2xl font-bold">Referências</h1>
              <p className="text-zinc-400 text-sm">Recursos e materiais recomendados para aprofundar seus conhecimentos</p>
            </div>
            <div className="w-20"></div> {/* Spacer para centralizar */}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Introdução */}
        <Card className="bg-zinc-800 border-zinc-700 mb-8">
          <CardContent className="p-8 text-center">
            <div className="inline-flex p-4 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl mb-4">
              <BookOpen className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-zinc-100 mb-4">
              Biblioteca de Recursos
            </h2>
            <p className="text-zinc-300 max-w-3xl mx-auto">
              Explore nossa curadoria de recursos sobre prompt engineering, incluindo cursos, 
              documentação oficial, ferramentas e artigos acadêmicos. Todos os recursos foram 
              selecionados para ajudar você a se tornar um especialista na área.
            </p>
          </CardContent>
        </Card>

        {/* Filtros */}
        <Card className="bg-zinc-800 border-zinc-700 mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Buscar Recursos
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-zinc-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Buscar por título, descrição ou tags..."
                    className="w-full pl-10 pr-4 py-2 bg-zinc-700 border border-zinc-600 text-zinc-100 placeholder-zinc-400 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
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
                  className="w-full bg-zinc-700 border border-zinc-600 text-zinc-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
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
            const count = references.filter(ref => ref.type === category.id).length;
            return (
              <Card key={category.id} className="bg-zinc-800 border-zinc-700">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-zinc-700 rounded-lg">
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

        {/* Lista de Referências */}
        <div className="space-y-6">
          {filteredReferences.length === 0 ? (
            <Card className="bg-zinc-800 border-zinc-700">
              <CardContent className="p-12 text-center">
                <BookOpen className="h-16 w-16 mx-auto mb-4 text-zinc-600" />
                <h3 className="text-lg font-semibold text-zinc-300 mb-2">
                  Nenhum recurso encontrado
                </h3>
                <p className="text-zinc-400">
                  Tente ajustar os filtros de busca ou categoria.
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredReferences.map((reference, index) => (
              <Card key={index} className="bg-zinc-800 border-zinc-700 hover:border-zinc-600 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-zinc-100">
                          {reference.title}
                        </h3>
                        <span className={`px-2 py-1 bg-zinc-700 text-zinc-300 text-xs rounded-full`}>
                          {categories.find(c => c.id === reference.type)?.name}
                        </span>
                        <span className={`px-2 py-1 bg-zinc-700 text-zinc-300 text-xs rounded-full`}>
                          {reference.difficulty}
                        </span>
                      </div>
                      
                      <p className="text-zinc-400 text-sm mb-3 leading-relaxed">
                        {reference.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 mb-3">
                        {reference.tags.map((tag, tagIndex) => (
                          <span 
                            key={tagIndex}
                            className="px-2 py-1 bg-zinc-700/50 text-zinc-300 text-xs rounded-full border border-zinc-600"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="ml-4">
                      <a
                        href={reference.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white rounded-lg transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Acessar
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* CTA Final */}
        <Card className="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border-emerald-500/20 mt-12">
          <CardContent className="p-8 text-center">
            <h3 className="text-xl font-bold text-zinc-100 mb-4">
              Quer contribuir?
            </h3>
            <p className="text-zinc-300 mb-6">
              Conhece algum recurso valioso que não está listado? Compartilhe conosco!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/tutorial">
                <Button variant="outline" className="border-zinc-600 text-zinc-300 hover:bg-zinc-800">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Ver Tutorial
                </Button>
              </Link>
              <Link to="/gerar">
                <Button className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white border-0">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Aplicar Conhecimento
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default References;
