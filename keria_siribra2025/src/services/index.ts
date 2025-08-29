// Export des services
export { default as authService } from './authService';
export { default as lessonService } from './lessonService';
export { default as gameService } from './gameService';
export { default as quizService } from './quizService';
export { default as userService } from './userService';
export { default as categoryService } from './categoryService';
export { default as flexibleService } from './flexibleService';

// Export des services mock
export { 
  mockLessonService, 
  mockGameService, 
  mockAuthService
} from './mockServices';

// Export des types d'authentification
export type { 
  AuthResponse, 
  LoginData, 
  RegisterData, 
  AuthUser 
} from '@/config/types';

// Export des types des services
export type { Lesson, LessonProgress } from './lessonService';
export type { Game, GameScore } from './gameService';
export type { Quiz, QuizQuestion, QuizAttempt } from './quizService';
export type { UserProfile, UpdateProfileData, UserAchievement, UserBadge, UserStats } from './userService';
export type { Category } from './categoryService';

// Export des types d'API génériques
export type { 
  ApiResponse, 
  PaginatedResponse, 
  ApiError, 
  BaseEntity,
  AllowAny 
} from '@/config/types';
