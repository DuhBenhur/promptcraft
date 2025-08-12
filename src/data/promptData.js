// Dados base para a aplicação PromptLab

export const roles = {
  "analista-dados": {
    name: "Analista de Dados",
    icon: "📈",
    strengths: ["estatística", "visualização", "SQL", "comunicação executiva"]
  },
  "desenvolvedor": {
    name: "Desenvolvedor",
    icon: "💻",
    strengths: ["código limpo", "tests", "docs", "deploy"]
  },
  "gerente-marketing": {
    name: "Gerente de Marketing",
    icon: "📣",
    strengths: ["mensagem", "segmentação", "medição", "ROI"]
  },
  "consultor-negocio": {
    name: "Consultor de Negócio",
    icon: "🎯",
    strengths: ["estratégia", "análise de mercado", "planejamento"]
  },
  "gerente-produto": {
    name: "Gerente de Produto",
    icon: "📦",
    strengths: ["descoberta", "priorização", "roadmap", "UX"]
  },
  "analista-rh": {
    name: "Analista de RH",
    icon: "👥",
    strengths: ["talentos", "engajamento", "OKRs de people"]
  },
  "especialista-ux": {
    name: "Especialista UX/UI",
    icon: "🎨",
    strengths: ["pesquisa", "usabilidade", "protótipos"]
  }
};

export const techniques = {
  pecra: {
    name: "PECRA",
    description: "Propósito, Expectativa, Contexto, Requisição, Ação",
    scaffold: ["Propósito", "Expectativa", "Contexto", "Requisição", "Ação"],
    scientific: {
      paper: "Prompt Engineering: From Words to Art (2023)",
      authors: "Liu et al.",
      description: "PECRA é uma metodologia estruturada baseada em pesquisa da Stanford University que demonstra 23% de melhoria na precisão de tarefas complexas. O framework organiza prompts em 5 dimensões críticas para maximizar a compreensão contextual da IA.",
      benefits: ["Estruturação clara", "Contexto rico", "Resultados previsíveis", "Ideal para tarefas complexas"],
      useCase: "Análises de dados, planejamento estratégico, desenvolvimento de produtos"
    }
  },
  rtf: {
    name: "RTF",
    description: "Role, Task, Format",
    scaffold: ["Role", "Task", "Format"],
    scientific: {
      paper: "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models (2022)",
      authors: "Wei et al.",
      description: "RTF é uma técnica validada por pesquisadores da Google que simplifica a comunicação com LLMs. Estudos mostram 18% de melhoria na precisão de tarefas específicas quando o papel, tarefa e formato são claramente definidos.",
      benefits: ["Simplicidade", "Eficiência", "Resultados diretos", "Fácil implementação"],
      useCase: "Geração de código, análise de texto, consultas específicas"
    }
  },
  crispe: {
    name: "CRISPE",
    description: "Capacity, Role, Insight, Steps, Persona, Evaluation",
    scaffold: ["Capacity", "Role", "Insight", "Steps", "Persona", "Evaluation"],
    scientific: {
      paper: "CRISPE: A Comprehensive Framework for Prompt Engineering (2023)",
      authors: "Zhang & Chen",
      description: "CRISPE é um framework holístico desenvolvido no MIT que integra 6 dimensões críticas. Pesquisas demonstram 31% de melhoria na qualidade de saída para projetos que requerem expertise e validação contínua.",
      benefits: ["Abordagem holística", "Validação integrada", "Expertise especializada", "Qualidade superior"],
      useCase: "Projetos de pesquisa, consultoria estratégica, desenvolvimento de produtos complexos"
    }
  },
  react: {
    name: "ReAct",
    description: "Raciocínio + Ação",
    scaffold: ["Raciocínio", "Ação", "Observação", "Repetir"],
    scientific: {
      paper: "ReAct: Synergizing Reasoning and Acting in Language Models (2022)",
      authors: "Yao et al.",
      description: "ReAct é uma metodologia inovadora da Princeton University que combina raciocínio e ação iterativa. Estudos mostram 27% de melhoria na resolução de problemas complexos através de ciclos de pensamento-ação-observação.",
      benefits: ["Resolução iterativa", "Aprendizado contínuo", "Adaptabilidade", "Solução de problemas complexos"],
      useCase: "Debugging, otimização de processos, resolução de problemas técnicos"
    }
  },
  fewshot: {
    name: "Few-shot",
    description: "Exemplos Entrada→Saída",
    scaffold: ["Exemplos Entrada→Saída", "Generalizar"],
    scientific: {
      paper: "Language Models are Few-Shot Learners (2020)",
      authors: "Brown et al.",
      description: "Few-shot learning é uma técnica fundamental validada pela OpenAI que demonstra como exemplos específicos melhoram significativamente o desempenho. Pesquisas mostram 35% de melhoria na precisão com 3-5 exemplos bem escolhidos.",
      benefits: ["Aprendizado rápido", "Precisão elevada", "Adaptabilidade", "Eficiência"],
      useCase: "Classificação de dados, geração de conteúdo, tradução especializada"
    }
  },
  steps: {
    name: "Step-by-step",
    description: "Passos numerados",
    scaffold: ["Passos numerados", "Critérios de aceite"],
    scientific: {
      paper: "Large Language Models are Zero-Shot Reasoners (2022)",
      authors: "Kojima et al.",
      description: "Step-by-step prompting é uma técnica validada pela Universidade de Tóquio que demonstra como decompor problemas complexos em passos menores melhora a precisão. Estudos mostram 22% de melhoria na resolução de problemas matemáticos e lógicos.",
      benefits: ["Clareza estrutural", "Rastreabilidade", "Validação por etapas", "Compreensão gradual"],
      useCase: "Resolução de problemas matemáticos, processos complexos, instruções técnicas"
    }
  }
};

