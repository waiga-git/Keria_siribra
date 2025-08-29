// Configuration des types avec approche flexible
// Utilise allowAny pour une meilleure flexibilité des APIs

export type AllowAny = any;

// Types d'authentification corrigés
export interface AuthUser {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  is_staff: boolean;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: AuthUser;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  password_confirm: string;
  first_name: string;
  last_name: string;
}

// Configuration des types d'API
export const API_TYPES = {
  // Types stricts pour les données critiques
  STRICT: {
    USER: 'strict_user',
    AUTH: 'strict_auth',
    LESSON: 'strict_lesson',
    GAME: 'strict_game',
    QUIZ: 'strict_quiz',
  },
  
  // Types flexibles pour les données dynamiques
  FLEXIBLE: {
    USER: 'flexible_user',
    AUTH: 'flexible_auth',
    LESSON: 'flexible_lesson',
    GAME: 'flexible_game',
    QUIZ: 'flexible_quiz',
    CATEGORY: 'flexible_category',
    STATISTICS: 'flexible_statistics',
  },
  
  // Types pour les réponses d'API génériques
  RESPONSE: {
    SUCCESS: 'success_response',
    ERROR: 'error_response',
    PAGINATED: 'paginated_response',
    LIST: 'list_response',
  }
};

// Types de base avec allowAny
export interface BaseEntity {
  id: number;
  created_at: string;
  updated_at: string;
  [key: string]: AllowAny; // Permet des propriétés dynamiques
}

// Types d'API avec validation optionnelle
export interface ApiResponse<T = AllowAny> {
  data: T;
  message?: string;
  status: 'success' | 'error' | 'warning';
  timestamp: string;
  [key: string]: AllowAny;
}

export interface PaginatedResponse<T = AllowAny> {
  results: T[];
  count: number;
  next?: string;
  previous?: string;
  page: number;
  page_size: number;
  [key: string]: AllowAny;
}

// Types d'erreur flexibles
export interface ApiError {
  message: string;
  code?: string;
  details?: AllowAny;
  [key: string]: AllowAny;
}

// Configuration des validations
export const VALIDATION_CONFIG = {
  // Activer/désactiver la validation stricte
  STRICT_VALIDATION: false,
  
  // Validation optionnelle pour certains champs
  OPTIONAL_FIELDS: [
    'image_url',
    'description',
    'metadata',
    'settings',
    'preferences'
  ],
  
  // Champs toujours requis
  REQUIRED_FIELDS: [
    'id',
    'title',
    'created_at'
  ],
  
  // Types de validation
  VALIDATION_TYPES: {
    NONE: 'none',
    BASIC: 'basic',
    STRICT: 'strict',
    CUSTOM: 'custom'
  }
};

// Fonctions utilitaires pour la gestion des types
export const TypeUtils = {
  // Vérifier si un objet a une propriété
  hasProperty: (obj: AllowAny, prop: string): boolean => {
    return obj && typeof obj === 'object' && prop in obj;
  },
  
  // Obtenir une propriété avec valeur par défaut
  getProperty: <T>(obj: AllowAny, prop: string, defaultValue: T): T => {
    return TypeUtils.hasProperty(obj, prop) ? obj[prop] : defaultValue;
  },
  
  // Valider la structure d'un objet
  validateStructure: (obj: AllowAny, requiredFields: string[]): boolean => {
    if (!obj || typeof obj !== 'object') return false;
    
    return requiredFields.every(field => 
      TypeUtils.hasProperty(obj, field) && obj[field] !== undefined
    );
  },
  
  // Convertir un objet en type spécifique avec validation
  safeCast: <T>(obj: AllowAny, validator?: (data: AllowAny) => boolean): T => {
    if (validator && !validator(obj)) {
      throw new Error('Validation failed for data casting');
    }
    return obj as T;
  },
  
  // Créer un objet avec des propriétés par défaut
  withDefaults: <T extends Record<string, AllowAny>>(
    obj: AllowAny, 
    defaults: T
  ): T => {
    const result = { ...defaults };
    
    if (obj && typeof obj === 'object') {
      Object.keys(obj).forEach(key => {
        if (obj[key] !== undefined) {
          (result as any)[key] = obj[key];
        }
      });
    }
    
    return result;
  }
};

// Types d'API avec approche flexible
export type FlexibleUser = BaseEntity & {
  email: string;
  first_name: string;
  last_name: string;
  [key: string]: AllowAny;
};

export type FlexibleLesson = BaseEntity & {
  title: string;
  description: string;
  content: string;
  difficulty: string;
  category: string;
  [key: string]: AllowAny;
};

export type FlexibleGame = BaseEntity & {
  title: string;
  description: string;
  category: string;
  difficulty: string;
  [key: string]: AllowAny;
};

export type FlexibleQuiz = BaseEntity & {
  title: string;
  description: string;
  difficulty: string;
  [key: string]: AllowAny;
};

export type FlexibleCategory = BaseEntity & {
  name: string;
  slug: string;
  description: string;
  [key: string]: AllowAny;
};

// Configuration des types par défaut (noms des types)
export const DEFAULT_TYPE_NAMES = {
  USER: 'FlexibleUser',
  LESSON: 'FlexibleLesson',
  GAME: 'FlexibleGame',
  QUIZ: 'FlexibleQuiz',
  CATEGORY: 'FlexibleCategory',
  RESPONSE: 'ApiResponse',
  PAGINATED: 'PaginatedResponse',
  ERROR: 'ApiError'
};
