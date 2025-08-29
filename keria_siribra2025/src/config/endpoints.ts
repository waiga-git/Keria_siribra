// Configuration centralisée des endpoints de l'API
// Modifiez ces valeurs pour correspondre à votre backend Django

export const API_ENDPOINTS = {
  // Endpoints d'authentification
  AUTH: {
    LOGIN: '/authentifications/login/',
    REGISTER: '/authentifications/register/',
    LOGOUT: '/authentifications/logout/',
    ME: '/authentifications/me/',
  },

  // Endpoints des leçons
  LESSONS: {
    LIST: '/lessons/lessons/', // Endpoint pour lister toutes les leçons
    DETAIL: (id: number | string) => `/lessons/lesson/${id}/`,
    CREATE: '/lessons/lessons/',
    UPDATE: (id: number | string) => `/lessons/lessons/${id}/`,
    DELETE: (id: number | string) => `/lessons/lessons/${id}/`,
    PROGRESS: (id: number | string) => `/lessons/lesson/${id}/progress/`,
    COMPLETE: (id: number | string) => `/lessons/lesson/complete/`,
    SEARCH: '/lessons/lessons/search/',
    BY_CATEGORY: (category: string) => `/lessons/lessons/category/${category}/`,
    BY_DIFFICULTY: (difficulty: string) => `/lessons/lessons/difficulty/${difficulty}/`,
  },

  // Endpoints des jeux
  GAMES: {
    LIST: '/jeux/games/',
    DETAIL: (id: number | string) => `/jeux/games/${id}/`,
    CREATE: '/jeux/games/',
    UPDATE: (id: number | string) => `/jeux/games/${id}/`,
    DELETE: (id: number | string) => `/jeux/games/${id}/`,
    START: (id: number | string) => `/jeux/games/${id}/start/`,
    COMPLETE: (id: number | string) => `/jeux/games/${id}/complete/`,
    SCORES: (id: number | string) => `/jeux/games/${id}/scores/`,
    SUBMIT_SCORE: (id: number | string) => `/jeux/games/${id}/scores/submit/`,
    LEADERBOARD: (id: number | string) => `/jeux/games/${id}/leaderboard/`,
    BY_CATEGORY: (category: string) => `/jeux/games/category/${category}/`,
    BY_AGE: (minAge: number, maxAge: number) => `/jeux/games/age/${minAge}-${maxAge}/`,
  },

  // Endpoints des quiz (à créer dans le backend)
  QUIZZES: {
    LIST: '/quizzes/',
    DETAIL: (id: number | string) => `/quizzes/${id}/`,
    CREATE: '/quizzes/',
    UPDATE: (id: number | string) => `/quizzes/${id}/`,
    DELETE: (id: number | string) => `/quizzes/${id}/`,
    QUESTIONS: (id: number | string) => `/quizzes/${id}/questions/`,
    ATTEMPTS: (id: number | string) => `/quizzes/${id}/attempts/`,
    SUBMIT_ATTEMPT: (id: number | string) => `/quizzes/${id}/attempts/submit/`,
    RESULTS: (id: number | string) => `/quizzes/${id}/results/`,
    BY_LESSON: (lessonId: number | string) => `/quizzes/lesson/${lessonId}/`,
  },

  // Endpoints de progression
  PROGRESS: {
    GET: '/progress/progress/',
    COMPLETE_LESSON: '/progress/progress/complete-lesson/',
    COMPLETE_GAME: '/progress/progress/complete-game/',
    TRACK_ACTIVITY: '/progress/progress/track-activity/',
    UPDATE: '/progress/progress/update/',
    RESET: '/progress/progress/reset/',
  },

  // Endpoints des utilisateurs
  USERS: {
    PROFILE: '/users/profile/',
    UPDATE_PROFILE: '/users/profile/',
    STATISTICS: '/users/statistics/',
    ACHIEVEMENTS: '/users/achievements/',
    PROGRESS: '/users/progress/',
    SETTINGS: '/users/settings/',
    PREFERENCES: '/users/preferences/',
    AVATAR: '/users/avatar/',
    BY_ID: (id: number | string) => `/users/${id}/`,
  },

  // Endpoints des catégories
  CATEGORIES: {
    LIST: '/categories/',
    DETAIL: (id: number | string) => `/categories/${id}/`,
    LESSONS: (id: number | string) => `/categories/${id}/lessons/`,
    GAMES: (id: number | string) => `/categories/${id}/games/`,
  },

  // Endpoints des statistiques
  STATISTICS: {
    GLOBAL: '/statistics/global/',
    USER: (userId: number | string) => `/statistics/user/${userId}/`,
    LESSONS: '/statistics/lessons/',
    GAMES: '/statistics/games/',
    QUIZZES: '/statistics/quizzes/',
  },

  // Endpoints des fichiers et médias
  MEDIA: {
    UPLOAD: '/media/upload/',
    DOWNLOAD: (filename: string) => `/media/download/${filename}/`,
    IMAGES: '/media/images/',
    VIDEOS: '/media/videos/',
    DOCUMENTS: '/media/documents/',
  },

  // Endpoints de recherche
  SEARCH: {
    GLOBAL: '/search/',
    LESSONS: '/search/lessons/',
    GAMES: '/search/games/',
    USERS: '/search/users/',
    ADVANCED: '/search/advanced/',
  },

  // Endpoints de notifications
  NOTIFICATIONS: {
    LIST: '/notifications/',
    MARK_READ: (id: number | string) => `/notifications/${id}/read/`,
    MARK_ALL_READ: '/notifications/mark-all-read/',
    SETTINGS: '/notifications/settings/',
  },

  // Endpoints de feedback
  FEEDBACK: {
    SUBMIT: '/feedback/',
    LIST: '/feedback/',
    RESPOND: (id: number | string) => `/feedback/${id}/respond/`,
  },
};

