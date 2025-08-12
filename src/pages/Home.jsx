import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Sparkles, BarChart3, BookOpen, Lightbulb, FileText, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const features = [
    {
      title: "Gerador de Prompts",
      description: "Crie prompts personalizados usando técnicas avançadas como PECRA, RTF, CRISPE e ReAct",
      icon: Sparkles,
      path: "/gerar",
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Técnicas Científicas",
      description: "Explore técnicas validadas por pesquisas de Stanford, MIT, Google e outras universidades",
      icon: Lightbulb,
      path: "/tecnicas",
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Analisador de Qualidade",
      description: "Analise e melhore seus prompts com métricas de clareza, especificidade e prontidão",
      icon: BarChart3,
      path: "/gerar",
      color: "from-emerald-500 to-teal-500"
    },
    {
      title: "Biblioteca Local",
      description: "Salve, organize e reutilize seus melhores prompts com armazenamento local",
      icon: BookOpen,
      path: "/biblioteca",
      color: "from-amber-500 to-orange-500"
    },
    {
      title: "Casos de Uso",
      description: "Explore exemplos práticos e templates pré-configurados para diferentes cenários",
      icon: Lightbulb,
      path: "/casos-uso",
      color: "from-indigo-500 to-purple-500"
    },
    {
      title: "Glossário",
      description: "Conheça os termos e conceitos fundamentais de prompt engineering",
      icon: FileText,
      path: "/glossario",
      color: "from-red-500 to-pink-500"
    },
    {
      title: "Referências",
      description: "Acesse recursos e materiais recomendados para aprofundar seus conhecimentos",
      icon: ExternalLink,
      path: "/referencias",
      color: "from-yellow-500 to-orange-500"
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 py-20">
          <div className="text-center">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                PromptCraft
              </h1>
            </div>
            
            <p className="text-xl text-zinc-300 max-w-3xl mx-auto mb-8">
              Transforme suas ideias em prompts poderosos com técnicas avançadas de engenharia de prompts. 
              Crie, analise e otimize suas interações com IA de forma profissional.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/gerar">
                <Button size="lg" className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0">
                  <Sparkles className="h-5 w-5 mr-2" />
                  Começar a Criar
                </Button>
              </Link>
              <Link to="/tutorial">
                <Button size="lg" variant="outline" className="border-zinc-600 text-zinc-300 hover:bg-zinc-800">
                  <BookOpen className="h-5 w-5 mr-2" />
                  Ver Tutorial
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-zinc-100 mb-4">
            Funcionalidades Principais
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Explore todas as ferramentas disponíveis para criar prompts profissionais e eficazes
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Link key={index} to={feature.path}>
              <Card className="h-full bg-zinc-800 border-zinc-700 hover:border-zinc-600 transition-all duration-300 hover:scale-105 cursor-pointer group">
                <CardHeader className="pb-3">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${feature.color} mb-3`}>
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-zinc-100 group-hover:text-white transition-colors">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-zinc-400 group-hover:text-zinc-300 transition-colors">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-zinc-800/50 border-t border-zinc-700">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-purple-400 mb-2">6</div>
              <div className="text-zinc-400">Técnicas Científicas</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-400 mb-2">7</div>
              <div className="text-zinc-400">Funcionalidades Principais</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-400 mb-2">100%</div>
              <div className="text-zinc-400">Baseado em Pesquisas</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
