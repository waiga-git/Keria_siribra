// Configuration des services
export const SERVICES_CONFIG = {
  // Basculer entre les services mock et les vrais services
  USE_MOCK_SERVICES: false, // Backend Django maintenant accessible !
  
  // Configuration de l'API
  API: {
    BASE_URL: 'http://127.0.0.1:8000/api',
    TIMEOUT: 10000, // 10 secondes
    RETRY_ATTEMPTS: 3,
  },
  
  // Configuration des services mock
  MOCK: {
    NETWORK_DELAY: {
      MIN: 500, // délai minimum en ms
      MAX: 1500, // délai maximum en ms
    },
    ERROR_RATE: 0.1, // 10% de chance d'erreur
  },
  
  // Configuration des fonctionnalités
  FEATURES: {
    SEARCH: {
      AUTO_SEARCH_DELAY: 500, // délai avant recherche automatique
      MIN_QUERY_LENGTH: 2, // longueur minimale pour déclencher la recherche
    },
    PAGINATION: {
      DEFAULT_PAGE_SIZE: 12,
      MAX_PAGE_SIZE: 50,
    },
    CACHE: {
      ENABLED: true,
      TTL: 5 * 60 * 1000, // 5 minutes
    },
  },
  
  // Configuration des catégories et difficultés
  CATEGORIES: {
    LESSONS: [
      'introduction',
      'machine-learning', 
      'neural-networks',
      'practical',
      'ethics',
      'computer-vision',
      'creativity',
      'nlp'
    ],
    GAMES: [
      'classification',
      'recognition',
      'programming',
      'detective',
      'racing',
      'music',
      'puzzle',
      'strategy'
    ]
  },
  
  DIFFICULTIES: [
    'beginner',
    'intermediate', 
    'advanced'
  ],
  
  // Configuration des âges pour les jeux
  AGE_RANGES: {
    MIN: 3,
    MAX: 18,
    PRESETS: [
      { label: '3-5 ans', min: 3, max: 5 },
      { label: '6-8 ans', min: 6, max: 8 },
      { label: '9-11 ans', min: 9, max: 11 },
      { label: '12-14 ans', min: 12, max: 14 },
      { label: '15-18 ans', min: 15, max: 18 },
    ]
  },
  
  // Configuration des couleurs par catégorie
  CATEGORY_COLORS: {
    // Leçons
    'introduction': 'bg-kid-yellow',
    'machine-learning': 'bg-kid-green',
    'neural-networks': 'bg-kid-pink',
    'practical': 'bg-kid-purple',
    'ethics': 'bg-kid-blue/20',
    'computer-vision': 'bg-kid-blue',
    'creativity': 'bg-kid-pink',
    'nlp': 'bg-kid-green',
    
    // Jeux
    'classification': 'bg-kid-orange',
    'recognition': 'bg-kid-purple',
    'programming': 'bg-kid-green',
    'detective': 'bg-kid-blue',
    'racing': 'bg-kid-pink',
    'music': 'bg-kid-yellow',
    'puzzle': 'bg-kid-purple',
    'strategy': 'bg-kid-green',
  },
  
  // Configuration des icônes par catégorie
  CATEGORY_ICONS: {
    // Leçons
    'introduction': 'Brain',
    'machine-learning': 'Bot',
    'neural-networks': 'Layers',
    'practical': 'Puzzle',
    'ethics': 'Shield',
    'computer-vision': 'Video',
    'creativity': 'Star',
    'nlp': 'Headphones',
    
    // Jeux
    'classification': 'Brain',
    'recognition': 'Eye',
    'programming': 'Code',
    'detective': 'Search',
    'racing': 'Zap',
    'music': 'Music',
    'puzzle': 'Puzzle',
    'strategy': 'Target',
  },
  
  // Configuration des labels de catégorie
  CATEGORY_LABELS: {
    // Leçons
    'introduction': 'Introduction',
    'machine-learning': 'Apprentissage Machine',
    'neural-networks': 'Réseaux de Neurones',
    'practical': 'Pratique',
    'ethics': 'Éthique',
    'computer-vision': 'Vision par Ordinateur',
    'creativity': 'Créativité',
    'nlp': 'Traitement du Langage',
    
    // Jeux
    'classification': 'Classification',
    'recognition': 'Reconnaissance',
    'programming': 'Programmation',
    'detective': 'Enquête',
    'racing': 'Course',
    'music': 'Musique',
    'puzzle': 'Puzzle',
    'strategy': 'Stratégie',
  },
  
  // Configuration des labels de difficulté
  DIFFICULTY_LABELS: {
    'beginner': 'Débutant',
    'intermediate': 'Intermédiaire',
    'advanced': 'Avancé',
  },
  
  // Configuration des couleurs de difficulté
  DIFFICULTY_COLORS: {
    'beginner': 'bg-green-100 text-green-800',
    'intermediate': 'bg-yellow-100 text-yellow-800',
    'advanced': 'bg-red-100 text-red-800',
  },
};

// Fonctions utilitaires
export const getCategoryColor = (category: string): string => {
  return SERVICES_CONFIG.CATEGORY_COLORS[category] || 'bg-gray-100';
};

export const getCategoryIcon = (category: string): string => {
  return SERVICES_CONFIG.CATEGORY_ICONS[category] || 'BookOpen';
};

export const getCategoryLabel = (category: string): string => {
  return SERVICES_CONFIG.CATEGORY_LABELS[category] || category;
};

export const getDifficultyLabel = (difficulty: string): string => {
  return SERVICES_CONFIG.DIFFICULTY_LABELS[difficulty] || difficulty;
};

export const getDifficultyColor = (difficulty: string): string => {
  return SERVICES_CONFIG.DIFFICULTY_COLORS[difficulty] || 'bg-gray-100 text-gray-800';
};

// Configuration de l'environnement
export const ENV_CONFIG = {
  IS_DEVELOPMENT: process.env.NODE_ENV === 'development',
  IS_PRODUCTION: process.env.NODE_ENV === 'production',
  IS_TEST: process.env.NODE_ENV === 'test',
};

// Configuration des routes
export const ROUTES = {
  HOME: '/',
  LESSONS: '/lessons',
  LESSON_DETAIL: '/lessons/:id',
  GAMES: '/games',
  GAME_DETAIL: '/games/:id',
  AUTH: '/auth',
  PROFILE: '/profile',
  PROGRESS: '/progress',
  ABOUT: '/about',
};

// Configuration des messages d'erreur
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Erreur de connexion au serveur',
  NOT_FOUND: 'Ressource non trouvée',
  UNAUTHORIZED: 'Vous devez être connecté pour accéder à cette ressource',
  FORBIDDEN: 'Vous n\'avez pas les permissions nécessaires',
  VALIDATION_ERROR: 'Données invalides',
  SERVER_ERROR: 'Erreur interne du serveur',
  TIMEOUT_ERROR: 'La requête a pris trop de temps',
};

// Configuration des messages de succès
export const SUCCESS_MESSAGES = {
  LESSON_COMPLETED: 'Félicitations ! Vous avez terminé cette leçon',
  GAME_COMPLETED: 'Excellent ! Vous avez terminé ce jeu',
  PROFILE_UPDATED: 'Profil mis à jour avec succès',
  PASSWORD_CHANGED: 'Mot de passe modifié avec succès',
  ACCOUNT_CREATED: 'Compte créé avec succès',
  LOGIN_SUCCESS: 'Connexion réussie',
  LOGOUT_SUCCESS: 'Déconnexion réussie',
};
