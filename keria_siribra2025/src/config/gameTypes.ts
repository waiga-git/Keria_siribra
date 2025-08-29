export interface GameType {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedTime: number;
  minAge: number;
  maxAge: number;
  skills: string[];
  learningObjectives: string[];
}

export const GAME_TYPES: { [key: string]: GameType } = {
  interactive_hunt: {
    id: 'interactive_hunt',
    name: 'Chasse au trésor IA',
    description: 'Trouve des objets avec de l\'IA dans ta maison',
    icon: '🔍',
    color: 'blue',
    difficulty: 'easy',
    estimatedTime: 5,
    minAge: 6,
    maxAge: 12,
    skills: ['Observation', 'Reconnaissance', 'Analyse'],
    learningObjectives: [
      'Identifier l\'IA dans le quotidien',
      'Comprendre les applications pratiques',
      'Développer l\'esprit d\'observation'
    ]
  },

  timeline_builder: {
    id: 'timeline_builder',
    name: 'Ma journée avec l\'IA',
    description: 'Crée ta timeline d\'une journée type en identifiant quand tu uses l\'IA',
    icon: '⏰',
    color: 'green',
    difficulty: 'easy',
    estimatedTime: 7,
    minAge: 7,
    maxAge: 12,
    skills: ['Organisation', 'Réflexion', 'Planification'],
    learningObjectives: [
      'Comprendre l\'omniprésence de l\'IA',
      'Organiser des informations chronologiques',
      'Analyser l\'impact de l\'IA sur la vie quotidienne'
    ]
  },

  robot_training: {
    id: 'robot_training',
    name: 'L\'École des Robots',
    description: 'Entraîne ton robot virtuel à reconnaître les formes',
    icon: '🤖',
    color: 'purple',
    difficulty: 'medium',
    estimatedTime: 10,
    minAge: 8,
    maxAge: 12,
    skills: ['Logique', 'Patience', 'Analyse'],
    learningObjectives: [
      'Comprendre l\'apprentissage supervisé',
      'Expérimenter avec l\'apprentissage par renforcement',
      'Développer la pensée logique'
    ]
  },

  neural_network_builder: {
    id: 'neural_network_builder',
    name: 'Construis ton Cerveau d\'IA',
    description: 'Crée un réseau de neurones visuel pour comprendre comment l\'information voyage',
    icon: '🧠',
    color: 'indigo',
    difficulty: 'medium',
    estimatedTime: 12,
    minAge: 9,
    maxAge: 12,
    skills: ['Construction', 'Visualisation', 'Logique'],
    learningObjectives: [
      'Comprendre le fonctionnement des réseaux de neurones',
      'Visualiser le flux d\'information',
      'Apprendre la logique de l\'IA'
    ]
  },

  model_creator: {
    id: 'model_creator',
    name: 'Créer ton premier modèle',
    description: 'Crée un modèle d\'IA simple pour reconnaître les animaux',
    icon: '🔬',
    color: 'orange',
    difficulty: 'medium',
    estimatedTime: 15,
    minAge: 9,
    maxAge: 12,
    skills: ['Analyse', 'Créativité', 'Test'],
    learningObjectives: [
      'Comprendre le processus de création d\'un modèle',
      'Apprendre la collecte et l\'organisation des données',
      'Expérimenter avec l\'entraînement et le test'
    ]
  },

  character_designer: {
    id: 'character_designer',
    name: 'Concepteur de Personnages',
    description: 'Conçois un personnage de jeu intelligent avec de l\'IA',
    icon: '👤',
    color: 'pink',
    difficulty: 'medium',
    estimatedTime: 18,
    minAge: 10,
    maxAge: 12,
    skills: ['Créativité', 'Design', 'Programmation'],
    learningObjectives: [
      'Comprendre l\'IA dans les jeux vidéo',
      'Développer la créativité et l\'imagination',
      'Apprendre les concepts de programmation IA'
    ]
  },

  image_recognition: {
    id: 'image_recognition',
    name: 'Test de reconnaissance d\'images',
    description: 'Teste la reconnaissance d\'images avec l\'IA',
    icon: '📸',
    color: 'teal',
    difficulty: 'medium',
    estimatedTime: 8,
    minAge: 8,
    maxAge: 12,
    skills: ['Observation', 'Analyse', 'Test'],
    learningObjectives: [
      'Comprendre la vision par ordinateur',
      'Tester les capacités de reconnaissance d\'IA',
      'Développer l\'esprit critique'
    ]
  },

  ai_art_creator: {
    id: 'ai_art_creator',
    name: 'Créateur d\'Art IA',
    description: 'Crée de l\'art unique avec l\'intelligence artificielle',
    icon: '🎨',
    color: 'rose',
    difficulty: 'easy',
    estimatedTime: 20,
    minAge: 6,
    maxAge: 12,
    skills: ['Créativité', 'Art', 'Innovation'],
    learningObjectives: [
      'Explorer la créativité de l\'IA',
      'Développer l\'expression artistique',
      'Comprendre la collaboration humain-IA'
    ]
  },

  scenario_simulator: {
    id: 'scenario_simulator',
    name: 'Simulateur de Scénarios IA',
    description: 'Apprends à utiliser l\'IA de façon responsable',
    icon: '⚖️',
    color: 'amber',
    difficulty: 'hard',
    estimatedTime: 15,
    minAge: 10,
    maxAge: 12,
    skills: ['Réflexion', 'Éthique', 'Décision'],
    learningObjectives: [
      'Comprendre l\'utilisation responsable de l\'IA',
      'Développer la pensée éthique',
      'Apprendre la sécurité numérique'
    ]
  }
};

export const getGameType = (id: string): GameType | undefined => {
  return GAME_TYPES[id];
};

export const getAllGameTypes = (): GameType[] => {
  return Object.values(GAME_TYPES);
};

export const getGameTypesByDifficulty = (difficulty: 'easy' | 'medium' | 'hard'): GameType[] => {
  return getAllGameTypes().filter(game => game.difficulty === difficulty);
};

export const getGameTypesByAge = (age: number): GameType[] => {
  return getAllGameTypes().filter(game => age >= game.minAge && age <= game.maxAge);
};
