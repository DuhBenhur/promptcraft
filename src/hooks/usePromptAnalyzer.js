import { useState, useCallback } from 'react';

export const usePromptAnalyzer = () => {
  const [analysis, setAnalysis] = useState({
    clarity: 0,
    specificity: 0,
    constraints: 0,
    overall: 0,
    notes: [],
    prodReady: false
  });

  // Analisar prompt
  const analyzePrompt = useCallback((promptText) => {
    if (!promptText || !promptText.trim()) {
      setAnalysis({
        clarity: 0,
        specificity: 0,
        constraints: 0,
        overall: 0,
        notes: [],
        prodReady: false
      });
      return;
    }

    let clarity = 0;
    let specificity = 0;
    let constraints = 0;
    const notes = [];

    // Análise de clareza
    if (/# \[INSTRUÇÃO\]/.test(promptText) && /# \[SISTEMA\]/.test(promptText)) clarity += 40;
    if (/# \[FORMATO DE SAÍDA\]/.test(promptText)) clarity += 20;
    if (/# \[CRITÉRIOS DE SUCESSO\]/.test(promptText)) clarity += 20;
    if (/# \[REGRAS\]/.test(promptText)) clarity += 10;

    // Análise de especificidade
    const hasContext = /\bContexto\b/i.test(promptText);
    const hasTask = /\bTarefa\b/i.test(promptText);
    const hasAudience = /audi(ê|e)ncia/i.test(promptText);
    const hasTone = /\bTom\b/i.test(promptText);
    const hasExamples = /# \[EXEMPLOS\]/.test(promptText);

    specificity += hasContext ? 25 : 0;
    specificity += hasTask ? 25 : 0;
    specificity += hasAudience ? 15 : 0;
    specificity += hasTone ? 15 : 0;
    specificity += hasExamples ? 20 : 0;

    // Análise de restrições
    const hasNoFabricate = /Não invente|Sem inventar/i.test(promptText);
    const hasAsk = /pergunte antes/i.test(promptText);
    const hasCite = /Cite fontes/i.test(promptText);
    
    constraints += hasNoFabricate ? 35 : 0;
    constraints += hasAsk ? 35 : 0;
    constraints += hasCite ? 30 : 0;

    // Notas e recomendações
    if (!hasExamples) notes.push("Considere adicionar 1–2 exemplos (few‑shot) para guiar estilo/estrutura.");
    if (!/delimitadores|```/.test(promptText)) notes.push("Use delimitadores (```blocos```) para separar contexto/dados.");
    if (!/# \[Passo-a-passo\]/.test(promptText) && /steps|passos/i.test(promptText) === false) notes.push("Inclua passos numerados quando a tarefa for complexa.");
    if (!/# \[CRITÉRIOS DE SUCESSO\]/.test(promptText)) notes.push("Defina critérios de sucesso claros para avaliar a resposta.");
    if (!/# \[FORMATO DE SAÍDA\]/.test(promptText)) notes.push("Especifique formato de saída (Markdown, JSON, Tabela).");

    // Cálculo do score geral
    const overall = Math.round((clarity + specificity + constraints) / 3);
    const prodReady = overall >= 75;

    setAnalysis({
      clarity: Math.min(clarity, 100),
      specificity: Math.min(specificity, 100),
      constraints: Math.min(constraints, 100),
      overall,
      notes,
      prodReady
    });

    return {
      clarity: Math.min(clarity, 100),
      specificity: Math.min(specificity, 100),
      constraints: Math.min(constraints, 100),
      overall,
      notes,
      prodReady
    };
  }, []);

  return {
    analysis,
    analyzePrompt
  };
};
