import React from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Switch } from './ui/switch';
import { roles, techniques, scenarios } from '../data/promptData';
import { 
  Copy, 
  Download, 
  Save, 
  Sparkles, 
  BarChart3
} from 'lucide-react';

const PromptBuilder = ({
  formData,
  scenarioVariables,
  generatedPrompt,
  onUpdateFormData,
  onUpdateRestriction,
  onUpdateScenarioVariable,
  onToggleMode,
  onGeneratePrompt,
  onAnalyzePrompt,
  onCopyPrompt,
  onSavePrompt,
  onDownloadPrompt,
  examplesCount
}) => {
  const currentScenario = scenarios[formData.scenario];

  return (
    <section id="builder" className="max-w-7xl mx-auto px-4 pb-10">
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Coluna esquerda: Controles */}
        <div className="lg:col-span-1 space-y-6">
          {/* Configuração */}
          <Card className="p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold">Configuração</h3>
              <label className="inline-flex items-center gap-2 text-xs">
                <Switch
                  checked={formData.mode === 'expert'}
                  onChange={onToggleMode}
                />
                <span>Modo Expert</span>
              </label>
            </div>

            <label className="section-title">Papel (persona)</label>
            <Select
              value={formData.role}
              onChange={(e) => onUpdateFormData('role', e.target.value)}
              className="mt-1"
            >
              {Object.entries(roles).map(([key, role]) => (
                <option key={key} value={key}>
                  {role.icon} {role.name}
                </option>
              ))}
            </Select>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <div>
                <label className="section-title">Técnica</label>
                <Select
                  value={formData.technique}
                  onChange={(e) => onUpdateFormData('technique', e.target.value)}
                  className="mt-1"
                >
                  {Object.entries(techniques).map(([key, tech]) => (
                    <option key={key} value={key}>
                      {tech.name}
                    </option>
                  ))}
                </Select>
              </div>
              <div>
                <label className="section-title">Cenário</label>
                <Select
                  value={formData.scenario}
                  onChange={(e) => onUpdateFormData('scenario', e.target.value)}
                  className="mt-1"
                >
                  {Object.entries(scenarios).map(([key, scenario]) => (
                    <option key={key} value={key}>
                      {scenario.icon} {scenario.title}
                    </option>
                  ))}
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <div>
                <label className="section-title">Tom de voz</label>
                <Select
                  value={formData.tone}
                  onChange={(e) => onUpdateFormData('tone', e.target.value)}
                  className="mt-1"
                >
                  <option value="profissional">Profissional</option>
                  <option value="didatico">Didático</option>
                  <option value="conciso">Conciso</option>
                  <option value="amigavel">Amigável</option>
                  <option value="persuasivo">Persuasivo</option>
                  <option value="tecnico">Técnico</option>
                </Select>
              </div>
              <div>
                <label className="section-title">Audiência</label>
                <Input
                  value={formData.audience}
                  onChange={(e) => onUpdateFormData('audience', e.target.value)}
                  placeholder="ex.: diretoria, cliente PJ, turma iniciante..."
                  className="mt-1"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="section-title">Formato de saída</label>
              <Select
                value={formData.format}
                onChange={(e) => onUpdateFormData('format', e.target.value)}
                className="mt-1"
              >
                <option value="markdown">Markdown (seções)</option>
                <option value="json">JSON (campos bem definidos)</option>
                <option value="plaintext">Texto simples</option>
                <option value="table">Tabela</option>
              </Select>
            </div>

            <div className="mt-4">
              <label className="section-title">Restrições</label>
              <div className="grid grid-cols-2 gap-2 mt-1 text-sm">
                <label className="inline-flex items-center gap-2">
                  <Checkbox
                    checked={formData.restrictions.limitLength}
                    onChange={(e) => onUpdateRestriction('limitLength', e.target.checked)}
                  />
                  Limitar tamanho
                </label>
                <label className="inline-flex items-center gap-2">
                  <Checkbox
                    checked={formData.restrictions.citeSources}
                    onChange={(e) => onUpdateRestriction('citeSources', e.target.checked)}
                  />
                  Citar fontes
                </label>
                <label className="inline-flex items-center gap-2">
                  <Checkbox
                    checked={formData.restrictions.askClarify}
                    onChange={(e) => onUpdateRestriction('askClarify', e.target.checked)}
                  />
                  Pedir esclarecimentos
                </label>
                <label className="inline-flex items-center gap-2">
                  <Checkbox
                    checked={formData.restrictions.noFabricate}
                    onChange={(e) => onUpdateRestriction('noFabricate', e.target.checked)}
                  />
                  Sem inventar fatos
                </label>
              </div>
            </div>

            <div className="mt-4">
              <label className="section-title">
                Exemplos (few‑shot) <span className="text-xs text-zinc-400">(opcional)</span>
              </label>
              <Textarea
                value={formData.examples}
                onChange={(e) => onUpdateFormData('examples', e.target.value)}
                rows={4}
                placeholder="Cole pares de Entrada → Saída (separados por '---')"
                className="mt-1"
              />
            </div>

            {/* Variáveis do cenário */}
            <div className="mt-4">
              <label className="section-title">Variáveis do cenário</label>
              <div className="mt-2 space-y-2">
                {currentScenario?.variables ? (
                  Object.entries(currentScenario.variables).map(([key, variable]) => (
                    <div key={key}>
                      <label className="block text-xs text-zinc-500 mt-2">
                        {variable.label}
                      </label>
                      {variable.type === 'select' ? (
                        <Select
                          value={scenarioVariables[key] || ''}
                          onChange={(e) => onUpdateScenarioVariable(key, e.target.value)}
                          className="w-full"
                        >
                          <option value="">Selecione...</option>
                          {variable.options.map(option => (
                            <option key={option} value={option}>{option}</option>
                          ))}
                        </Select>
                      ) : variable.type === 'multiselect' ? (
                        <Select
                          multiple
                          value={scenarioVariables[key] || []}
                          onChange={(e) => {
                            const selected = Array.from(e.target.selectedOptions, option => option.value);
                            onUpdateScenarioVariable(key, selected);
                          }}
                          className="w-full"
                        >
                          {variable.options.map(option => (
                            <option key={option} value={option}>{option}</option>
                          ))}
                        </Select>
                      ) : variable.type === 'textarea' ? (
                        <Textarea
                          value={scenarioVariables[key] || ''}
                          onChange={(e) => onUpdateScenarioVariable(key, e.target.value)}
                          placeholder={variable.placeholder || ''}
                          rows={4}
                          className="w-full"
                        />
                      ) : (
                        <Input
                          value={scenarioVariables[key] || ''}
                          onChange={(e) => onUpdateScenarioVariable(key, e.target.value)}
                          placeholder={variable.placeholder || ''}
                          className="w-full"
                        />
                      )}
                      {variable.type === 'multiselect' && (
                        <p className="text-[11px] text-zinc-500 mt-1">
                          Segure Ctrl/Cmd para múltiplas seleções.
                        </p>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-zinc-500">Sem variáveis específicas.</p>
                )}
              </div>
            </div>
          </Card>

          {/* Ações */}
          <Card className="p-5">
            <h3 className="font-bold mb-3">Ações</h3>
            <div className="flex flex-wrap gap-2">
              <Button 
                variant="amber" 
                onClick={onGeneratePrompt}
                className="flex items-center gap-2"
              >
                <Sparkles className="h-4 w-4" />
                Gerar Prompt
              </Button>
              <Button 
                variant="indigo" 
                onClick={onAnalyzePrompt}
                className="flex items-center gap-2"
              >
                <BarChart3 className="h-4 w-4" />
                Analisar
              </Button>
              <Button 
                variant="gray" 
                onClick={onCopyPrompt}
                className="flex items-center gap-2"
              >
                <Copy className="h-4 w-4" />
                Copiar
              </Button>
              <Button 
                variant="emerald" 
                onClick={onSavePrompt}
                className="flex items-center gap-2"
              >
                <Save className="h-4 w-4" />
                Salvar na Biblioteca
              </Button>
              <Button 
                variant="gray" 
                onClick={onDownloadPrompt}
                className="flex items-center gap-2"
              >
                <Download className="h-4 w-4" />
                Baixar .txt
              </Button>
            </div>
          </Card>
        </div>

        {/* Coluna direita: Saída + Analisador */}
        <div className="lg:col-span-2 space-y-6">
          {/* Prompt gerado */}
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-bold">Prompt gerado</h3>
              <div className="text-xs text-zinc-500">
                Dica: refine, rode de novo, salve versões.
              </div>
            </div>
            <Textarea
              value={generatedPrompt}
              onChange={() => {}} // Read-only
              rows={18}
              className="mt-3 font-mono text-sm"
              placeholder="Clique em 'Gerar Prompt' para criar seu prompt..."
            />
          </Card>

          {/* Analisador de qualidade */}
          <Card id="analyzer" className="p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-bold">Analisador de qualidade</h3>
              <div className="text-xs text-zinc-500">
                Checklist automático • recomendações
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-4 mt-3">
              <div className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800">
                <div className="text-xs text-zinc-500">Clareza</div>
                <div className="font-bold text-lg">–</div>
              </div>
              <div className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800">
                <div className="text-xs text-zinc-500">Especificidade</div>
                <div className="font-bold text-lg">–</div>
              </div>
              <div className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800">
                <div className="text-xs text-zinc-500">Restrições</div>
                <div className="font-bold text-lg">–</div>
              </div>
            </div>
            <ul className="mt-4 list-disc pl-5 text-sm text-zinc-700 dark:text-zinc-300 space-y-1">
              {/* Análise será preenchida dinamicamente */}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default PromptBuilder;
