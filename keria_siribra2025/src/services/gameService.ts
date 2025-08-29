import api from '@/lib/api';

export interface Game {
  id: number;
  title: string;
  description: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  min_age: number;
  max_age: number;
  duration: number; // en minutes
  image_url?: string;
  game_url?: string;
  instructions: string;
  learning_objectives: string[];
  created_at: string;
  updated_at: string;
}

export interface GameScore {
  id: number;
  game_id: number;
  user_id: number;
  score: number;
  max_score: number;
  time_spent: number; // en secondes
  completed: boolean;
  played_at: string;
}

export interface CreateGameData {
  title: string;
  description: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  min_age: number;
  max_age: number;
  duration: number;
  image_url?: string;
  game_url?: string;
  instructions: string;
  learning_objectives: string[];
}

class GameService {
  // Obtenir tous les jeux
  async getAllGames(): Promise<Game[]> {
    const response = await api.get<Game[]>('/jeux/');
    return response.data;
  }

  // Obtenir un jeu par ID
  async getGameById(id: number): Promise<Game> {
    const response = await api.get<Game>(`/jeux/${id}/`);
    return response.data;
  }

  // Obtenir les jeux par catégorie
  async getGamesByCategory(category: string): Promise<Game[]> {
    const response = await api.get<Game[]>(`/jeux/?category=${category}`);
    return response.data;
  }

  // Obtenir les jeux par niveau de difficulté
  async getGamesByDifficulty(difficulty: 'beginner' | 'intermediate' | 'advanced'): Promise<Game[]> {
    const response = await api.get<Game[]>(`/jeux/?difficulty=${difficulty}`);
    return response.data;
  }

  // Obtenir les jeux par tranche d'âge
  async getGamesByAgeRange(minAge: number, maxAge: number): Promise<Game[]> {
    const response = await api.get<Game[]>(`/jeux/?min_age=${minAge}&max_age=${maxAge}`);
    return response.data;
  }

  // Rechercher des jeux
  async searchGames(query: string): Promise<Game[]> {
    const response = await api.get<Game[]>(`/jeux/search/?query=${encodeURIComponent(query)}`);
    return response.data;
  }

  // Créer un nouveau jeu (admin seulement)
  async createGame(data: CreateGameData): Promise<Game> {
    const response = await api.post<Game>('/jeux/', data);
    return response.data;
  }

  // Mettre à jour un jeu (admin seulement)
  async updateGame(id: number, data: Partial<CreateGameData>): Promise<Game> {
    const response = await api.put<Game>(`/jeux/${id}/`, data);
    return response.data;
  }

  // Supprimer un jeu (admin seulement)
  async deleteGame(id: number): Promise<void> {
    await api.delete(`/jeux/${id}/`);
  }

  // Soumettre un score de jeu
  async submitGameScore(gameId: number, score: number, maxScore: number, timeSpent: number): Promise<GameScore> {
    const response = await api.post<GameScore>(`/jeux/${gameId}/submit-score/`, {
      game_id: gameId,
      score,
      max_score: maxScore,
      time_spent: timeSpent,
      completed: score >= maxScore * 0.7 // Considéré comme terminé si 70% ou plus
    });
    return response.data;
  }

  // Obtenir les scores d'un jeu
  async getGameScores(gameId: number): Promise<GameScore[]> {
    const response = await api.get<GameScore[]>(`/jeux/${gameId}/scores/`);
    return response.data;
  }

  // Obtenir les meilleurs scores d'un jeu
  async getTopScores(gameId: number): Promise<GameScore[]> {
    const response = await api.get<GameScore[]>(`/jeux/${gameId}/top-scores/`);
    return response.data;
  }

  // Obtenir le meilleur score d'un utilisateur pour un jeu
  async getBestGameScore(gameId: number): Promise<GameScore | null> {
    try {
      const response = await api.get<GameScore>(`/jeux/${gameId}/best-score/`);
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 404) {
        return null;
      }
      throw error;
    }
  }

  // Obtenir les statistiques de jeu d'un utilisateur
  async getGameStats(): Promise<{
    total_games_played: number;
    total_score: number;
    average_score: number;
    total_time_spent: number;
    favorite_category: string;
  }> {
    const response = await api.get<{
      total_games_played: number;
      total_score: number;
      average_score: number;
      total_time_spent: number;
      favorite_category: string;
    }>('/jeux/stats/');
    return response.data;
  }

  // Obtenir les jeux populaires
  async getPopularGames(limit: number = 10): Promise<Game[]> {
    const response = await api.get<Game[]>(`/jeux/popular/?limit=${limit}`);
    return response.data;
  }

  // Obtenir les jeux récemment ajoutés
  async getRecentGames(limit: number = 10): Promise<Game[]> {
    const response = await api.get<Game[]>(`/jeux/recent/?limit=${limit}`);
    return response.data;
  }
}

export default new GameService();
