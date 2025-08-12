import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ChevronLeft, ChevronRight, CheckCircle, Circle, Sparkles, BarChart3, BookOpen, Lightbulb } from 'lucide-react';
import { Link } from 'react-router-dom';

const Tutorial = () => {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: "Bem-vindo ao PromptCraft",
      description: "Aprenda a criar prompts profissionais em poucos passos",
      icon: Sparkles,
      content: (
        <div className="space-y-4">
          <p className="text-zinc-300">
            O PromptCraft é uma ferramenta avançada para criar prompts de IA usando técnicas 
            profissionais como PECRA, RTF, CRISPE e ReAct. Este tutorial irá guiá-lo através 
            de todas as funcionalidades.
          </p>
          <div className="bg-zinc-800 p-4 rounded-lg">
            <h4 className="font-semibold text-zinc-100 mb-2">O que você aprenderá:</h4>
            <ul className="space-y-1 text-zinc-300 text-sm">
              <li>• Como configurar um prompt básico</li>
              <li>• Técnicas avançadas de engenharia de prompts</li>
              <li>• Como analisar a qualidade dos seus prompts</li>
              <li>• Gerenciar sua biblioteca de prompts</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Configuração Básica",
      description: "Configure os elementos fundamentais do seu prompt",
      icon: BarChart3,
      content: (
        <div className="space-y-4">
          <p className="text-zinc-300">
            Todo prompt eficaz começa com uma configuração sólida. Vamos configurar os elementos básicos:
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-zinc-800 p-4 rounded-lg">
              <h4 className="font-semibold text-zinc-100 mb-2">1. Papel (Persona)</h4>
              <p className="text-zinc-300 text-sm">
                Defina quem a IA deve ser: um analista de dados, um especialista em marketing, 
                um desenvolvedor, etc.
              </p>
            </div>
            <div className="bg-zinc-800 p-4 rounded-lg">
              <h4 className="font-semibold text-zinc-100 mb-2">2. Técnica</h4>
              <p className="text-zinc-300 text-sm">
                Escolha entre PECRA, RTF, CRISPE, ReAct ou outras técnicas para estruturar 
                a resposta da IA.
              </p>
            </div>
            <div className="bg-zinc-800 p-4 rounded-lg">
              <h4 className="font-semibold text-zinc-100 mb-2">3. Cenário</h4>
              <p className="text-zinc-300 text-sm">
                Selecione um cenário pré-configurado ou crie um personalizado para seu caso de uso.
              </p>
            </div>
            <div className="bg-zinc-800 p-4 rounded-lg">
              <h4 className="font-semibold text-zinc-100 mb-2">4. Tom e Audiência</h4>
              <p className="text-zinc-300 text-sm">
                Ajuste o tom (formal, casual, técnico) e defina para quem o prompt é destinado.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Técnicas Avançadas",
      description: "Explore as diferentes técnicas de engenharia de prompts",
      icon: Lightbulb,
      content: (
        <div className="space-y-4">
          <p className="text-zinc-300">
            Cada técnica oferece uma abordagem diferente para estruturar prompts eficazes, baseada em pesquisas científicas recentes:
          </p>
          <div className="space-y-3">
            <div className="bg-zinc-800 p-4 rounded-lg">
              <h4 className="text-sm font-medium text-zinc-100 mb-2">PECRA - Stanford University (2023)</h4>
              <p className="text-zinc-300 text-sm">
                <strong>Propósito, Expectativa, Contexto, Requisição, Ação</strong> - Metodologia estruturada que demonstra 23% de melhoria na precisão de tarefas complexas. Ideal para análises de dados, planejamento estratégico e desenvolvimento de produtos.
              </p>
            </div>
            <div className="bg-zinc-800 p-4 rounded-lg">
              <h4 className="text-sm font-medium text-zinc-100 mb-2">RTF - Google Research (2022)</h4>
              <p className="text-zinc-300 text-sm">
                <strong>Role, Task, Format</strong> - Técnica validada que simplifica a comunicação com LLMs, mostrando 18% de melhoria na precisão. Perfeita para geração de código, análise de texto e consultas específicas.
              </p>
            </div>
            <div className="bg-zinc-800 p-4 rounded-lg">
              <h4 className="text-sm font-medium text-zinc-100 mb-2">CRISPE - MIT (2023)</h4>
              <p className="text-zinc-300 text-sm">
                <strong>Capacity, Role, Insight, Steps, Persona, Evaluation</strong> - Framework holístico que demonstra 31% de melhoria na qualidade de saída para projetos que requerem expertise e validação contínua.
              </p>
            </div>
            <div className="bg-zinc-800 p-4 rounded-lg">
              <h4 className="text-sm font-medium text-zinc-100 mb-2">ReAct - Princeton University (2022)</h4>
              <p className="text-zinc-300 text-sm">
                <strong>Raciocinar, Agir, Observar</strong> - Metodologia inovadora que combina raciocínio e ação iterativa, mostrando 27% de melhoria na resolução de problemas complexos através de ciclos de pensamento-ação-observação.
              </p>
            </div>
            <div className="bg-zinc-800 p-4 rounded-lg">
              <h4 className="text-sm font-medium text-zinc-100 mb-2">Few-shot - OpenAI (2020)</h4>
              <p className="text-zinc-300 text-sm">
                <strong>Exemplos Entrada→Saída</strong> - Técnica fundamental que demonstra 35% de melhoria na precisão com 3-5 exemplos bem escolhidos. Ideal para classificação de dados e geração de conteúdo.
              </p>
            </div>
            <div className="bg-zinc-800 p-4 rounded-lg">
              <h4 className="text-sm font-medium text-zinc-100 mb-2">Step-by-step - Universidade de Tóquio (2022)</h4>
              <p className="text-zinc-300 text-sm">
                <strong>Passos numerados</strong> - Abordagem que demonstra 22% de melhoria na resolução de problemas matemáticos e lógicos através da decomposição em passos menores.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Análise de Qualidade",
      description: "Aprenda a avaliar e melhorar seus prompts",
      icon: BarChart3,
      content: (
        <div className="space-y-4">
          <p className="text-zinc-300">
            Após criar seu prompt, use o analisador para verificar sua qualidade:
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-zinc-800 p-4 rounded-lg">
              <h4 className="font-semibold text-zinc-100 mb-2">Métricas Avaliadas:</h4>
              <ul className="space-y-1 text-zinc-300 text-sm">
                <li>• <strong>Clareza:</strong> Quão claro e compreensível é o prompt</li>
                <li>• <strong>Especificidade:</strong> Nível de detalhamento e contexto</li>
                <li>• <strong>Restrições:</strong> Limitações e regras definidas</li>
                <li>• <strong>Prontidão:</strong> Se está pronto para produção</li>
              </ul>
            </div>
            <div className="bg-zinc-800 p-4 rounded-lg">
              <h4 className="font-semibold text-zinc-100 mb-2">Dicas de Melhoria:</h4>
              <ul className="space-y-1 text-zinc-300 text-sm">
                <li>• Adicione contexto específico</li>
                <li>• Defina formato de saída claro</li>
                <li>• Inclua exemplos quando relevante</li>
                <li>• Estabeleça critérios de sucesso</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Biblioteca e Organização",
      description: "Organize e reutilize seus melhores prompts",
      icon: BookOpen,
      content: (
        <div className="space-y-4">
          <p className="text-zinc-300">
            Mantenha seus prompts organizados para uso futuro:
          </p>
          <div className="space-y-3">
            <div className="bg-zinc-800 p-4 rounded-lg">
              <h4 className="font-semibold text-zinc-100 mb-2">Salvando Prompts:</h4>
              <p className="text-zinc-300 text-sm">
                Após criar um prompt que funcione bem, salve-o na biblioteca com um nome 
                descritivo para fácil recuperação.
              </p>
            </div>
            <div className="bg-zinc-800 p-4 rounded-lg">
              <h4 className="font-semibold text-zinc-100 mb-2">Organização:</h4>
              <p className="text-zinc-300 text-sm">
                Use nomes claros e consistentes. Considere criar categorias como "Marketing", 
                "Desenvolvimento", "Análise de Dados", etc.
              </p>
            </div>
            <div className="bg-zinc-800 p-4 rounded-lg">
              <h4 className="font-semibold text-zinc-100 mb-2">Exportação/Importação:</h4>
              <p className="text-zinc-300 text-sm">
                Sua biblioteca é armazenada localmente. Use a funcionalidade de exportação 
                para fazer backup ou compartilhar com outros dispositivos.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Pronto para Começar!",
      description: "Agora você tem todas as ferramentas para criar prompts profissionais",
      icon: CheckCircle,
      content: (
        <div className="space-y-4 text-center">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-8 rounded-2xl">
            <CheckCircle className="h-16 w-16 text-white mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">Parabéns!</h3>
            <p className="text-purple-100">
              Você completou o tutorial e está pronto para criar prompts profissionais!
            </p>
          </div>
          
          <div className="space-y-3">
            <p className="text-zinc-300">
              Lembre-se: a prática leva à perfeição. Experimente diferentes técnicas, 
              analise os resultados e refine seus prompts continuamente.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/gerar">
                <Button size="lg" className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0">
                  <Sparkles className="h-5 w-5 mr-2" />
                  Criar Primeiro Prompt
                </Button>
              </Link>
              <Link to="/">
                <Button size="lg" variant="outline" className="border-zinc-600 text-zinc-300 hover:bg-zinc-800">
                  Voltar ao Início
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )
    }
  ];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100">
      {/* Header */}
      <div className="bg-zinc-800 border-b border-zinc-700">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 text-zinc-300 hover:text-white transition-colors">
              <ChevronLeft className="h-5 w-5" />
              Voltar ao Início
            </Link>
            <div className="text-center">
              <h1 className="text-2xl font-bold">Tutorial PromptCraft</h1>
              <p className="text-zinc-400 text-sm">Passo {currentStep + 1} de {steps.length}</p>
            </div>
            <div className="w-20"></div> {/* Spacer para centralizar */}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-zinc-800 border-b border-zinc-700">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                  index <= currentStep 
                    ? 'bg-purple-500 text-white' 
                    : 'bg-zinc-600 text-zinc-400'
                }`}>
                  {index < currentStep ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    <span className="text-sm font-medium">{index + 1}</span>
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-1 mx-2 ${
                    index < currentStep ? 'bg-purple-500' : 'bg-zinc-600'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <Card className="bg-zinc-800 border-zinc-700">
          <CardHeader className="text-center pb-6">
            <div className="inline-flex p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl mb-4">
              {(() => {
                const IconComponent = steps[currentStep].icon;
                return <IconComponent className="h-8 w-8 text-white" />;
              })()}
            </div>
            <CardTitle className="text-2xl text-zinc-100">
              {steps[currentStep].title}
            </CardTitle>
            <CardDescription className="text-zinc-400 text-lg">
              {steps[currentStep].description}
            </CardDescription>
          </CardHeader>
          <CardContent className="pb-8">
            {steps[currentStep].content}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <Button
            onClick={prevStep}
            disabled={currentStep === 0}
            variant="outline"
            className="border-zinc-600 text-zinc-300 hover:bg-zinc-800 disabled:opacity-50"
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            Anterior
          </Button>
          
          <Button
            onClick={nextStep}
            disabled={currentStep === steps.length - 1}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0 disabled:opacity-50"
          >
            {currentStep === steps.length - 1 ? 'Concluir' : 'Próximo'}
            <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Tutorial;
