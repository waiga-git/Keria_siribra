import api from '@/lib/api';
import { User } from './authService';

export interface UserProfile extends User {
  avatar_url?: string;
  bio?: string;
  birth_date?: string;
  age?: number;
  grade_level?: string;
  school?: string;
  interests: string[];
  learning_goals: string[];
  preferred_difficulty: 'beginner' | 'intermediate' | 'advanced';
  daily_goal_minutes: number;
  notifications_enabled: boolean;
  email_notifications: boolean;
  push_notifications: boolean;
  created_at: string;
  updated_at: string;
}

export interface UpdateProfileData {
  first_name?: string;
  last_name?: string;
  bio?: string;
  birth_date?: string;
  grade_level?: string;
  school?: string;
  interests?: string[];
  learning_goals?: string[];
  preferred_difficulty?: 'beginner' | 'intermediate' | 'advanced';
  daily_goal_minutes?: number;
  notifications_enabled?: boolean;
  email_notifications?: boolean;
  push_notifications?: boolean;
}

export interface UserAchievement {
  id: number;
  user_id: number;
  achievement_type: string;
  title: string;
  description: string;
  icon_url?: string;
  earned_at: string;
  progress?: number;
  max_progress?: number;
}

export interface UserBadge {
  id: number;
  user_id: number;
  badge_type: string;
  title: string;
  description: string;
  icon_url?: string;
  earned_at: string;
  level: number;
}

export interface UserStats {
  total_lessons_completed: number;
  total_games_played: number;
  total_quizzes_taken: number;
  total_score: number;
  average_score: number;
  total_time_spent: number; // en minutes
  current_streak: number; // jours consécutifs
  longest_streak: number;
  achievements_count: number;
  badges_count: number;
  rank?: string;
  level: number;
  experience_points: number;
  experience_to_next_level: number;
}

class UserService {
  // Obtenir le profil complet de l'utilisateur
  async getUserProfile(): Promise<UserProfile> {
    const response = await api.get<UserProfile>('/users/profile/');
    return response.data;
  }

  // Mettre à jour le profil utilisateur
  async updateProfile(data: UpdateProfileData): Promise<UserProfile> {
    const response = await api.put<UserProfile>('/users/profile/', data);
    
    // Mettre à jour le localStorage
    const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
    const updatedUser = { ...currentUser, ...response.data };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    
    return response.data;
  }

  // Changer le mot de passe
  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    await api.post('/users/change-password/', {
      current_password: currentPassword,
      new_password: newPassword
    });
  }

  // Supprimer le compte
  async deleteAccount(password: string): Promise<void> {
    await api.post('/users/delete-account/', { password });
    // Nettoyer le localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  // Obtenir les statistiques de l'utilisateur
  async getUserStats(): Promise<UserStats> {
    const response = await api.get<UserStats>('/users/stats/');
    return response.data;
  }

  // Obtenir les réalisations de l'utilisateur
  async getUserAchievements(): Promise<UserAchievement[]> {
    const response = await api.get<UserAchievement[]>('/users/achievements/');
    return response.data;
  }

  // Obtenir les badges de l'utilisateur
  async getUserBadges(): Promise<UserBadge[]> {
    const response = await api.get<UserBadge[]>('/users/badges/');
    return response.data;
  }

  // Obtenir l'historique d'activité
  async getActivityHistory(limit: number = 50): Promise<{
    id: number;
    activity_type: string;
    title: string;
    description: string;
    timestamp: string;
    metadata?: any;
  }[]> {
    const response = await api.get(`/users/activity/?limit=${limit}`);
    return response.data;
  }

  // Obtenir les objectifs d'apprentissage
  async getLearningGoals(): Promise<{
    id: number;
    title: string;
    description: string;
    target_date?: string;
    completed: boolean;
    progress: number;
    created_at: string;
  }[]> {
    const response = await api.get('/users/learning-goals/');
    return response.data;
  }

  // Créer un nouvel objectif d'apprentissage
  async createLearningGoal(title: string, description: string, targetDate?: string): Promise<{
    id: number;
    title: string;
    description: string;
    target_date?: string;
    completed: boolean;
    progress: number;
    created_at: string;
  }> {
    const response = await api.post('/users/learning-goals/', {
      title,
      description,
      target_date: targetDate
    });
    return response.data;
  }

  // Mettre à jour un objectif d'apprentissage
  async updateLearningGoal(id: number, data: {
    title?: string;
    description?: string;
    target_date?: string;
    completed?: boolean;
    progress?: number;
  }): Promise<void> {
    await api.put(`/users/learning-goals/${id}/`, data);
  }

  // Supprimer un objectif d'apprentissage
  async deleteLearningGoal(id: number): Promise<void> {
    await api.delete(`/users/learning-goals/${id}/`);
  }

  // Obtenir les préférences de notification
  async getNotificationPreferences(): Promise<{
    notifications_enabled: boolean;
    email_notifications: boolean;
    push_notifications: boolean;
    daily_reminder: boolean;
    weekly_report: boolean;
    achievement_notifications: boolean;
  }> {
    const response = await api.get('/users/notifications/preferences/');
    return response.data;
  }

  // Mettre à jour les préférences de notification
  async updateNotificationPreferences(preferences: {
    notifications_enabled?: boolean;
    email_notifications?: boolean;
    push_notifications?: boolean;
    daily_reminder?: boolean;
    weekly_report?: boolean;
    achievement_notifications?: boolean;
  }): Promise<void> {
    await api.put('/users/notifications/preferences/', preferences);
  }

  // Obtenir le classement des utilisateurs
  async getLeaderboard(limit: number = 20): Promise<{
    rank: number;
    user: {
      id: number;
      first_name: string;
      last_name: string;
      avatar_url?: string;
    };
    score: number;
    level: number;
    experience_points: number;
  }[]> {
    const response = await api.get(`/users/leaderboard/?limit=${limit}`);
    return response.data;
  }

  // Rechercher des utilisateurs (pour les amis)
  async searchUsers(query: string): Promise<{
    id: number;
    first_name: string;
    last_name: string;
    avatar_url?: string;
    level: number;
    is_friend: boolean;
  }[]> {
    const response = await api.get(`/users/search/?q=${encodeURIComponent(query)}`);
    return response.data;
  }
}

export default new UserService();
