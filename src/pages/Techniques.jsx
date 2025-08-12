import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { 
  ArrowLeft, 
  Lightbulb, 
  BookOpen, 
  TrendingUp, 
  Users, 
  Target,
  FileText,
  ExternalLink
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { techniques } from '../data/promptData';

const Techniques = () => {
  const [selectedTechnique, setSelectedTechnique] = useState(null);

  const handleTechniqueClick = (techniqueKey) => {
    setSelectedTechnique(techniqueKey);
  };

  const handleBackToList = () => {
    setSelectedTechnique(null);
  };

  if (selectedTechnique) {
    const technique = techniques[selectedTechnique];
    const scientific = technique.scientific;

    return (
      <div className="min-h-screen bg-zinc-900 text-zinc-100">
        {/* Header */}
        <div className="bg-zinc-800 border-b border-zinc-700">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <Button
                onClick={handleBackToList}
                variant="ghost"
                className="text-zinc-300 hover:text-white"
              >
                <ArrowLeft className="h-5 w-5 mr-2" />
                Voltar às Técnicas
              </Button>
              <div className="text-center">
                <h1 className="text-2xl font-bold">{technique.name}</h1>
                <p className="text-zinc-400 text-sm">Técnica Científica de Engenharia de Prompts</p>
              </div>
              <div className="w-20"></div>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Coluna esquerda: Informações da Técnica */}
            <div className="lg:col-span-2 space-y-6">
              {/* Cabeçalho da Técnica */}
              <Card className="bg-zinc-800 border-zinc-700">
                <CardHeader className="text-center pb-6">
                  <div className="inline-flex p-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl mb-4">
                    <Lightbulb className="h-12 w-12 text-white" />
                  </div>
                  <CardTitle className="text-3xl text-zinc-100 mb-2">
                    {technique.name}
                  </CardTitle>
                  <CardDescription className="text-xl text-zinc-300">
                    {technique.description}
                  </CardDescription>
                </CardHeader>
              </Card>

              {/* Informações Científicas */}
              <Card className="bg-zinc-800 border-zinc-700">
                <CardHeader>
                  <CardTitle className="text-xl text-zinc-100 flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Pesquisa Científica
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-zinc-700/50 p-4 rounded-lg">
                    <h4 className="font-semibold text-zinc-100 mb-2">Artigo de Referência</h4>
                    <p className="text-zinc-300">{scientific.paper}</p>
                    <p className="text-zinc-400 text-sm">Autores: {scientific.authors}</p>
                  </div>
                  
                  <div className="bg-zinc-700/50 p-4 rounded-lg">
                    <h4 className="font-semibold text-zinc-100 mb-2">Descrição Científica</h4>
                    <p className="text-zinc-300">{scientific.description}</p>
                  </div>

                  <div className="bg-zinc-700/50 p-4 rounded-lg">
                    <h4 className="font-semibold text-zinc-100 mb-2">Casos de Uso Recomendados</h4>
                    <p className="text-zinc-300">{scientific.useCase}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Scaffold da Técnica */}
              <Card className="bg-zinc-800 border-zinc-700">
                <CardHeader>
                  <CardTitle className="text-xl text-zinc-100 flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Estrutura da Técnica
                  </CardTitle>
                  <CardDescription>
                    Passos e elementos que compõem esta metodologia
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {technique.scaffold.map((step, index) => (
                      <div key={index} className="bg-zinc-700/50 p-3 rounded-lg">
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                            {index + 1}
                          </Badge>
                          <span className="text-zinc-100 font-medium">{step}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Coluna direita: Benefícios e Ações */}
            <div className="space-y-6">
              {/* Benefícios */}
              <Card className="bg-zinc-800 border-zinc-700">
                <CardHeader>
                  <CardTitle className="text-lg text-zinc-100 flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Benefícios Principais
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {scientific.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                        <span className="text-zinc-300 text-sm">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Ações */}
              <Card className="bg-zinc-800 border-zinc-700">
                <CardHeader>
                  <CardTitle className="text-lg text-zinc-100 flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Ações
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Link to="/gerar">
                    <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0">
                      <Lightbulb className="h-4 w-4 mr-2" />
                      Usar Esta Técnica
                    </Button>
                  </Link>
                  <Link to="/tutorial">
                    <Button variant="outline" className="w-full border-zinc-600 text-zinc-300 hover:bg-zinc-700">
                      <BookOpen className="h-4 w-4 mr-2" />
                      Ver Tutorial
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Estatísticas */}
              <Card className="bg-zinc-800 border-zinc-700">
                <CardHeader>
                  <CardTitle className="text-lg text-zinc-100">Estatísticas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-400 mb-2">
                      {scientific.benefits.length}
                    </div>
                    <div className="text-zinc-400 text-sm">Benefícios Principais</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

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
              <h1 className="text-2xl font-bold">Técnicas Científicas</h1>
              <p className="text-zinc-400 text-sm">Metodologias validadas por pesquisas acadêmicas</p>
            </div>
            <div className="w-20"></div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-zinc-100 mb-4">
            Técnicas de Engenharia de Prompts
          </h2>
          <p className="text-zinc-400 max-w-3xl mx-auto">
            Explore metodologias cientificamente validadas por pesquisadores de Stanford, MIT, Google e outras instituições de prestígio. 
            Cada técnica oferece benefícios comprovados e casos de uso específicos.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(techniques).map(([key, technique]) => (
            <Card 
              key={key} 
              className="bg-zinc-800 border-zinc-700 hover:border-zinc-600 transition-all duration-300 hover:scale-105 cursor-pointer group"
              onClick={() => handleTechniqueClick(key)}
            >
              <CardHeader className="pb-3">
                <div className="inline-flex p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 mb-3">
                  <Lightbulb className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-zinc-100 group-hover:text-white transition-colors">
                  {technique.name}
                </CardTitle>
                <CardDescription className="text-zinc-400 group-hover:text-zinc-300 transition-colors">
                  {technique.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-1">
                    {technique.scaffold.slice(0, 3).map((step, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {step}
                      </Badge>
                    ))}
                    {technique.scaffold.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{technique.scaffold.length - 3}
                      </Badge>
                    )}
                  </div>
                  
                  <div className="text-xs text-zinc-500">
                    Clique para ver detalhes científicos
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Final */}
        <Card className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-purple-500/20 mt-12">
          <CardContent className="p-8 text-center">
            <h3 className="text-xl font-bold text-zinc-100 mb-4">
              Pronto para aplicar essas técnicas?
            </h3>
            <p className="text-zinc-300 mb-6">
              Use nosso gerador avançado para criar prompts profissionais com essas metodologias validadas
            </p>
            <Link to="/gerar">
              <Button size="lg" className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0">
                <Lightbulb className="h-5 w-5 mr-2" />
                Começar a Criar
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Techniques;
