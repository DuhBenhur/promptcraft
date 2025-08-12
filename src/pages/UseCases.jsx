import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ArrowLeft, Lightbulb, Code, BarChart3, FileText, MessageSquare, Globe, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCases } from '../data/promptData';

const UseCases = () => {
  const categories = [
    {
      name: 'Desenvolvimento',
      icon: Code,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20'
    },
    {
      name: 'Análise de Dados',
      icon: BarChart3,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/20'
    },
    {
      name: 'Marketing',
      icon: MessageSquare,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/20'
    },
    {
      name: 'Educação',
      icon: FileText,
      color: 'from-amber-500 to-orange-500',
      bgColor: 'bg-amber-500/10',
      borderColor: 'border-amber-500/20'
    },
    {
      name: 'Negócios',
      icon: Globe,
      color: 'from-indigo-500 to-purple-500',
      bgColor: 'bg-indigo-500/10',
      borderColor: 'border-indigo-500/20'
    },
    {
      name: 'Produtividade',
      icon: Zap,
      color: 'from-red-500 to-pink-500',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/20'
    }
  ];

  const getCategoryForUseCase = (useCase) => {
    // Mapear cenários para categorias
    const scenarioToCategory = {
      'coding': 'Desenvolvimento',
      'data-analysis': 'Análise de Dados',
      'marketing': 'Marketing',
      'education': 'Educação',
      'business': 'Negócios',
      'productivity': 'Produtividade'
    };
    return scenarioToCategory[useCase.scenario] || 'Produtividade';
  };

  const groupedUseCases = categories.map(category => ({
    ...category,
    useCases: useCases.filter(useCase => getCategoryForUseCase(useCase) === category.name)
  }));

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
              <h1 className="text-2xl font-bold">Casos de Uso</h1>
              <p className="text-zinc-400 text-sm">Templates pré-configurados para diferentes cenários</p>
            </div>
            <div className="w-20"></div> {/* Spacer para centralizar */}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Introdução */}
        <Card className="bg-zinc-800 border-zinc-700 mb-8">
          <CardContent className="p-8 text-center">
            <div className="inline-flex p-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl mb-4">
              <Lightbulb className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-zinc-100 mb-4">
              Templates Pronto para Uso
            </h2>
            <p className="text-zinc-300 max-w-2xl mx-auto">
              Explore nossa coleção de casos de uso pré-configurados. Cada template foi 
              cuidadosamente criado para cenários específicos e pode ser personalizado 
              de acordo com suas necessidades.
            </p>
          </CardContent>
        </Card>

        {/* Casos de Uso por Categoria */}
        {groupedUseCases.map((category) => (
          <div key={category.name} className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className={`p-2 rounded-lg ${category.bgColor} ${category.borderColor} border`}>
                <category.icon className={`h-6 w-6 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`} />
              </div>
              <h2 className="text-xl font-bold text-zinc-100">{category.name}</h2>
              <span className="text-sm text-zinc-400">({category.useCases.length} templates)</span>
            </div>

            {category.useCases.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.useCases.map((useCase, index) => (
                  <Card key={index} className="bg-zinc-800 border-zinc-700 hover:border-zinc-600 transition-all duration-300 hover:scale-105">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg text-zinc-100">{useCase.title}</CardTitle>
                      <CardDescription className="text-zinc-400">
                        {useCase.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Variáveis do Cenário */}
                      {useCase.seed && Object.keys(useCase.seed).length > 0 && (
                        <div>
                          <h4 className="text-sm font-medium text-zinc-300 mb-2">Variáveis Configuráveis:</h4>
                          <div className="space-y-2">
                            {Object.entries(useCase.seed).map(([key, value]) => (
                              <div key={key} className="flex justify-between text-xs">
                                <span className="text-zinc-400">{key}:</span>
                                <span className="text-zinc-300 font-mono">{value}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Técnicas Recomendadas */}
                      <div>
                        <h4 className="text-sm font-medium text-zinc-300 mb-2">Técnicas Recomendadas:</h4>
                        <div className="flex flex-wrap gap-1">
                          {useCase.recommendedTechniques?.map((tech, techIndex) => (
                            <span 
                              key={techIndex}
                              className="px-2 py-1 bg-zinc-700 text-zinc-300 text-xs rounded-full"
                            >
                              {tech}
                            </span>
                          )) || (
                            <span className="px-2 py-1 bg-zinc-700 text-zinc-300 text-xs rounded-full">
                              Todas
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Botão de Uso */}
                      <Link to="/gerar" state={{ useCase }}>
                        <Button 
                          className={`w-full bg-gradient-to-r ${category.color} hover:from-opacity-90 hover:to-opacity-90 text-white border-0`}
                        >
                          <Lightbulb className="h-4 w-4 mr-2" />
                          Usar Template
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="bg-zinc-800 border-zinc-700">
                <CardContent className="p-8 text-center text-zinc-400">
                  <category.icon className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Nenhum template disponível para esta categoria ainda.</p>
                </CardContent>
              </Card>
            )}
          </div>
        ))}

        {/* CTA Final */}
        <Card className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-purple-500/20">
          <CardContent className="p-8 text-center">
            <h3 className="text-xl font-bold text-zinc-100 mb-4">
              Não encontrou o que procurava?
            </h3>
            <p className="text-zinc-300 mb-6">
              Crie seu próprio prompt personalizado usando nosso gerador avançado
            </p>
            <Link to="/gerar">
              <Button size="lg" className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0">
                <Zap className="h-5 w-5 mr-2" />
                Criar Prompt Personalizado
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default UseCases;
