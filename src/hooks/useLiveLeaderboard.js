import { useQuery } from '@tanstack/react-query';
import { gameService } from '../api/gameService';

export const useLiveLeaderboard = (intervalMs = 3000) => {
  const { data, isLoading } = useQuery({
    queryKey: ['leaderboard'],
    queryFn: gameService.getLeaderboard,
    refetchInterval: intervalMs,
    refetchIntervalInBackground: true, 
  });

  return {
    leaderboard: data || [],
    isLoading
  };
};