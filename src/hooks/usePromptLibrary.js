import { useState, useEffect, useCallback } from 'react';
import { saveToLocalStorage, loadFromLocalStorage } from '../lib/utils';

export const usePromptLibrary = () => {
  const [templates, setTemplates] = useState([]);
  const [templateTitle, setTemplateTitle] = useState('');

  // Carregar templates do localStorage
  useEffect(() => {
    const savedTemplates = loadFromLocalStorage('promptlab_templates', []);
    setTemplates(savedTemplates);
  }, []);

  // Salvar templates no localStorage
  const saveTemplates = useCallback((newTemplates) => {
    const success = saveToLocalStorage('promptlab_templates', newTemplates);
    if (success) {
      setTemplates(newTemplates);
    }
    return success;
  }, []);

  // Salvar prompt atual
  const saveCurrentPrompt = useCallback((title, content) => {
    if (!content.trim()) {
      throw new Error('Gere ou cole um prompt antes de salvar.');
    }

    const newTemplate = {
      title: title || 'Prompt salvo',
      content,
      date: new Date().toISOString()
    };

    const newTemplates = [newTemplate, ...templates.slice(0, 49)]; // Limita a 50
    return saveTemplates(newTemplates);
  }, [templates, saveTemplates]);

  // Carregar template
  const loadTemplate = useCallback((index) => {
    if (index >= 0 && index < templates.length) {
      return templates[index];
    }
    return null;
  }, [templates]);

  // Excluir template
  const deleteTemplate = useCallback((index) => {
    if (index >= 0 && index < templates.length) {
      const newTemplates = templates.filter((_, i) => i !== index);
      return saveTemplates(newTemplates);
    }
    return false;
  }, [templates, saveTemplates]);

  // Exportar templates como JSON
  const exportTemplates = useCallback(() => {
    const dataStr = JSON.stringify(templates, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `promptlab-templates-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [templates]);

  // Importar templates do JSON
  const importTemplates = useCallback((file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const importedTemplates = JSON.parse(reader.result);
          if (!Array.isArray(importedTemplates)) {
            throw new Error('Formato JSON inválido. Deve ser um array.');
          }
          
          // Validar estrutura dos templates
          const validTemplates = importedTemplates.filter(template => 
            template.title && 
            template.content && 
            template.date
          );

          if (validTemplates.length === 0) {
            throw new Error('Nenhum template válido encontrado no arquivo.');
          }

          // Mesclar com templates existentes
          const mergedTemplates = [...validTemplates, ...templates];
          const uniqueTemplates = mergedTemplates.filter((template, index, self) => 
            index === self.findIndex(t => t.title === template.title && t.content === template.content)
          );

          const success = saveTemplates(uniqueTemplates.slice(0, 50));
          if (success) {
            resolve(validTemplates.length);
          } else {
            reject(new Error('Falha ao salvar templates importados.'));
          }
        } catch (error) {
          reject(new Error(`Erro ao processar arquivo: ${error.message}`));
        }
      };
      reader.onerror = () => reject(new Error('Erro ao ler arquivo.'));
      reader.readAsText(file);
    });
  }, [templates, saveTemplates]);

  return {
    templates,
    templateTitle,
    setTemplateTitle,
    saveCurrentPrompt,
    loadTemplate,
    deleteTemplate,
    exportTemplates,
    importTemplates
  };
};
