import api from '@/lib/api';
import API_ENDPOINTS from '@/config/endpoints';

export interface UserProgress {
  id: number;
  name: string;
  level: number;
  xp: number;
  xp_to_next_level: number;
  streak: number;
  lessons_completed: number;
  total_lessons: number;
  time_spent: number;
  badges: Badge[];
  recent_activities: RecentActivity[];
  goals: Goal[];
  achievements: Achievement[];
  activity_progress: ActivityProgress[];
  completed_lessons: CompletedLesson[];
  activity_summary: ActivitySummary;
  created_at: string;
  updated_at: string;
}

export interface Badge {
  id: number;
  name: string;
  description: string;
  icon: string;
  unlocked_at: string;
}

export interface RecentActivity {
  id: number;
  name: string;
  type: 'lesson' | 'game';
  score: number;
  xp: number;
  date: string;
}

export interface Goal {
  id: number;
  name: string;
  description: string;
  current: number;
  target: number;
  xp_reward: number;
  completed: boolean;
}

export interface Achievement {
  id: number;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlocked_at?: string;
}

export interface CompletedLesson {
  id: number;
  lesson_name: string;
  lesson_id?: number;
  score: number;
  time_spent: number;
  completed_at: string;
}

export interface ActivityProgress {
  id: number;
  activity_type: 'lesson' | 'game' | 'quiz' | 'exercise';
  activity_id: number;
  activity_name: string;
  status: 'not_started' | 'in_progress' | 'completed' | 'mastered';
  progress_percentage: number;
  best_score: number;
  total_attempts: number;
  total_time_spent: number;
  xp_earned: number;
  first_started_at?: string;
  last_activity_at?: string;
  completed_at?: string;
}

export interface ActivitySummary {
  total_activities: number;
  completed_activities: number;
  in_progress_activities: number;
  not_started_activities: number;
  by_type: {
    lesson?: { total: number; completed: number; in_progress: number };
    game?: { total: number; completed: number; in_progress: number };
    quiz?: { total: number; completed: number; in_progress: number };
    exercise?: { total: number; completed: number; in_progress: number };
  };
}

class ProgressService {