// Configuration des méthodes HTTP par défaut
export const HTTP_METHODS = {
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  PATCH: 'PATCH',
  DELETE: 'DELETE',
  OPTIONS: 'OPTIONS',
  HEAD: 'HEAD',
};

// Configuration des en-têtes par défaut
export const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
  'Accept': 'application/json',
  'X-Requested-With': 'XMLHttpRequest',
};

// Configuration des codes de statut HTTP
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  METHOD_NOT_ALLOWED: 405,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
};

// Configuration des messages d'erreur par défaut
export const ERROR_MESSAGES = {
  [HTTP_STATUS.BAD_REQUEST]: 'Requête invalide',
  [HTTP_STATUS.UNAUTHORIZED]: 'Non autorisé',
  [HTTP_STATUS.FORBIDDEN]: 'Accès interdit',
  [HTTP_STATUS.NOT_FOUND]: 'Ressource non trouvée',
  [HTTP_STATUS.METHOD_NOT_ALLOWED]: 'Méthode non autorisée',
  [HTTP_STATUS.CONFLICT]: 'Conflit de données',
  [HTTP_STATUS.UNPROCESSABLE_ENTITY]: 'Données invalides',
  [HTTP_STATUS.INTERNAL_SERVER_ERROR]: 'Erreur interne du serveur',
  [HTTP_STATUS.SERVICE_UNAVAILABLE]: 'Service indisponible',
  DEFAULT: 'Une erreur est survenue',
};

// Configuration des timeouts
export const TIMEOUTS = {
  REQUEST: 10000, // 10 secondes
  UPLOAD: 30000, // 30 secondes
  DOWNLOAD: 60000, // 1 minute
  LONG_OPERATION: 120000, // 2 minutes
};

// Configuration des tentatives de reconnexion
export const RETRY_CONFIG = {
  MAX_ATTEMPTS: 3,
  DELAY: 1000, // 1 seconde
  BACKOFF_MULTIPLIER: 2,
  MAX_DELAY: 10000, // 10 secondes
};

// Fonctions utilitaires pour les endpoints
export const buildUrl = (baseUrl: string, endpoint: string, params?: Record<string, any>): string => {
  let url = `${baseUrl}${endpoint}`;
  
  if (params) {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        queryParams.append(key, String(value));
      }
    });
    
    const queryString = queryParams.toString();
    if (queryString) {
      url += `?${queryString}`;
    }
  }
  
  return url;
};

export const buildPathParams = (endpoint: string, params: Record<string, any>): string => {
  let result = endpoint;
  
  Object.entries(params).forEach(([key, value]) => {
    result = result.replace(`:${key}`, String(value));
  });
  
  return result;
};

// Export par défaut
export default API_ENDPOINTS;
