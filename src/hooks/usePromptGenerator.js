import { useState, useCallback } from 'react';
import { roles, techniques, scenarios } from '../data/promptData';

export const usePromptGenerator = () => {
  const [formData, setFormData] = useState({
    role: 'analista-dados',
    technique: 'pecra',
    scenario: 'coding',
    tone: 'profissional',
    audience: '',
    format: 'markdown',
    restrictions: {
      limitLength: true,
      citeSources: false,
      askClarify: true,
      noFabricate: true
    },
    examples: '',
    mode: 'guided'
  });

  const [scenarioVariables, setScenarioVariables] = useState({});
  const [generatedPrompt, setGeneratedPrompt] = useState('');

  // Atualizar dados do formulário
  const updateFormData = useCallback((field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);

  // Atualizar restrições
  const updateRestriction = useCallback((key, value) => {
    setFormData(prev => ({
      ...prev,
      restrictions: {
        ...prev.restrictions,
        [key]: value
      }
    }));
  }, []);

  // Atualizar variáveis do cenário
  const updateScenarioVariable = useCallback((key, value) => {
    setScenarioVariables(prev => ({
      ...prev,
      [key]: value
    }));
  }, []);

  // Alternar modo expert/guided
  const toggleMode = useCallback(() => {
    setFormData(prev => ({
      ...prev,
      mode: prev.mode === 'guided' ? 'expert' : 'guided'
    }));
  }, []);

  // Construir bloco de avaliação
  const buildEvaluationBlock = useCallback((mode, technique) => {
    const base = [
      "- Alinhar-se ao objetivo declarado;",
      "- Evitar alucinações; consultar fontes quando possível;",
      "- Indicar incertezas; pedir dados ausentes;"
    ];
    
    if (mode === "expert") base.push("- Explicar trade-offs e alternativas;");
    if (technique === "react") base.push("- Separar raciocínio das ações e observações.");
    
    return base.join("\n");
  }, []);

  // Formatar especificação de saída
  const formatOutputSpec = useCallback((format) => {
    const specs = {
      markdown: "Forneça em Markdown com seções: Visão-geral, Passos, Resultado, Observações.",
      json: "Forneça um JSON válido com campos: {\"resumo\":\"\",\"passos\":[],\"resultado\":\"\",\"riscos\":[]}",
      table: "Forneça uma tabela com colunas fixas relevantes à tarefa.",
      plaintext: "Texto claro e estruturado."
    };
    return specs[format] || specs.plaintext;
  }, []);

  // Preencher template
  const fillTemplate = useCallback((template, variables) => {
    return template.replace(/{(\w+?)}/g, (match, key) => {
      const value = variables[key];
      if (Array.isArray(value)) return value.join(", ");
      return (value ?? "").toString();
    });
  }, []);

  // Contar exemplos
  const countExamples = useCallback((text) => {
    if (!text.trim()) return 0;
    const chunks = text.split(/^-{3,}$/m).filter(s => s.trim());
    return chunks.length;
  }, []);

  // Gerar prompt
  const generatePrompt = useCallback(() => {
    const role = roles[formData.role];
    const scenario = scenarios[formData.scenario];
    const technique = techniques[formData.technique];

    // Variáveis comuns
    const commonVars = {
      papel: role?.name || "Profissional",
      tarefa: "Descrever claramente aqui o que você precisa que o modelo faça.",
      contexto: "Adicione dados, restrições de negócio, ambientes ou arquivos relevantes.",
      tom: formData.tone,
      audiencia: formData.audience,
      formato: formatOutputSpec(formData.format),
      avaliacao: buildEvaluationBlock(formData.mode, formData.technique)
    };

    // Template base do cenário
    const baseTemplate = scenario.templates.default;
    let prompt = fillTemplate(baseTemplate, { ...scenarioVariables, ...commonVars });

    // Adicionar scaffold da técnica
    if (formData.technique === "pecra") {
      prompt += `

# [PECRA]
- Propósito: resolver {tarefa} com alta qualidade e didatismo.
- Expectativa: explicar decisões, evitar ambiguidade, adequar tom a {audiencia}.
- Contexto: {contexto}
- Requisição: entregar solução final + justificativas.
- Ação: executar, validar, sugerir próximos passos.`;
    } else if (formData.technique === "rtf") {
      prompt += `

# [RTF]
- Role: {papel}
- Task: {tarefa}
- Format: {formato}`;
    } else if (formData.technique === "crispe") {
      prompt += `

# [CRISPE]
- Capacity: use suas capacidades de raciocínio e escrita estruturada.
- Role: {papel}
- Insight: traga princípios, heurísticas, referências.
- Steps: detalhe passos claros.
- Persona: adapte-se à audiência ({audiencia}) e ao tom ({tom}).
- Evaluation: aplique os critérios de sucesso.`;
    } else if (formData.technique === "react") {
      prompt += `

# [ReAct]
- Raciocinar: liste opções/hipóteses.
- Agir: execute a ação.
- Observar: avalie resultados.
- Repetir: itere até a solução.`;
    } else if (formData.technique === "steps") {
      prompt += `

# [Passo-a-passo]
1) Compreender o objetivo e dados.
2) Planejar solução.
3) Executar e validar.
4) Documentar e explicar decisões.
5) Sugerir melhorias e próximos passos.`;
    }

    // Adicionar exemplos few-shot
    const numExamples = countExamples(formData.examples);
    if (numExamples > 0) {
      prompt += `

# [EXEMPLOS]
${formData.examples.trim()}`;
    }

    // Adicionar guardrails
    const guards = [];
    if (formData.restrictions.askClarify) guards.push("- Se faltar informação, pergunte antes de prosseguir.");
    if (formData.restrictions.noFabricate) guards.push("- Não invente fatos; sinalize limitações e incertezas.");
    if (formData.restrictions.citeSources) guards.push("- Cite fontes e inclua links verificáveis quando aplicável.");
    if (formData.restrictions.limitLength) guards.push("- Seja objetivo e evite respostas prolixas.");

    if (guards.length > 0) {
      prompt += `

# [REGRAS]
${guards.join("\n")}`;
    }

    // Adaptação por tom e audiência
    prompt += `

# [ADAPTAÇÃO]
- Tom: ${formData.tone}; audiência: ${formData.audience || "geral"}.
- Evite jargões desnecessários; explique termos técnicos quando preciso.`;

    setGeneratedPrompt(prompt);
    return prompt;
  }, [formData, scenarioVariables, buildEvaluationBlock, formatOutputSpec, fillTemplate, countExamples]);

  // Preencher caso de uso
  const fillUseCase = useCallback((useCase) => {
    setFormData(prev => ({
      ...prev,
      scenario: useCase.scenario
    }));
    
    // Preencher variáveis do cenário
    const newVars = {};
    Object.entries(useCase.seed).forEach(([key, value]) => {
      newVars[key] = value;
    });
    setScenarioVariables(newVars);
  }, []);

  return {
    formData,
    scenarioVariables,
    generatedPrompt,
    updateFormData,
    updateRestriction,
    updateScenarioVariable,
    toggleMode,
    generatePrompt,
    fillUseCase,
    countExamples: () => countExamples(formData.examples)
  };
};
