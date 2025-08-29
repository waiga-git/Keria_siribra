import { mockLessons, mockGames, mockUsers, simulateNetworkDelay, simulateRandomError } from './mockData';
import { Lesson, Game, User, LessonProgress, GameScore } from './index';

// Service mock pour les leçons
export const mockLessonService = {
  async getAllLessons(): Promise<Lesson[]> {
    await simulateNetworkDelay(800);
    
    // Simuler une erreur aléatoire (10% de chance)
    if (simulateRandomError(0.1)) {
      throw new Error('Erreur de connexion au serveur');
    }
    
    return mockLessons;
  },

  async getLessonById(id: number): Promise<Lesson> {
    await simulateNetworkDelay(500);
    
    const lesson = mockLessons.find(l => l.id === id);
    if (!lesson) {
      throw new Error('Leçon non trouvée');
    }
    
    return lesson;
  },

  async getLessonsByCategory(category: string): Promise<Lesson[]> {
    await simulateNetworkDelay(600);
    
    return mockLessons.filter(l => l.category === category);
  },

  async getLessonsByDifficulty(difficulty: 'beginner' | 'intermediate' | 'advanced'): Promise<Lesson[]> {
    await simulateNetworkDelay(600);
    
    return mockLessons.filter(l => l.difficulty === difficulty);
  },

  async searchLessons(query: string): Promise<Lesson[]> {
    await simulateNetworkDelay(700);
    
    const lowerQuery = query.toLowerCase();
    return mockLessons.filter(l => 
      l.title.toLowerCase().includes(lowerQuery) ||
      l.description.toLowerCase().includes(lowerQuery) ||
      l.content.toLowerCase().includes(lowerQuery)
    );
  },

  async getLessonProgress(lessonId: number): Promise<LessonProgress | null> {
    await simulateNetworkDelay(400);
    
    // Simuler un progrès aléatoire
    const hasProgress = Math.random() > 0.5;
    if (!hasProgress) return null;
    
    return {
      id: Math.floor(Math.random() * 1000),
      lesson_id: lessonId,
      user_id: 1,
      completed: Math.random() > 0.7,
      score: Math.floor(Math.random() * 100),
      completed_at: new Date().toISOString()
    };
  },

  async completeLesson(lessonId: number, score?: number): Promise<LessonProgress> {
    await simulateNetworkDelay(600);
    
    return {
      id: Math.floor(Math.random() * 1000),
      lesson_id: lessonId,
      user_id: 1,
      completed: true,
      score: score || Math.floor(Math.random() * 100),
      completed_at: new Date().toISOString()
    };
  }
};

// Service mock pour les jeux
export const mockGameService = {
  async getAllGames(): Promise<Game[]> {
    await simulateNetworkDelay(800);
    
    if (simulateRandomError(0.1)) {
      throw new Error('Erreur lors du chargement des jeux');
    }
    
    return mockGames;
  },

  async getGameById(id: number): Promise<Game> {
    await simulateNetworkDelay(500);
    
    const game = mockGames.find(g => g.id === id);
    if (!game) {
      throw new Error('Jeu non trouvé');
    }
    
    return game;
  },

  async getGamesByCategory(category: string): Promise<Game[]> {
    await simulateNetworkDelay(600);
    
    return mockGames.filter(g => g.category === category);
  },

  async getGamesByDifficulty(difficulty: 'beginner' | 'intermediate' | 'advanced'): Promise<Game[]> {
    await simulateNetworkDelay(600);
    
    return mockGames.filter(g => g.difficulty === difficulty);
  },

  async getGamesByAgeRange(minAge: number, maxAge: number): Promise<Game[]> {
    await simulateNetworkDelay(600);
    
    return mockGames.filter(g => g.min_age <= maxAge && g.max_age >= minAge);
  },

  async searchGames(query: string): Promise<Game[]> {
    await simulateNetworkDelay(700);
    
    const lowerQuery = query.toLowerCase();
    return mockGames.filter(g => 
      g.title.toLowerCase().includes(lowerQuery) ||
      g.description.toLowerCase().includes(lowerQuery)
    );
  },

  async submitGameScore(gameId: number, score: number, maxScore: number, timeSpent: number): Promise<GameScore> {
    await simulateNetworkDelay(800);
    
    return {
      id: Math.floor(Math.random() * 1000),
      game_id: gameId,
      user_id: 1,
      score,
      max_score: maxScore,
      time_spent: timeSpent,
      completed: score >= maxScore * 0.7,
      played_at: new Date().toISOString()
    };
  },

  async getGameStats(): Promise<{
    total_games_played: number;
    total_score: number;
    average_score: number;
    total_time_spent: number;
    favorite_category: string;
  }> {
    await simulateNetworkDelay(600);
    
    return {
      total_games_played: Math.floor(Math.random() * 50) + 10,
      total_score: Math.floor(Math.random() * 5000) + 1000,
      average_score: Math.floor(Math.random() * 30) + 70,
      total_time_spent: Math.floor(Math.random() * 300) + 100,
      favorite_category: 'classification'
    };
  }
};

// Service mock pour l'authentification
export const mockAuthService = {
  async login(data: { email: string; password: string }): Promise<{ user: User; token: string }> {
    await simulateNetworkDelay(1000);
    
    if (data.email === 'test@exemple.com' && data.password === 'password') {
      const user = mockUsers[0];
      const token = 'mock-jwt-token-' + Math.random().toString(36).substr(2, 9);
      
      // Sauvegarder dans localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      return { user, token };
    } else {
      throw new Error('Email ou mot de passe incorrect');
    }
  },

  async register(data: { email: string; password: string; first_name: string; last_name: string }): Promise<{ user: User; token: string }> {
    await simulateNetworkDelay(1200);
    
    const newUser: User = {
      id: Math.floor(Math.random() * 1000) + 100,
      email: data.email,
      first_name: data.first_name,
      last_name: data.last_name,
      is_staff: false,
      date_joined: new Date().toISOString()
    };
    
    const token = 'mock-jwt-token-' + Math.random().toString(36).substr(2, 9);
    
    // Sauvegarder dans localStorage
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(newUser));
    
    return { user: newUser, token };
  },

  async logout(): Promise<void> {
    await simulateNetworkDelay(500);
    
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  },

  getCurrentUser(): User | null {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }
};

// Configuration pour basculer entre les vrais services et les mocks
export const USE_MOCK_SERVICES = true; // Changez à false quand votre backend est prêt

// Export des services selon la configuration
export const lessonService = USE_MOCK_SERVICES ? mockLessonService : require('./lessonService').default;
export const gameService = USE_MOCK_SERVICES ? mockGameService : require('./gameService').default;
export const authService = USE_MOCK_SERVICES ? mockAuthService : require('./authService').default;