  async getUserProgress(): Promise<UserProgress> {
    try {
      console.log('📡 Appel API getUserProgress...');
      console.log('🔗 URL:', API_ENDPOINTS.PROGRESS.GET);
      
      const response = await api.get(API_ENDPOINTS.PROGRESS.GET);
      console.log('✅ Réponse API reçue:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('❌ Erreur lors de la récupération de la progression:', error);
      console.error('🔍 Détails erreur:', {
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data,
        url: error.config?.url
      });
      
      // Retourner une progression par défaut en cas d'erreur
      console.log('🔄 Retour aux données par défaut');
      return this.getDefaultProgress();
    }
  }

  async completeLesson(lessonName: string, score: number, timeSpent: number): Promise<UserProgress> {
    try {
      const response = await api.post(API_ENDPOINTS.PROGRESS.COMPLETE_LESSON, {
        lesson_name: lessonName,
        score,
        time_spent: timeSpent
      });
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la completion de la leçon:', error);
      throw error;
    }
  }

  async completeGame(gameName: string, score: number, timeSpent: number): Promise<UserProgress> {
    try {
      const response = await api.post(API_ENDPOINTS.PROGRESS.COMPLETE_GAME, {
        game_name: gameName,
        score,
        time_spent: timeSpent
      });
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la completion du jeu:', error);
      throw error;
    }
  }

  async updateProgress(progressData: Partial<UserProgress>): Promise<UserProgress> {
    try {
      const response = await api.put(API_ENDPOINTS.PROGRESS.UPDATE, progressData);
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la mise à jour de la progression:', error);
      throw error;
    }
  }

  async resetProgress(): Promise<UserProgress> {
    try {
      const response = await api.post(API_ENDPOINTS.PROGRESS.RESET);
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la remise à zéro de la progression:', error);
      throw error;
    }
  }

  async trackActivity(
    activityType: 'lesson' | 'game' | 'quiz' | 'exercise', 
    activityId: number, 
    activityName: string, 
    score?: number, 
    timeSpent: number = 0, 
    completed: boolean = false
  ): Promise<UserProgress> {
    try {
      const response = await api.post(API_ENDPOINTS.PROGRESS.TRACK_ACTIVITY, {
        activity_type: activityType,
        activity_id: activityId,
        activity_name: activityName,
        score,
        time_spent: timeSpent,
        completed
      });
      return response.data;
    } catch (error) {
      console.error('Erreur lors du tracking de l\'activité:', error);
      throw error;
    }
  }

  getDefaultProgress(): UserProgress {
    return {
      id: 0,
      name: "Explorateur d'IA",
      level: 3,
      xp: 275,
      xp_to_next_level: 500,
      streak: 5,
      lessons_completed: 3,
      total_lessons: 9,
      time_spent: 45,
      badges: [
        {
          id: 1,
          name: 'Premier Pas',
          description: 'A complété sa première leçon d\'IA',
          icon: '🚀',
          unlocked_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 2,
          name: 'Curieux',
          description: 'A exploré 3 modules différents',
          icon: '🔍',
          unlocked_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 3,
          name: 'Persévérant',
          description: 'A maintenu un streak de 5 jours',
          icon: '🔥',
          unlocked_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
        }
      ],
      recent_activities: [
        {
          id: 1,
          name: 'Module 1: Qu\'est-ce que l\'IA ?',
          type: 'lesson',
          score: 85,
          xp: 25,
          date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 2,
          name: 'IA Treasure Hunt',
          type: 'game',
          score: 92,
          xp: 30,
          date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 3,
          name: 'Module 2: L\'IA dans notre quotidien',
          type: 'lesson',
          score: 78,
          xp: 20,
          date: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString()
        }
      ],
      goals: [
        {
          id: 1,
          name: 'Première leçon',
          description: 'Complète ta première leçon',
          current: 1,
          target: 1,
          xp_reward: 50,
          completed: true
        },
        {
          id: 2,
          name: 'Apprenti',
          description: 'Complète 5 leçons',
          current: 3,
          target: 5,
          xp_reward: 100,
          completed: false
        },
        {
          id: 3,
          name: 'Étudiant',
          description: 'Complète 10 leçons',
          current: 3,
          target: 10,
          xp_reward: 200,
          completed: false
        },
        {
          id: 4,
          name: 'Gamer',
          description: 'Joue à 3 jeux différents',
          current: 1,
          target: 3,
          xp_reward: 75,
          completed: false
        }
      ],
      achievements: [
        {
          id: 1,
          name: 'Débutant',
          description: 'Complète ta première leçon',
          icon: '🌟',
          unlocked: true,
          unlocked_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 2,
          name: 'Curieux',
          description: 'Passe 30 minutes à apprendre',
          icon: '🔍',
          unlocked: true,
          unlocked_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 3,
          name: 'Persévérant',
          description: 'Maintiens un streak de 3 jours',
          icon: '🔥',
          unlocked: true,
          unlocked_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 4,
          name: 'Explorateur',
          description: 'Découvre 3 modules différents',
          icon: '🗺️',
          unlocked: false
        },
        {
          id: 5,
          name: 'Gamer',
          description: 'Joue à 5 jeux différents',
          icon: '🎮',
          unlocked: false
        }
      ],
      activity_progress: [],
      completed_lessons: [
        {
          id: 1,
          lesson_name: "Module 1: Introduction à l'IA",
          lesson_id: 1,
          score: 85,
          time_spent: 15,
          completed_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 2,
          lesson_name: "Module 2: L'IA dans notre quotidien",
          lesson_id: 2,
          score: 78,
          time_spent: 12,
          completed_at: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 3,
          lesson_name: "Module 3: Les bases du Machine Learning",
          lesson_id: 3,
          score: 92,
          time_spent: 18,
          completed_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
        }
      ],
      activity_summary: {
        total_activities: 3,
        completed_activities: 3,
        in_progress_activities: 0,
        not_started_activities: 6,
        by_type: {
          lesson: { total: 9, completed: 3, in_progress: 0 }
        }
      },
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
  }
}

export const progressService = new ProgressService();
