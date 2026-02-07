import api from './axiosInstance';

export const gameService = {
  registerUser: async (username) => {
    const { data } = await api.post('/start', { username });
    return data;
  },
  getQuestions: async () => {
    const { data } = await api.get('/questions');
    return data;
  },
  submitAnswers: async (userId, answers) => {
    const { data } = await api.post('/submit', { userId, answers });
    return data;
  },
  getLeaderboard: async () => {
    const { data } = await api.get('/leaderboard');
    return data;
  }
};