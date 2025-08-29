import api from '@/lib/api';
import API_ENDPOINTS from '@/config/endpoints';

export interface Lesson {
  id: number;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimated_time: number; // en minutes
  image_url?: string;
  category: string;
  tags?: string;
  is_active: boolean;
  chapters: LessonChapter[];
  quiz?: LessonQuiz;
  exercises: LessonExercise[];
  games: LessonGame[];
}

export interface LessonChapter {
  id: number;
  title: string;
  content: string;
  order: number;
  chapter_type: string;
  duration_estimate?: number;
  is_required: boolean;
  has_interaction: boolean;
}

export interface LessonQuiz {
  id: number;
  title: string;
  description: string;
  passing_score: number;
  time_limit?: number;
  max_attempts: number;
  is_randomized: boolean;
  is_active: boolean;
  questions: QuizQuestion[];
}

export interface QuizQuestion {
  id: number;
  question_text: string;
  question_type: string;
  order: number;
  points: number;
  explanation?: string;
  answers: QuizAnswer[];
}

export interface QuizAnswer {
  id: number;
  answer_text: string;
  order: number;
  explanation?: string;
}

export interface LessonExercise {
  id: number;
  title: string;
  description: string;
  content: string;
  instructions: string;
  order: number;
  exercise_type: string;
  difficulty: string;
  estimated_time?: number;
  hints?: string;
  is_active: boolean;
}

export interface LessonGame {
  id: number;
  title: string;
  description: string;
  game_type: string;
  game_data: any;
  order: number;
  estimated_time?: number;
  is_required: boolean;
  is_active: boolean;
}

export interface LessonProgress {
  id: number;
  lesson_id: number;
  user_id: number;
  completed: boolean;
  score?: number;
  completed_at?: string;
}

export interface CreateLessonData {
  title: string;
  description: string;
  content: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  duration: number;
  image_url?: string;
}

class LessonService {
  // Obtenir toutes les leçons
  async getAllLessons(): Promise<Lesson[]> {
    const response = await api.get<Lesson[]>(API_ENDPOINTS.LESSONS.LIST);
    return response.data;
  }

  // Obtenir une leçon par ID
  async getLessonById(id: number): Promise<Lesson> {
    const response = await api.get<{ lesson: Lesson; user_progress: any }>(API_ENDPOINTS.LESSONS.DETAIL(id));
    return response.data.lesson; // Extraire la leçon de la réponse
  }

  // Obtenir les leçons par catégorie
  async getLessonsByCategory(category: string): Promise<Lesson[]> {
    const response = await api.get<Lesson[]>(API_ENDPOINTS.LESSONS.BY_CATEGORY(category));
    return response.data;
  }

  // Obtenir les leçons par niveau de difficulté
  async getLessonsByDifficulty(difficulty: 'beginner' | 'intermediate' | 'advanced'): Promise<Lesson[]> {
    const response = await api.get<Lesson[]>(API_ENDPOINTS.LESSONS.BY_DIFFICULTY(difficulty));
    return response.data;
  }

  // Rechercher des leçons
  async searchLessons(query: string): Promise<Lesson[]> {
    const response = await api.get<Lesson[]>(API_ENDPOINTS.LESSONS.SEARCH, { params: { search: query } });
    return response.data;
  }

  // Créer une nouvelle leçon (admin seulement)
  async createLesson(data: CreateLessonData): Promise<Lesson> {
    const response = await api.post<Lesson>(API_ENDPOINTS.LESSONS.CREATE, data);
    return response.data;
  }

  // Mettre à jour une leçon (admin seulement)
  async updateLesson(id: number, data: Partial<CreateLessonData>): Promise<Lesson> {
    const response = await api.put<Lesson>(API_ENDPOINTS.LESSONS.UPDATE(id), data);
    return response.data;
  }

  // Supprimer une leçon (admin seulement)
  async deleteLesson(id: number): Promise<void> {
    await api.delete(API_ENDPOINTS.LESSONS.DELETE(id));
  }

  // Obtenir le progrès d'un utilisateur pour une leçon
  async getLessonProgress(lessonId: number): Promise<LessonProgress | null> {
    try {
      const response = await api.get<LessonProgress>(API_ENDPOINTS.LESSONS.PROGRESS(lessonId));
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 404) {
        return null;
      }
      throw error;
    }
  }

  // Marquer une leçon comme terminée
  async completeLesson(lessonId: number, score?: number): Promise<LessonProgress> {
    const response = await api.post<LessonProgress>(API_ENDPOINTS.LESSONS.COMPLETE(lessonId), { score });
    return response.data;
  }

  // Obtenir toutes les leçons terminées par l'utilisateur
  // async getCompletedLessons(): Promise<LessonProgress[]> {
  //   const response = await api.get<LessonProgress[]>('/lessons/completed/');
  //   return response.data;
  // }

  // Obtenir les statistiques de progression
  // async getProgressStats(): Promise<{
  //   total_lessons: number;
  //   completed_lessons: number;
  //   average_score: number;
  //   total_time_spent: number;
  // }> {
  //   const response = await api.get<{
  //     total_lessons: number;
  //     completed_lessons: number;
  //     average_score: number;
  //     total_time_spent: number;
  //   }>('/lessons/progress/stats/');
  //   return response.data;
  // }
}

export default new LessonService();
