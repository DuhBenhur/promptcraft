import React, { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Upload, Download, Trash2, FileText, ArrowLeft, Plus, Search, FolderOpen, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePromptLibrary } from '../hooks/usePromptLibrary';
import { formatDate } from '../lib/utils';

const Library = () => {
  const {
    templates,
    templateTitle,
    setTemplateTitle,
    saveCurrentPrompt,
    loadTemplate,
    deleteTemplate,
    exportTemplates,
    importTemplates
  } = usePromptLibrary();

  const [isImporting, setIsImporting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const fileInputRef = useRef(null);

  const handleSave = () => {
    try {
      // Para esta página, vamos simular um prompt atual
      const currentPrompt = "Exemplo de prompt para salvar";
      saveCurrentPrompt(templateTitle, currentPrompt);
      setTemplateTitle('');
      alert('Prompt salvo com sucesso!');
    } catch (error) {
      alert(error.message);
    }
  };

  const handleImport = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setIsImporting(true);
    try {
      const count = await importTemplates(file);
      alert(`Importados ${count} templates com sucesso!`);
    } catch (error) {
      alert(`Erro ao importar: ${error.message}`);
    } finally {
      setIsImporting(false);
      event.target.value = '';
    }
  };

  const handleDeleteTemplate = (index) => {
    if (window.confirm('Tem certeza que deseja excluir este template?')) {
      deleteTemplate(index);
    }
  };

  // Filtrar templates por busca e categoria
  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Extrair categorias únicas dos templates
  const categories = ['all', ...new Set(templates.map(t => t.category).filter(Boolean))];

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
              <h1 className="text-2xl font-bold">Biblioteca de Prompts</h1>
              <p className="text-zinc-400 text-sm">Organize e reutilize seus melhores prompts</p>
            </div>
            <div className="w-20"></div> {/* Spacer para centralizar */}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Estatísticas */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-zinc-800 border-zinc-700">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-500/20 rounded-lg">
                  <FileText className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-zinc-100">{templates.length}</div>
                  <div className="text-sm text-zinc-400">Total de Prompts</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-800 border-zinc-700">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-green-500/20 rounded-lg">
                  <FolderOpen className="h-6 w-6 text-green-400" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-zinc-100">
                    {new Set(templates.map(t => t.category).filter(Boolean)).size}
                  </div>
                  <div className="text-sm text-zinc-400">Categorias</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-800 border-zinc-700">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-purple-500/20 rounded-lg">
                  <Download className="h-6 w-6 text-purple-400" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-zinc-100">
                    {templates.filter(t => t.lastUsed).length}
                  </div>
                  <div className="text-sm text-zinc-400">Usados Recentemente</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-800 border-zinc-700">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-amber-500/20 rounded-lg">
                  <Plus className="h-6 w-6 text-amber-400" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-zinc-100">
                    {templates.filter(t => t.createdAt).length}
                  </div>
                  <div className="text-sm text-zinc-400">Criados Hoje</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Controles */}
        <Card className="bg-zinc-800 border-zinc-700 mb-8">
          <CardHeader>
            <CardTitle className="text-lg">Gerenciar Biblioteca</CardTitle>
            <CardDescription>Salve novos prompts, importe e exporte sua coleção</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Salvar novo prompt */}
            <div className="flex gap-3">
              <Input
                value={templateTitle}
                onChange={(e) => setTemplateTitle(e.target.value)}
                placeholder="Nome do prompt"
                className="flex-1 bg-zinc-700 border-zinc-600 text-zinc-100 placeholder-zinc-400"
              />
              <Button 
                onClick={handleSave}
                disabled={!templateTitle.trim()}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0 disabled:opacity-50"
              >
                <Plus className="h-4 w-4 mr-2" />
                Salvar
              </Button>
            </div>

            {/* Importar/Exportar */}
            <div className="flex gap-3">
              <Button 
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                className="border-zinc-600 text-zinc-300 hover:bg-zinc-700"
                disabled={isImporting}
              >
                <Upload className="h-4 w-4 mr-2" />
                {isImporting ? 'Importando...' : 'Importar JSON'}
              </Button>
              <Button 
                variant="outline"
                onClick={exportTemplates}
                className="border-zinc-600 text-zinc-300 hover:bg-zinc-700"
              >
                <Download className="h-4 w-4 mr-2" />
                Exportar JSON
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                onChange={handleImport}
                className="hidden"
              />
            </div>
          </CardContent>
        </Card>

        {/* Filtros */}
        <Card className="bg-zinc-800 border-zinc-700 mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Buscar
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-zinc-400" />
                  <Input
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Buscar por título ou conteúdo..."
                    className="pl-10 bg-zinc-700 border-zinc-600 text-zinc-100 placeholder-zinc-400"
                  />
                </div>
              </div>
              <div className="md:w-48">
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Categoria
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-zinc-700 border border-zinc-600 text-zinc-100 rounded-md px-3 py-2"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category === 'all' ? 'Todas' : category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Lista de Templates */}
        <div className="space-y-4">
          {filteredTemplates.length === 0 ? (
            <Card className="bg-zinc-800 border-zinc-700">
              <CardContent className="p-12 text-center">
                <FileText className="h-16 w-16 mx-auto mb-4 text-zinc-600" />
                <h3 className="text-lg font-semibold text-zinc-300 mb-2">
                  {templates.length === 0 ? 'Nenhum prompt salvo' : 'Nenhum resultado encontrado'}
                </h3>
                <p className="text-zinc-400 mb-4">
                  {templates.length === 0 
                    ? 'Comece criando seu primeiro prompt na página de geração.'
                    : 'Tente ajustar os filtros de busca.'
                  }
                </p>
                {templates.length === 0 && (
                  <Link to="/gerar">
                    <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0">
                      <Sparkles className="h-4 w-4 mr-2" />
                      Criar Primeiro Prompt
                    </Button>
                  </Link>
                )}
              </CardContent>
            </Card>
          ) : (
            filteredTemplates.map((template, index) => (
              <Card key={index} className="bg-zinc-800 border-zinc-700 hover:border-zinc-600 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-zinc-100">
                          {template.title || "(sem título)"}
                        </h3>
                        {template.category && (
                          <span className="px-2 py-1 bg-zinc-700 text-zinc-300 text-xs rounded-full">
                            {template.category}
                          </span>
                        )}
                      </div>
                      
                      <p className="text-zinc-400 text-sm mb-3 line-clamp-2">
                        {template.content.substring(0, 200)}...
                      </p>
                      
                      <div className="flex items-center gap-4 text-xs text-zinc-500">
                        {template.createdAt && (
                          <span>Criado em {formatDate(template.createdAt)}</span>
                        )}
                        {template.lastUsed && (
                          <span>Usado em {formatDate(template.lastUsed)}</span>
                        )}
                        <span>{template.content.length} caracteres</span>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 ml-4">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => loadTemplate(index)}
                        className="border-zinc-600 text-zinc-300 hover:bg-zinc-700"
                      >
                        <FileText className="h-4 w-4 mr-1" />
                        Carregar
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteTemplate(index)}
                        className="border-red-600 text-red-400 hover:bg-red-600/20"
                      >
                        <Trash2 className="h-4 w-4 mr-1" />
                        Excluir
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Library;
