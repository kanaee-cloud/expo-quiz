import { useMutation, useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { gameService } from '../api/gameService';

export const useGameSession = () => {
  const navigate = useNavigate();

  const startMutation = useMutation({
    mutationFn: gameService.registerUser,
    onSuccess: (data) => {
      localStorage.setItem('userId', data.id);
      localStorage.setItem('username', data.username);
      navigate('/quiz');
    },
    onError: (err) => alert("Gagal masuk: " + err.message)
  });


  const questionsQuery = useQuery({
    queryKey: ['questions'],
    queryFn: gameService.getQuestions,
    staleTime: Infinity, 
    enabled: false
  });


  const submitMutation = useMutation({
    mutationFn: ({ userId, answers }) => gameService.submitAnswers(userId, answers),
    onSuccess: () => navigate('/result'),
    onError: () => alert("Gagal mengirim jawaban")
  });

  return {
    startGame: startMutation.mutate,
    isStarting: startMutation.isPending,
    
    questions: questionsQuery.data || [],
    isLoadingQuestions: questionsQuery.isLoading,
    fetchQuestions: questionsQuery.refetch,
    
    submitQuiz: submitMutation.mutate,
    isSubmitting: submitMutation.isPending
  };
};