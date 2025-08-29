import api from '@/lib/api';

export interface Quiz {
  id: number;
  title: string;
  description: string;
  lesson_id?: number;
  game_id?: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  time_limit?: number; // en minutes
  passing_score: number; // score minimum pour réussir
  questions_count: number;
  created_at: string;
  updated_at: string;
}

export interface QuizQuestion {
  id: number;
  quiz_id: number;
  question_text: string;
  question_type: 'multiple_choice' | 'true_false' | 'fill_blank' | 'matching';
  options?: string[];
  correct_answer: string | string[];
  explanation?: string;
  points: number;
  order: number;
}

export interface QuizAttempt {
  id: number;
  quiz_id: number;
  user_id: number;
  score: number;
  max_score: number;
  time_spent: number; // en secondes
  passed: boolean;
  completed_at: string;
}

export interface QuizAnswer {
  question_id: number;
  user_answer: string | string[];
  is_correct: boolean;
  points_earned: number;
}

export interface CreateQuizData {
  title: string;
  description: string;
  lesson_id?: number;
  game_id?: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  time_limit?: number;
  passing_score: number;
}

export interface CreateQuestionData {
  quiz_id: number;
  question_text: string;
  question_type: 'multiple_choice' | 'true_false' | 'fill_blank' | 'matching';
  options?: string[];
  correct_answer: string | string[];
  explanation?: string;
  points: number;
  order: number;
}

class QuizService {
  // Obtenir tous les quiz
  async getAllQuizzes(): Promise<Quiz[]> {
    const response = await api.get<Quiz[]>('/quizzes/');
    return response.data;
  }

  // Obtenir un quiz par ID
  async getQuizById(id: number): Promise<Quiz> {
    const response = await api.get<Quiz>(`/quizzes/${id}/`);
    return response.data;
  }

  // Obtenir les questions d'un quiz
  async getQuizQuestions(quizId: number): Promise<QuizQuestion[]> {
    const response = await api.get<QuizQuestion[]>(`/quizzes/${quizId}/questions/`);
    return response.data;
  }

  // Obtenir un quiz complet avec ses questions
  async getQuizWithQuestions(quizId: number): Promise<{ quiz: Quiz; questions: QuizQuestion[] }> {
    const [quizResponse, questionsResponse] = await Promise.all([
      api.get<Quiz>(`/quizzes/${quizId}/`),
      api.get<QuizQuestion[]>(`/quizzes/${quizId}/questions/`)
    ]);
    
    return {
      quiz: quizResponse.data,
      questions: questionsResponse.data
    };
  }

  // Obtenir les quiz par leçon
  async getQuizzesByLesson(lessonId: number): Promise<Quiz[]> {
    const response = await api.get<Quiz[]>(`/quizzes/?lesson_id=${lessonId}`);
    return response.data;
  }

  // Obtenir les quiz par jeu
  async getQuizzesByGame(gameId: number): Promise<Quiz[]> {
    const response = await api.get<Quiz[]>(`/quizzes/?game_id=${gameId}`);
    return response.data;
  }

  // Obtenir les quiz par niveau de difficulté
  async getQuizzesByDifficulty(difficulty: 'beginner' | 'intermediate' | 'advanced'): Promise<Quiz[]> {
    const response = await api.get<Quiz[]>(`/quizzes/?difficulty=${difficulty}`);
    return response.data;
  }

  // Créer un nouveau quiz (admin seulement)
  async createQuiz(data: CreateQuizData): Promise<Quiz> {
    const response = await api.post<Quiz>('/quizzes/', data);
    return response.data;
  }

  // Mettre à jour un quiz (admin seulement)
  async updateQuiz(id: number, data: Partial<CreateQuizData>): Promise<Quiz> {
    const response = await api.put<Quiz>(`/quizzes/${id}/`, data);
    return response.data;
  }

  // Supprimer un quiz (admin seulement)
  async deleteQuiz(id: number): Promise<void> {
    await api.delete(`/quizzes/${id}/`);
  }

  // Ajouter une question à un quiz (admin seulement)
  async addQuestion(data: CreateQuestionData): Promise<QuizQuestion> {
    const response = await api.post<QuizQuestion>('/quizzes/questions/', data);
    return response.data;
  }

  // Mettre à jour une question (admin seulement)
  async updateQuestion(id: number, data: Partial<CreateQuestionData>): Promise<QuizQuestion> {
    const response = await api.put<QuizQuestion>(`/quizzes/questions/${id}/`, data);
    return response.data;
  }

  // Supprimer une question (admin seulement)
  async deleteQuestion(id: number): Promise<void> {
    await api.delete(`/quizzes/questions/${id}/`);
  }

  // Soumettre les réponses d'un quiz
  async submitQuizAnswers(quizId: number, answers: QuizAnswer[]): Promise<QuizAttempt> {
    const response = await api.post<QuizAttempt>(`/quizzes/${quizId}/submit/`, { answers });
    return response.data;
  }

  // Obtenir les tentatives d'un utilisateur pour un quiz
  async getQuizAttempts(quizId: number): Promise<QuizAttempt[]> {
    const response = await api.get<QuizAttempt[]>(`/quizzes/${quizId}/attempts/`);
    return response.data;
  }

  // Obtenir la meilleure tentative d'un utilisateur pour un quiz
  async getBestQuizAttempt(quizId: number): Promise<QuizAttempt | null> {
    try {
      const response = await api.get<QuizAttempt>(`/quizzes/${quizId}/best-attempt/`);
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 404) {
        return null;
      }
      throw error;
    }
  }

  // Obtenir les statistiques de quiz d'un utilisateur
  async getQuizStats(): Promise<{
    total_quizzes_taken: number;
    total_score: number;
    average_score: number;
    quizzes_passed: number;
    total_time_spent: number;
  }> {
    const response = await api.get<{
      total_quizzes_taken: number;
      total_score: number;
      average_score: number;
      quizzes_passed: number;
      total_time_spent: number;
    }>('/quizzes/stats/');
    return response.data;
  }

  // Obtenir les quiz populaires
  async getPopularQuizzes(limit: number = 10): Promise<Quiz[]> {
    const response = await api.get<Quiz[]>(`/quizzes/popular/?limit=${limit}`);
    return response.data;
  }
}

export default new QuizService();