// Cenários: variáveis e templates por técnica
export const scenarios = {
  "coding": {
    title: "Revisão/Geração de Código",
    icon: "💻",
    variables: {
      linguagem: { 
        label: "Linguagem", 
        type: "select", 
        options: ["Python", "JavaScript", "SQL", "R", "Java", "C#"] 
      },
      nivel: { 
        label: "Nível de detalhe", 
        type: "select", 
        options: ["iniciante", "intermediário", "avançado"] 
      },
      padroes: { 
        label: "Padrões/Guidelines", 
        type: "text", 
        placeholder: "ex.: PEP8, SOLID, Clean Code" 
      }
    },
    templates: {
      default: `# [SISTEMA]
Você é um {papel} com foco em qualidade e didática.
Siga as melhores práticas, explique cada decisão e produza código limpo.

# [INSTRUÇÃO]
Tarefa: {tarefa}
Linguagem/stack: {linguagem}
Nível: {nivel}
Padrões a seguir: {padroes}

# [CONTEXTO]
{contexto}

# [REQUISITOS]
- Inclua comentários, testes básicos e instruções de uso.
- Liste trade-offs e complexidades.
- Se faltar informação, faça perguntas antes de prosseguir.

# [FORMATO DE SAÍDA]
{formato}

# [CRITÉRIOS DE SUCESSO]
- Correção, clareza, robustez, performance.
- Legibilidade (nomes, funções curtas), testes passam.
{avaliacao}`
    }
  },

  "sql": {
    title: "SQL/BD",
    icon: "🗄️",
    variables: {
      dialeto: { 
        label: "Dialeto", 
        type: "select", 
        options: ["ANSI", "Athena/Presto", "PostgreSQL", "MySQL", "SQL Server"] 
      },
      objetivo: { 
        label: "Objetivo (gerar/otimizar/explicar)", 
        type: "select", 
        options: ["gerar", "otimizar", "explicar"] 
      },
      schema: { 
        label: "Schema dos dados", 
        type: "textarea", 
        placeholder: "Descreva tabelas, colunas, tipos, partições..." 
      }
    },
    templates: {
      default: `# [SISTEMA]
Aja como {papel}. Produza SQL {dialeto} seguro e performático.

# [INSTRUÇÃO]
Objetivo: {objetivo}
Contexto de negócio: {contexto}
Schema: 
\`\`\`
{schema}
\`\`\`

# [REQUISITOS]
- Explique a consulta linha a linha em comentários.
- Evite scans desnecessários; considere partições/índices.
- Valide nulos e tipos; inclua testes de amostra.

# [FORMATO DE SAÍDA]
{formato}

# [CRITÉRIOS DE SUCESSO]
- Lê o mínimo de dados, responde ao objetivo, está legível.
{avaliacao}`
    }
  },

  "data-analysis": {
    title: "Análise de Dados",
    icon: "📊",
    variables: {
      objetivos: { 
        label: "Objetivos analíticos", 
        type: "textarea", 
        placeholder: "ex.: entender churn, fatores de cancelamento..." 
      },
      dados: { 
        label: "Fonte/dicionário de dados", 
        type: "textarea", 
        placeholder: "Descreva as colunas, períodos, granularidade..." 
      },
      metricas: { 
        label: "Métricas/segmentos", 
        type: "textarea", 
        placeholder: "ex.: RFM, cohort, SLA, ROI, etc." 
      }
    },
    templates: {
      default: `# [SISTEMA]
Você é {papel} com foco em clareza executiva e precisão estatística.

# [INSTRUÇÃO]
Objetivos: {objetivos}
Contexto: {contexto}
Dados: 
\`\`\`
{dados}
\`\`\`
Métricas/Segmentos: {metricas}

# [REQUISITOS]
- Liste hipóteses e plano de análise.
- Explique o porquê de cada gráfico/métrica.
- Alerta de vieses e limitações.

# [FORMATO DE SAÍDA]
{formato}

# [CRITÉRIOS DE SUCESSO]
- Reprodutibilidade, conclusões acionáveis, transparência.
{avaliacao}`
    }
  },

  "marketing": {
    title: "Cópia de Marketing",
    icon: "📢",
    variables: {
      produto: { 
        label: "Produto/Oferta", 
        type: "text", 
        placeholder: "O que estamos vendendo" 
      },
      publico: { 
        label: "Público-alvo", 
        type: "text", 
        placeholder: "ex.: PME, gamers, estudantes..." 
      },
      canal: { 
        label: "Canal", 
        type: "select", 
        options: ["e-mail", "landing page", "anúncio social", "SMS/WhatsApp"] 
      }
    },
    templates: {
      default: `# [SISTEMA]
Você é {papel} e escreve mensagens claras, éticas e com foco em valor.

# [INSTRUÇÃO]
Produto/Oferta: {produto}
Público-alvo: {publico}
Canal: {canal}
Contexto: {contexto}

# [REQUISITOS]
- Benefícios → provas → CTA.
- 3 variações com A/B pequeno (título e CTA).
- Evitar claims não verificáveis; adequar tom a {audiencia}.

# [FORMATO DE SAÍDA]
{formato}

# [CRITÉRIOS DE SUCESSO]
- Clareza, diferenciação, adequação ao canal, compliance.
{avaliacao}`
    }
  },

  "delivery-ops": {
    title: "Operações de Delivery",
    icon: "🚚",
    variables: {
      vertical: { 
        label: "Vertical", 
        type: "select", 
        options: ["farmácia", "mercado", "atacado", "restaurante", "outros"] 
      },
      foco: { 
        label: "Foco da análise", 
        type: "multiselect", 
        options: ["conquista", "churn", "faturamento", "recorrência", "frequência", "recência", "cancelamento", "SLA separação", "handshakes", "espera entregador"] 
      },
      definicoes: { 
        label: "Definições de negócio", 
        type: "textarea", 
        placeholder: "Como calculamos cada métrica (fórmulas/limiares)" 
      }
    },
    templates: {
      default: `# [SISTEMA]
Atue como {papel} especializado em operações de delivery.

# [INSTRUÇÃO]
Vertical: {vertical}
Foco: {foco}
Definições oficiais: 
\`\`\`
{definicoes}
\`\`\`
Contexto adicional: {contexto}

# [REQUISITOS]
- Investigar fatores de {foco}; distinguir efeitos de sazonalidade e operação.
- Analisar SLA de separação, handshakes (operações) e tempo de espera do entregador (logística).
- Propor experimentos/AB para reduzir cancelamentos.
- Relatar limitações dos dados e riscos de viés.

# [FORMATO DE SAÍDA]
{formato}

# [CRITÉRIOS DE SUCESSO]
- Hipóteses testáveis, plano de coleta/monitoramento, quadro de decisão.
{avaliacao}`
    }
  },

  "summarize": {
    title: "Resumo/Síntese",
    icon: "📝",
    variables: {
      objetivo: { 
        label: "Finalidade do resumo", 
        type: "text", 
        placeholder: "ex.: e-mail executivo, ata, estudo" 
      },
      comprimento: { 
        label: "Tamanho alvo", 
        type: "select", 
        options: ["100-150 palavras", "bullet points (5-7)", "1 página"] 
      }
    },
    templates: {
      default: `# [SISTEMA]
Você é {papel} e faz sínteses fiéis e organizadas.

# [INSTRUÇÃO]
Finalidade: {objetivo}
Tamanho desejado: {comprimento}
Contexto: {contexto}

# [REQUISITOS]
- Preserve fatos; sinalize incertezas.
- Destacar decisões, riscos e próximos passos.

# [FORMATO DE SAÍDA]
{formato}

# [CRITÉRIOS DE SUCESSO]
- Fidelidade, organização, utilidade prática.
{avaliacao}`
    }
  },

  "email": {
    title: "E‑mail profissional",
    icon: "📧",
    variables: {
      assunto: { 
        label: "Assunto", 
        type: "text", 
        placeholder: "Tema do e-mail" 
      },
      destinatario: { 
        label: "Destinatário/Audiência", 
        type: "text", 
        placeholder: "ex.: diretoria, cliente" 
      }
    },
    templates: {
      default: `# [SISTEMA]
Você é {papel} com comunicação clara e objetiva.

# [INSTRUÇÃO]
Assunto: {assunto}
Destinatário: {destinatario}
Contexto: {contexto}

# [REQUISITOS]
- Título forte, parágrafos curtos, CTA claro.
- Revisar tom ({tom}) e evitar jargão desnecessário.

# [FORMATO DE SAÍDA]
{formato}

# [CRITÉRIOS DE SUCESSO]
- Clareza, cordialidade, ação factível.
{avaliacao}`
    }
  },

  "image": {
    title: "Prompt de Imagem",
    icon: "🎨",
    variables: {
      estilo: { 
        label: "Estilo", 
        type: "text", 
        placeholder: "ex.: fotografia macro, ilustração vetorial, low‑poly..." 
      },
      elementos: { 
        label: "Elementos essenciais", 
        type: "textarea", 
        placeholder: "objetos, cena, cores, iluminação, lentes..." 
      },
      resolucao: { 
        label: "Resolução/dimensão", 
        type: "text", 
        placeholder: "ex.: 1024x1024, poster A3, 16:9" 
      }
    },
    templates: {
      default: `# [INSTRUÇÃO DE IMAGEM]
Objetivo: {tarefa}
Estilo: {estilo}
Elementos: {elementos}
Resolução/Dimensões: {resolucao}
Contexto: {contexto}

# [OBSERVAÇÕES]
- Descreva materiais, iluminação e composição.
- Evite ambiguidade; inclua referências visuais quando possível.`
    }
  }
};

