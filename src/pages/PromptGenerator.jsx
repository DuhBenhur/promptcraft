import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Select } from '../components/ui/select';
import { Checkbox } from '../components/ui/checkbox';
import { Switch } from '../components/ui/switch';
import { roles, techniques, scenarios } from '../data/promptData';
import { 
  Copy, 
  Download, 
  Save, 
  Sparkles, 
  BarChart3,
  ArrowLeft,
  Settings,
  FileText
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePromptGenerator } from '../hooks/usePromptGenerator';
import { usePromptAnalyzer } from '../hooks/usePromptAnalyzer';
import { copyToClipboard, downloadFile } from '../lib/utils';

const PromptGenerator = () => {
  const {
    formData,
    scenarioVariables,
    generatedPrompt,
    updateFormData,
    updateRestriction,
    updateScenarioVariable,
    toggleMode,
    generatePrompt,
    countExamples
  } = usePromptGenerator();

  const { analysis, analyzePrompt } = usePromptAnalyzer();

  const handleGeneratePrompt = () => {
    const prompt = generatePrompt();
    if (prompt) {
      analyzePrompt(prompt);
    }
  };

  const handleAnalyzePrompt = () => {
    if (generatedPrompt) {
      analyzePrompt(generatedPrompt);
    }
  };

  const handleCopyPrompt = async () => {
    if (!generatedPrompt) {
      alert('Gere um prompt antes de copiar.');
      return;
    }

    const success = await copyToClipboard(generatedPrompt);
    if (success) {
      alert('Prompt copiado para a área de transferência!');
    } else {
      alert('Erro ao copiar. Tente novamente.');
    }
  };

  const handleDownloadPrompt = () => {
    if (!generatedPrompt) {
      alert('Gere um prompt antes de baixar.');
      return;
    }

    downloadFile(generatedPrompt, 'prompt.txt');
  };

  const currentScenario = scenarios[formData.scenario];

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
              <h1 className="text-2xl font-bold">Gerador de Prompts</h1>
              <p className="text-zinc-400 text-sm">Crie prompts profissionais com técnicas avançadas</p>
            </div>
            <div className="w-20"></div> {/* Spacer para centralizar */}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Coluna esquerda: Controles */}
          <div className="lg:col-span-1 space-y-6">
            {/* Configuração */}
            <Card className="bg-zinc-800 border-zinc-700">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    Configuração
                  </CardTitle>
                  <label className="inline-flex items-center gap-2 text-xs">
                    <Switch
                      checked={formData.mode === 'expert'}
                      onChange={toggleMode}
                    />
                    <span>Modo Expert</span>
                  </label>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Papel (persona)
                  </label>
                  <Select
                    value={formData.role}
                    onChange={(e) => updateFormData('role', e.target.value)}
                    className="w-full bg-zinc-700 border-zinc-600 text-zinc-100"
                  >
                    {Object.entries(roles).map(([key, role]) => (
                      <option key={key} value={key}>
                        {role.icon} {role.name}
                      </option>
                    ))}
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      Técnica
                    </label>
                    <Select
                      value={formData.technique}
                      onChange={(e) => updateFormData('technique', e.target.value)}
                      className="w-full bg-zinc-700 border-zinc-600 text-zinc-100"
                    >
                      {Object.entries(techniques).map(([key, tech]) => (
                        <option key={key} value={key}>
                          {tech.name}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      Cenário
                    </label>
                    <Select
                      value={formData.scenario}
                      onChange={(e) => updateFormData('scenario', e.target.value)}
                      className="w-full bg-zinc-700 border-zinc-600 text-zinc-100"
                    >
                      {Object.entries(scenarios).map(([key, scenario]) => (
                        <option key={key} value={key}>
                          {scenario.icon} {scenario.title}
                        </option>
                      ))}
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      Tom
                    </label>
                    <Select
                      value={formData.tone}
                      onChange={(e) => updateFormData('tone', e.target.value)}
                      className="w-full bg-zinc-700 border-zinc-600 text-zinc-100"
                    >
                      <option value="profissional">Profissional</option>
                      <option value="casual">Casual</option>
                      <option value="técnico">Técnico</option>
                      <option value="educativo">Educativo</option>
                      <option value="persuasivo">Persuasivo</option>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      Formato
                    </label>
                    <Select
                      value={formData.format}
                      onChange={(e) => updateFormData('format', e.target.value)}
                      className="w-full bg-zinc-700 border-zinc-600 text-zinc-100"
                    >
                      <option value="markdown">Markdown</option>
                      <option value="json">JSON</option>
                      <option value="table">Tabela</option>
                      <option value="plaintext">Texto simples</option>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Audiência
                  </label>
                  <Input
                    value={formData.audience}
                    onChange={(e) => updateFormData('audience', e.target.value)}
                    placeholder="Ex: desenvolvedores, executivos, estudantes..."
                    className="w-full bg-zinc-700 border-zinc-600 text-zinc-100 placeholder-zinc-400"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Restrições */}
            <Card className="bg-zinc-800 border-zinc-700">
              <CardHeader>
                <CardTitle className="text-lg">Restrições</CardTitle>
                <CardDescription>Configure as limitações e regras do prompt</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <label className="flex items-center gap-3">
                  <Checkbox
                    checked={formData.restrictions.limitLength}
                    onChange={(e) => updateRestriction('limitLength', e.target.checked)}
                  />
                  <span className="text-sm text-zinc-300">Limitar extensão da resposta</span>
                </label>
                <label className="flex items-center gap-3">
                  <Checkbox
                    checked={formData.restrictions.citeSources}
                    onChange={(e) => updateRestriction('citeSources', e.target.checked)}
                  />
                  <span className="text-sm text-zinc-300">Solicitar citações de fontes</span>
                </label>
                <label className="flex items-center gap-3">
                  <Checkbox
                    checked={formData.restrictions.askClarify}
                    onChange={(e) => updateRestriction('askClarify', e.target.checked)}
                  />
                  <span className="text-sm text-zinc-300">Pedir esclarecimentos quando necessário</span>
                </label>
                <label className="flex items-center gap-3">
                  <Checkbox
                    checked={formData.restrictions.noFabricate}
                    onChange={(e) => updateRestriction('noFabricate', e.target.checked)}
                  />
                  <span className="text-sm text-zinc-300">Não inventar informações</span>
                </label>
              </CardContent>
            </Card>

            {/* Variáveis do Cenário */}
            {currentScenario && currentScenario.seed && Object.keys(currentScenario.seed).length > 0 && (
              <Card className="bg-zinc-800 border-zinc-700">
                <CardHeader>
                  <CardTitle className="text-lg">Variáveis do Cenário</CardTitle>
                  <CardDescription>Configure as variáveis específicas do cenário selecionado</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {Object.entries(currentScenario.seed).map(([key, defaultValue]) => (
                    <div key={key}>
                      <label className="block text-sm font-medium text-zinc-300 mb-2">
                        {key.charAt(0).toUpperCase() + key.slice(1)}
                      </label>
                      <Input
                        value={scenarioVariables[key] || ''}
                        onChange={(e) => updateScenarioVariable(key, e.target.value)}
                        placeholder={defaultValue}
                        className="w-full bg-zinc-700 border-zinc-600 text-zinc-100 placeholder-zinc-400"
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Exemplos */}
            <Card className="bg-zinc-800 border-zinc-700">
              <CardHeader>
                <CardTitle className="text-lg">Exemplos Few-shot</CardTitle>
                <CardDescription>Adicione exemplos para melhorar a qualidade (opcional)</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={formData.examples}
                  onChange={(e) => updateFormData('examples', e.target.value)}
                  placeholder="Cole exemplos separados por ---"
                  rows={4}
                  className="w-full bg-zinc-700 border-zinc-600 text-zinc-100 placeholder-zinc-400"
                />
                <div className="text-xs text-zinc-400 mt-2">
                  {countExamples()} exemplo(s) detectado(s)
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Coluna direita: Resultado */}
          <div className="lg:col-span-2 space-y-6">
            {/* Ações */}
            <Card className="bg-zinc-800 border-zinc-700">
              <CardHeader>
                <CardTitle className="text-lg">Ações</CardTitle>
                <CardDescription>Gerar, analisar e exportar seu prompt</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  <Button
                    onClick={handleGeneratePrompt}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0"
                  >
                    <Sparkles className="h-4 w-4 mr-2" />
                    Gerar Prompt
                  </Button>
                  <Button
                    onClick={handleAnalyzePrompt}
                    disabled={!generatedPrompt}
                    variant="outline"
                    className="border-zinc-600 text-zinc-300 hover:bg-zinc-700 disabled:opacity-50"
                  >
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Analisar
                  </Button>
                  <Button
                    onClick={handleCopyPrompt}
                    disabled={!generatedPrompt}
                    variant="outline"
                    className="border-zinc-600 text-zinc-300 hover:bg-zinc-700 disabled:opacity-50"
                  >
                    <Copy className="h-4 w-4 mr-2" />
                    Copiar
                  </Button>
                  <Button
                    onClick={handleDownloadPrompt}
                    disabled={!generatedPrompt}
                    variant="outline"
                    className="border-zinc-600 text-zinc-300 hover:bg-zinc-700 disabled:opacity-50"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Baixar
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Prompt Gerado */}
            <Card className="bg-zinc-800 border-zinc-700">
              <CardHeader>
                <CardTitle className="text-lg">Prompt Gerado</CardTitle>
                <CardDescription>Seu prompt personalizado aparecerá aqui</CardDescription>
              </CardHeader>
              <CardContent>
                {generatedPrompt ? (
                  <div className="space-y-4">
                    <Textarea
                      value={generatedPrompt}
                      readOnly
                      rows={12}
                      className="w-full bg-zinc-700 border-zinc-600 text-zinc-100 font-mono text-sm"
                    />
                  </div>
                ) : (
                  <div className="text-center py-12 text-zinc-400">
                    <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Clique em "Gerar Prompt" para criar seu primeiro prompt</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Análise de Qualidade */}
            {analysis.overall && (
              <Card className="bg-zinc-800 border-zinc-700">
                <CardHeader>
                  <CardTitle className="text-lg">Análise de Qualidade</CardTitle>
                  <CardDescription>Métricas e recomendações para seu prompt</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-zinc-200 mb-3">Pontuações</h4>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Clareza</span>
                            <span className="text-zinc-400">{analysis.clarity}/100</span>
                          </div>
                          <div className="w-full bg-zinc-700 rounded-full h-2">
                            <div 
                              className="bg-blue-500 h-2 rounded-full" 
                              style={{ width: `${analysis.clarity}%` }}
                            ></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Especificidade</span>
                            <span className="text-zinc-400">{analysis.specificity}/100</span>
                          </div>
                          <div className="w-full bg-zinc-700 rounded-full h-2">
                            <div 
                              className="bg-green-500 h-2 rounded-full" 
                              style={{ width: `${analysis.specificity}%` }}
                            ></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Restrições</span>
                            <span className="text-zinc-400">{analysis.constraints}/100</span>
                          </div>
                          <div className="w-full bg-zinc-700 rounded-full h-2">
                            <div 
                              className="bg-purple-500 h-2 rounded-full" 
                              style={{ width: `${analysis.constraints}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-zinc-200 mb-3">Resumo</h4>
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-zinc-400">Pontuação Geral:</span>
                          <span className="text-lg font-bold text-zinc-100">{analysis.overall}/100</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-zinc-400">Pronto para Produção:</span>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            analysis.prodReady 
                              ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                              : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                          }`}>
                            {analysis.prodReady ? 'Sim' : 'Não'}
                          </span>
                        </div>
                        {analysis.notes && (
                          <div className="text-sm text-zinc-300 bg-zinc-700/50 p-3 rounded-lg">
                            <strong>Notas:</strong> {analysis.notes}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromptGenerator;
