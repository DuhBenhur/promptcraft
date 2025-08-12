import { useState, useEffect, useCallback } from 'react';
import { saveToLocalStorage, loadFromLocalStorage } from '../lib/utils';

export const usePromptFeedback = () => {
  const [promptRatings, setPromptRatings] = useState([]);
  const [userFeedback, setUserFeedback] = useState([]);
  const [communityStats, setCommunityStats] = useState({
    totalPrompts: 0,
    averageRating: 0,
    totalRatings: 0,
    topRatedPrompts: []
  });

  // Carregar dados do localStorage
  useEffect(() => {
    const savedRatings = loadFromLocalStorage('promptlab_ratings', []);
    const savedFeedback = loadFromLocalStorage('promptlab_feedback', []);
    
    setPromptRatings(savedRatings);
    setUserFeedback(savedFeedback);
    updateCommunityStats(savedRatings);
  }, []);

  // Atualizar estatísticas da comunidade
  const updateCommunityStats = useCallback((ratings) => {
    if (ratings.length === 0) {
      setCommunityStats({
        totalPrompts: 0,
        averageRating: 0,
        totalRatings: 0,
        topRatedPrompts: []
      });
      return;
    }

    const totalPrompts = ratings.length;
    const totalRatings = ratings.reduce((sum, prompt) => sum + prompt.ratings.length, 0);
    const averageRating = totalRatings > 0 
      ? ratings.reduce((sum, prompt) => {
          const promptAvg = prompt.ratings.reduce((pSum, rating) => pSum + rating.score, 0) / prompt.ratings.length;
          return sum + promptAvg;
        }, 0) / totalPrompts
      : 0;

    // Top 5 prompts mais bem avaliados
    const topRatedPrompts = ratings
      .map(prompt => ({
        id: prompt.id,
        title: prompt.title,
        averageScore: prompt.ratings.reduce((sum, rating) => sum + rating.score, 0) / prompt.ratings.length,
        totalRatings: prompt.ratings.length
      }))
      .sort((a, b) => b.averageScore - a.averageScore)
      .slice(0, 5);

    setCommunityStats({
      totalPrompts,
      averageRating: Math.round(averageRating * 10) / 10,
      totalRatings,
      topRatedPrompts
    });
  }, []);

  // Avaliar um prompt
  const ratePrompt = useCallback((promptId, promptTitle, promptContent, score, comment = '') => {
    if (score < 1 || score > 5) {
      throw new Error('Avaliação deve ser entre 1 e 5 estrelas');
    }

    const newRating = {
      id: Date.now().toString(),
      promptId,
      score,
      comment,
      timestamp: new Date().toISOString(),
      userId: `user_${Date.now()}` // Simular usuário único
    };

    // Atualizar ou criar entrada para o prompt
    const existingPromptIndex = promptRatings.findIndex(p => p.id === promptId);
    
    if (existingPromptIndex >= 0) {
      // Atualizar prompt existente
      const updatedRatings = [...promptRatings];
      updatedRatings[existingPromptIndex].ratings.push(newRating);
      setPromptRatings(updatedRatings);
      saveToLocalStorage('promptlab_ratings', updatedRatings);
    } else {
      // Criar nova entrada para o prompt
      const newPromptRating = {
        id: promptId,
        title: promptTitle,
        content: promptContent,
        ratings: [newRating],
        createdAt: new Date().toISOString()
      };
      
      const updatedRatings = [newPromptRating, ...promptRatings];
      setPromptRatings(updatedRatings);
      saveToLocalStorage('promptlab_ratings', updatedRatings);
    }

    // Adicionar feedback se houver comentário
    if (comment.trim()) {
      const newFeedback = {
        id: Date.now().toString(),
        promptId,
        comment,
        timestamp: new Date().toISOString(),
        userId: newRating.userId,
        helpful: 0
      };
      
      const updatedFeedback = [newFeedback, ...userFeedback];
      setUserFeedback(updatedFeedback);
      saveToLocalStorage('promptlab_feedback', updatedFeedback);
    }

    updateCommunityStats([...promptRatings]);
  }, [promptRatings, userFeedback, updateCommunityStats]);

  // Marcar feedback como útil
  const markFeedbackHelpful = useCallback((feedbackId) => {
    const updatedFeedback = userFeedback.map(feedback => 
      feedback.id === feedbackId 
        ? { ...feedback, helpful: feedback.helpful + 1 }
        : feedback
    );
    
    setUserFeedback(updatedFeedback);
    saveToLocalStorage('promptlab_feedback', updatedFeedback);
  }, [userFeedback]);

  // Obter estatísticas de um prompt específico
  const getPromptStats = useCallback((promptId) => {
    const prompt = promptRatings.find(p => p.id === promptId);
    if (!prompt) return null;

    const totalRatings = prompt.ratings.length;
    const averageScore = totalRatings > 0 
      ? prompt.ratings.reduce((sum, rating) => sum + rating.score, 0) / totalRatings
      : 0;

    const scoreDistribution = {
      5: prompt.ratings.filter(r => r.score === 5).length,
      4: prompt.ratings.filter(r => r.score === 4).length,
      3: prompt.ratings.filter(r => r.score === 3).length,
      2: prompt.ratings.filter(r => r.score === 2).length,
      1: prompt.ratings.filter(r => r.score === 1).length
    };

    return {
      totalRatings,
      averageScore: Math.round(averageScore * 10) / 10,
      scoreDistribution,
      recentRatings: prompt.ratings.slice(-5), // Últimas 5 avaliações
      feedback: userFeedback.filter(f => f.promptId === promptId)
    };
  }, [promptRatings, userFeedback]);

  // Obter prompts mais bem avaliados por categoria
  const getTopPromptsByCategory = useCallback((category = 'all', limit = 10) => {
    let filteredRatings = promptRatings;
    
    if (category !== 'all') {
      // Aqui você pode implementar filtros por categoria
      // Por exemplo, por técnica, cenário, etc.
    }

    return filteredRatings
      .map(prompt => ({
        id: prompt.id,
        title: prompt.title,
        averageScore: prompt.ratings.reduce((sum, rating) => sum + rating.score, 0) / prompt.ratings.length,
        totalRatings: prompt.ratings.length,
        createdAt: prompt.createdAt
      }))
      .sort((a, b) => b.averageScore - a.averageScore)
      .slice(0, limit);
  }, [promptRatings]);

  // Exportar dados de feedback
  const exportFeedbackData = useCallback(() => {
    const data = {
      ratings: promptRatings,
      feedback: userFeedback,
      communityStats,
      exportDate: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `promptlab_feedback_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [promptRatings, userFeedback, communityStats]);

  return {
    // Estado
    promptRatings,
    userFeedback,
    communityStats,
    
    // Ações
    ratePrompt,
    markFeedbackHelpful,
    
    // Consultas
    getPromptStats,
    getTopPromptsByCategory,
    
    // Utilitários
    exportFeedbackData
  };
};
