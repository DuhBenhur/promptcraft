# PromptLab 🚀

**Gerador Didático de Prompts** - Aplicação moderna para criação e análise de prompts com boas práticas, análise de qualidade, glossário e biblioteca local.

## ✨ Características

- 🎯 **Geração Inteligente**: Templates baseados em técnicas comprovadas (PECRA, RTF, CRISPE, ReAct, etc.)
- 📊 **Análise Automática**: Score de qualidade com recomendações em tempo real
- 💾 **Biblioteca Local**: Salve, organize e reutilize seus prompts favoritos
- 🎨 **Interface Moderna**: Design responsivo com tema claro/escuro
- ⌨️ **Atalhos de Teclado**: Ctrl+Enter para gerar, Ctrl+Shift+C para copiar
- 📱 **Totalmente Responsivo**: Funciona perfeitamente em desktop e mobile

## 🛠️ Tecnologias

- **Frontend**: React 18 + JSX
- **Estilização**: Tailwind CSS + shadcn/ui
- **Ícones**: Lucide React
- **Estado**: React Hooks personalizados
- **Armazenamento**: LocalStorage para biblioteca local

## 🚀 Instalação Local

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Passos

1. **Clone o repositório**
```bash
git clone <seu-repositorio>
cd promptlab
```

2. **Instale as dependências**
```bash
npm install
```

3. **Execute em desenvolvimento**
```bash
npm start
```

4. **Abra no navegador**
```
http://localhost:3000
```

### Scripts Disponíveis

- `npm start` - Executa em modo desenvolvimento
- `npm run build` - Cria build de produção
- `npm test` - Executa testes
- `npm run eject` - Ejecta configurações (não recomendado)

## 🌐 Deploy no Netlify

### Opção 1: Deploy Automático via GitHub

1. **Conecte seu repositório no Netlify**
   - Acesse [netlify.com](https://netlify.com)
   - Clique em "New site from Git"
   - Conecte com GitHub e selecione o repositório

2. **Configure o build**
   - Build command: `npm run build`
   - Publish directory: `build`
   - Node version: `18`

3. **Deploy automático**
   - A cada push para `main`, o Netlify fará deploy automático

### Opção 2: Deploy Manual

1. **Crie o build de produção**
```bash
npm run build
```

2. **Faça upload da pasta `build`**
   - Arraste a pasta `build` para o Netlify
   - Ou use o CLI: `netlify deploy --prod --dir=build`

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes React
│   ├── ui/             # Componentes de UI reutilizáveis
│   ├── Header.jsx      # Cabeçalho com navegação
│   ├── Hero.jsx        # Seção principal
│   ├── PromptBuilder.jsx # Construtor de prompts
│   ├── PromptLibrary.jsx # Biblioteca local
│   ├── UseCases.jsx    # Casos de uso pré-definidos
│   ├── Glossary.jsx    # Glossário de técnicas
│   └── References.jsx  # Referências e links
├── hooks/               # Hooks personalizados
│   ├── usePromptGenerator.js # Lógica de geração
│   ├── usePromptAnalyzer.js  # Análise de qualidade
│   └── usePromptLibrary.js   # Gerenciamento da biblioteca
├── data/                # Dados estáticos
│   └── promptData.js    # Roles, técnicas, cenários
├── lib/                 # Utilitários
│   └── utils.js         # Funções auxiliares
├── App.jsx              # Componente principal
└── index.js             # Ponto de entrada
```

## 🎨 Personalização

### Cores e Temas
- Edite `src/index.css` para modificar variáveis CSS
- Ajuste `tailwind.config.js` para customizar o Tailwind

### Novos Cenários
- Adicione novos cenários em `src/data/promptData.js`
- Cada cenário pode ter variáveis específicas e templates

### Novas Técnicas
- Expanda as técnicas disponíveis no mesmo arquivo
- Mantenha a estrutura consistente para compatibilidade

## 🔧 Funcionalidades dos Botões

### ✅ **Gerar Prompt** (Laranja)
- Gera prompt baseado nas configurações selecionadas
- Aplica técnica escolhida automaticamente
- Inclui exemplos few-shot se fornecidos

### 📊 **Analisar** (Roxo)
- Analisa qualidade do prompt atual
- Fornece scores de clareza, especificidade e restrições
- Sugere melhorias específicas

### 📋 **Copiar** (Cinza)
- Copia prompt para área de transferência
- Atalho: Ctrl+Shift+C

### 💾 **Salvar na Biblioteca** (Verde)
- Salva prompt atual com título personalizado
- Armazena no localStorage do navegador
- Limite de 50 templates

### 📥 **Baixar .txt** (Cinza)
- Download do prompt como arquivo .txt
- Nome do arquivo: `prompt.txt`

## 🎯 Casos de Uso Pré-definidos

1. **Revisão de código Python** - Clean Code + testes
2. **SQL Athena** - Consultas com partições
3. **Análise de delivery** - Cancelamento e SLA
4. **Marketing copy** - Landing page com A/B
5. **Resumo executivo** - Bullet points para diretoria

## 📚 Glossário de Técnicas

- **PECRA**: Propósito, Expectativa, Contexto, Requisição, Ação
- **RTF**: Role, Task, Format
- **CRISPE**: Capacity, Role, Insight, Steps, Persona, Evaluation
- **ReAct**: Raciocínio + Ação (explorar antes de executar)
- **Few-shot**: Exemplos de entrada→saída para guiar estilo
- **Step-by-step**: Passos numerados com critérios de aceite

## 🚀 Melhorias Futuras

- [ ] Suporte a múltiplos idiomas
- [ ] Integração com APIs de IA
- [ ] Histórico de prompts gerados
- [ ] Templates compartilháveis
- [ ] Análise avançada de qualidade
- [ ] Export para múltiplos formatos

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🙏 Agradecimentos

- Comunidade React e Tailwind CSS
- shadcn/ui por componentes incríveis
- Lucide por ícones lindos
- Netlify por hospedagem gratuita

---

**Feito com 💛 para estudo e trabalho diário • PromptLab v1.0**
