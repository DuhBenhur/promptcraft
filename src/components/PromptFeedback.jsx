import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Star, ThumbsUp, MessageSquare, TrendingUp, Users, Download } from 'lucide-react';
import { usePromptFeedback } from '../hooks/usePromptFeedback';

const PromptFeedback = ({ promptId, promptTitle, promptContent }) => {
  const {
    promptRatings,
    userFeedback,
    communityStats,
    ratePrompt,
    markFeedbackHelpful,
    getPromptStats,
    exportFeedbackData
  } = usePromptFeedback();

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [showRatingForm, setShowRatingForm] = useState(false);

  const promptStats = getPromptStats(promptId);
  const promptFeedback = userFeedback.filter(f => f.promptId === promptId);

  const handleSubmitRating = () => {
    if (rating === 0) {
      alert('Por favor, selecione uma avaliação');
      return;
    }

    try {
      ratePrompt(promptId, promptTitle, promptContent, rating, comment);
      setRating(0);
      setComment('');
      setShowRatingForm(false);
      alert('Avaliação enviada com sucesso!');
    } catch (error) {
      alert(error.message);
    }
  };

  const renderStars = (score, interactive = false, onStarClick = null) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type={interactive ? 'button' : 'button'}
            onClick={interactive ? () => onStarClick(star) : undefined}
            className={`${
              interactive ? 'cursor-pointer hover:scale-110 transition-transform' : ''
            }`}
            disabled={!interactive}
          >
            <Star
              className={`h-5 w-5 ${
                star <= score
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-gray-300'
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Estatísticas da Comunidade */}
      <Card className="bg-zinc-800 border-zinc-700">
        <CardHeader>
          <CardTitle className="text-xl text-zinc-100 flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Estatísticas da Comunidade
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400">
                {communityStats.totalPrompts}
              </div>
              <div className="text-sm text-zinc-400">Prompts Avaliados</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">
                {communityStats.averageRating}
              </div>
              <div className="text-sm text-zinc-400">Avaliação Média</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-400">
                {communityStats.totalRatings}
              </div>
              <div className="text-sm text-zinc-400">Total de Avaliações</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-amber-400">
                {promptStats?.totalRatings || 0}
              </div>
              <div className="text-sm text-zinc-400">Este Prompt</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Avaliação do Prompt Atual */}
      <Card className="bg-zinc-800 border-zinc-700">
        <CardHeader>
          <CardTitle className="text-lg text-zinc-100 flex items-center gap-2">
            <Star className="h-5 w-5" />
            Avaliar Este Prompt
          </CardTitle>
          <CardDescription>
            Ajude outros usuários compartilhando sua experiência
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!showRatingForm ? (
            <Button
              onClick={() => setShowRatingForm(true)}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0"
            >
              <Star className="h-4 w-4 mr-2" />
              Avaliar Prompt
            </Button>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Sua Avaliação
                </label>
                {renderStars(rating, true, setRating)}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Comentário (opcional)
                </label>
                <Textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Compartilhe sua experiência com este prompt..."
                  rows={3}
                  className="w-full bg-zinc-700 border-zinc-600 text-zinc-100 placeholder-zinc-400"
                />
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={handleSubmitRating}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0"
                >
                  Enviar Avaliação
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowRatingForm(false)}
                  className="border-zinc-600 text-zinc-300 hover:bg-zinc-700"
                >
                  Cancelar
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Estatísticas do Prompt Atual */}
      {promptStats && (
        <Card className="bg-zinc-800 border-zinc-700">
          <CardHeader>
            <CardTitle className="text-lg text-zinc-100">
              Estatísticas deste Prompt
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-zinc-300">Avaliação Média:</span>
                <div className="flex items-center gap-2">
                  {renderStars(promptStats.averageScore)}
                  <span className="text-lg font-semibold text-zinc-100">
                    {promptStats.averageScore}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-zinc-300">Total de Avaliações:</span>
                <Badge variant="secondary" className="bg-purple-500/20 text-purple-300">
                  {promptStats.totalRatings}
                </Badge>
              </div>

              {/* Distribuição de Scores */}
              <div>
                <h4 className="text-sm font-medium text-zinc-300 mb-2">Distribuição de Avaliações:</h4>
                <div className="space-y-2">
                  {[5, 4, 3, 2, 1].map((score) => (
                    <div key={score} className="flex items-center gap-2">
                      <div className="flex items-center gap-1 w-8">
                        <span className="text-xs text-zinc-400">{score}</span>
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      </div>
                      <div className="flex-1 bg-zinc-700 rounded-full h-2">
                        <div
                          className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                          style={{
                            width: `${promptStats.totalRatings > 0 ? (promptStats.scoreDistribution[score] / promptStats.totalRatings) * 100 : 0}%`
                          }}
                        />
                      </div>
                      <span className="text-xs text-zinc-400 w-8 text-right">
                        {promptStats.scoreDistribution[score]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Feedback da Comunidade */}
      {promptFeedback.length > 0 && (
        <Card className="bg-zinc-800 border-zinc-700">
          <CardHeader>
            <CardTitle className="text-lg text-zinc-100 flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Feedback da Comunidade
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {promptFeedback.map((feedback) => (
                <div key={feedback.id} className="bg-zinc-700/50 p-4 rounded-lg">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-zinc-300">{feedback.comment}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-zinc-400">
                        <span>{new Date(feedback.timestamp).toLocaleDateString('pt-BR')}</span>
                        <span>ID: {feedback.userId.slice(-6)}</span>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => markFeedbackHelpful(feedback.id)}
                      className="text-zinc-400 hover:text-zinc-200"
                    >
                      <ThumbsUp className="h-4 w-4 mr-1" />
                      {feedback.helpful}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Ações */}
      <Card className="bg-zinc-800 border-zinc-700">
        <CardHeader>
          <CardTitle className="text-lg text-zinc-100">Ações</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Button
              onClick={exportFeedbackData}
              variant="outline"
              className="border-zinc-600 text-zinc-300 hover:bg-zinc-700"
            >
              <Download className="h-4 w-4 mr-2" />
              Exportar Dados
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PromptFeedback;