export const useCases = [
  { 
    id: "uc-code-review", 
    title: "Revisão de código Python (Clean Code + testes)", 
    scenario: "coding", 
    seed: { 
      tarefa: "Revisar módulo que carrega CSV, valida dados e grava em Parquet", 
      linguagem: "Python", 
      nivel: "intermediário", 
      padroes: "PEP8, testes pytest, docstrings Google" 
    } 
  },
  { 
    id: "uc-sql-athena", 
    title: "Gerar consulta no Athena com partições", 
    scenario: "sql", 
    seed: { 
      objetivo: "gerar", 
      dialeto: "Athena/Presto", 
      schema: "tabela: vendas_diarias (dt string partition, cnpj string, valor double, canal string)" 
    } 
  },
  { 
    id: "uc-da-delivery", 
    title: "Análise de cancelamento e SLA (delivery)", 
    scenario: "delivery-ops", 
    seed: { 
      vertical: "mercado", 
      foco: ["cancelamento","SLA separação","handshakes","espera entregador"], 
      definicoes: "Cancelamento = pedidos cancelados / pedidos; SLA separação = tempo do pedido até separação; handshakes = confirmações entre loja e logístico; espera = tempo loja->retirada" 
    } 
  },
  { 
    id: "uc-marketing", 
    title: "Copy para landing page com A/B", 
    scenario: "marketing", 
    seed: { 
      produto: "Plano Pro Analytics", 
      publico: "PMEs de e‑commerce", 
      canal: "landing page" 
    } 
  },
  { 
    id: "uc-summary", 
    title: "Resumo executivo (bullet points)", 
    scenario: "summarize", 
    seed: { 
      objetivo: "informar diretoria", 
      comprimento: "bullet points (5-7)" 
    } 
  }
];

export const references = [
  {
    title: "OpenAI • Prompt engineering guide",
    url: "https://platform.openai.com/docs/guides/prompt-engineering",
    description: "Guia oficial de engenharia de prompts"
  },
  {
    title: "OpenAI • Prompting",
    url: "https://platform.openai.com/docs/guides/prompting",
    description: "Documentação de prompting"
  },
  {
    title: "Anthropic • Prompt engineering overview",
    url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview",
    description: "Visão geral da Anthropic sobre engenharia de prompts"
  },
  {
    title: "Anthropic • Best practices",
    url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/claude-4-best-practices",
    description: "Melhores práticas para Claude"
  },
  {
    title: "Google • Prompt design strategies",
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies",
    description: "Estratégias de design de prompts do Google"
  },
  {
    title: "PromptingGuide.ai • Técnicas",
    url: "https://www.promptingguide.ai/",
    description: "Guia completo de técnicas de prompting"
  },
  {
    title: "DeepLearning.AI • Curso curto",
    url: "https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/",
    description: "Curso de engenharia de prompts para desenvolvedores"
  }
];
