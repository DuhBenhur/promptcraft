import React, { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Upload, Download, Trash2, FileText } from 'lucide-react';
import { formatDate } from '../lib/utils';

const PromptLibrary = ({
  templates,
  templateTitle,
  setTemplateTitle,
  onSaveCurrentPrompt,
  onLoadTemplate,
  onDeleteTemplate,
  onExportTemplates,
  onImportTemplates,
  currentPrompt
}) => {
  const [isImporting, setIsImporting] = useState(false);
  const fileInputRef = useRef(null);

  const handleImport = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setIsImporting(true);
    try {
      const count = await onImportTemplates(file);
      alert(`Importados ${count} templates com sucesso!`);
    } catch (error) {
      alert(`Erro ao importar: ${error.message}`);
    } finally {
      setIsImporting(false);
      event.target.value = '';
    }
  };

  return (
    <div id="library" className="card p-5">
      <div className="flex items-center justify-between">
        <h3 className="font-bold">Biblioteca local</h3>
        <div className="text-xs text-zinc-500">
          Armazenado no seu navegador
        </div>
      </div>
      
      <div className="mt-3 flex gap-2">
        <Input
          value={templateTitle}
          onChange={(e) => setTemplateTitle(e.target.value)}
          placeholder="Nome do prompt"
          className="flex-1"
        />
        <Button 
          variant="gray" 
          onClick={onExportTemplates}
          className="flex items-center gap-2"
        >
          <Download className="h-4 w-4" />
          Exportar JSON
        </Button>
        <Button 
          variant="gray" 
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-2"
          disabled={isImporting}
        >
          <Upload className="h-4 w-4" />
          {isImporting ? 'Importando...' : 'Importar JSON'}
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          onChange={handleImport}
          className="hidden"
        />
      </div>

      <div className="mt-3 grid md:grid-cols-2 gap-3">
        {templates.length === 0 ? (
          <p className="text-sm text-zinc-500 col-span-2 text-center py-8">
            Nenhum item salvo ainda.
          </p>
        ) : (
          templates.map((template, index) => (
            <div key={index} className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800">
              <div className="font-semibold flex items-center gap-2">
                <FileText className="h-4 w-4 text-zinc-500" />
                {template.title || "(sem título)"}
              </div>
              <div className="text-[11px] text-zinc-500 mt-1">
                {formatDate(template.date)}
              </div>
              <div className="flex gap-2 mt-2">
                <Button
                  size="sm"
                  variant="gray"
                  onClick={() => onLoadTemplate(index)}
                  className="text-xs px-2 py-1"
                >
                  Carregar
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => onDeleteTemplate(index)}
                  className="text-xs px-2 py-1"
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PromptLibrary;
