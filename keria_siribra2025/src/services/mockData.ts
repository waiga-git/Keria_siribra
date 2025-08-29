import { Lesson, Game, Quiz, User } from './index';

// Données mock pour les leçons
export const mockLessons: Lesson[] = [
  {
    id: 1,
    title: "Qu'est-ce que l'IA ?",
    description: "Découvre ce qu'est l'intelligence artificielle et comment elle fonctionne !",
    content: "L'intelligence artificielle (IA) est une technologie qui permet aux ordinateurs de simuler l'intelligence humaine...",
    difficulty: "beginner",
    category: "introduction",
    duration: 15,
    image_url: "/images/ai-intro.jpg",
    created_at: "2024-01-15T10:00:00Z",
    updated_at: "2024-01-15T10:00:00Z"
  },
  {
    id: 2,
    title: "Comment les robots apprennent",
    description: "Comprends comment les robots peuvent apprendre comme toi !",
    content: "L'apprentissage machine est une branche de l'IA qui permet aux systèmes d'apprendre à partir de données...",
    difficulty: "beginner",
    category: "machine-learning",
    duration: 20,
    image_url: "/images/robot-learning.jpg",
    created_at: "2024-01-15T11:00:00Z",
    updated_at: "2024-01-15T11:00:00Z"
  },
  {
    id: 3,
    title: "Les réseaux de neurones",
    description: "Découvre comment l'IA s'inspire du cerveau humain !",
    content: "Les réseaux de neurones artificiels sont inspirés du fonctionnement du cerveau humain...",
    difficulty: "intermediate",
    category: "neural-networks",
    duration: 25,
    image_url: "/images/neural-network.jpg",
    created_at: "2024-01-15T12:00:00Z",
    updated_at: "2024-01-15T12:00:00Z"
  },
  {
    id: 4,
    title: "Créer ton premier modèle",
    description: "Crée ton premier petit projet d'intelligence artificielle !",
    content: "Dans cette leçon pratique, tu vas créer ton premier modèle d'IA simple...",
    difficulty: "intermediate",
    category: "practical",
    duration: 30,
    image_url: "/images/first-model.jpg",
    created_at: "2024-01-15T13:00:00Z",
    updated_at: "2024-01-15T13:00:00Z"
  },
  {
    id: 5,
    title: "Éthique et IA Responsable",
    description: "Apprends à utiliser l'IA de façon responsable et à comprendre les enjeux éthiques !",
    content: "L'IA pose des questions importantes sur l'éthique et la responsabilité...",
    difficulty: "beginner",
    category: "ethics",
    duration: 20,
    image_url: "/images/ai-ethics.jpg",
    created_at: "2024-01-15T14:00:00Z",
    updated_at: "2024-01-15T14:00:00Z"
  },
  {
    id: 6,
    title: "La vision par ordinateur",
    description: "Découvre comment les ordinateurs peuvent voir et comprendre les images et vidéos !",
    content: "La vision par ordinateur est une branche de l'IA qui traite et analyse les images...",
    difficulty: "advanced",
    category: "computer-vision",
    duration: 30,
    image_url: "/images/computer-vision.jpg",
    created_at: "2024-01-15T15:00:00Z",
    updated_at: "2024-01-15T15:00:00Z"
  },
  {
    id: 7,
    title: "L'IA et la créativité",
    description: "Explore comment l'IA peut générer de l'art, de la musique et des histoires originales !",
    content: "L'IA créative peut générer du contenu artistique original...",
    difficulty: "intermediate",
    category: "creativity",
    duration: 25,
    image_url: "/images/ai-creativity.jpg",
    created_at: "2024-01-15T16:00:00Z",
    updated_at: "2024-01-15T16:00:00Z"
  },
  {
    id: 8,
    title: "Construire un assistant vocal",
    description: "Apprends comment fonctionnent les assistants vocaux et comment ils comprennent le langage !",
    content: "Les assistants vocaux utilisent le traitement du langage naturel...",
    difficulty: "advanced",
    category: "nlp",
    duration: 35,
    image_url: "/images/voice-assistant.jpg",
    created_at: "2024-01-15T17:00:00Z",
    updated_at: "2024-01-15T17:00:00Z"
  }
];

// Données mock pour les jeux
export const mockGames: Game[] = [
  {
    id: 1,
    title: "Trie comme une IA",
    description: "Aide le robot à trier des objets en fonction de leur forme, couleur et taille, comme le ferait une intelligence artificielle. Apprends les bases de la classification !",
    category: "classification",
    difficulty: "beginner",
    min_age: 6,
    max_age: 9,
    duration: 10,
    image_url: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    game_url: "/games/classification-game",
    instructions: "Clique sur les objets et glisse-les dans la bonne catégorie. Attention au temps !",
    learning_objectives: ["Classification", "Observation", "Logique"],
    created_at: "2024-01-15T10:00:00Z",
    updated_at: "2024-01-15T10:00:00Z"
  },
  {
    id: 2,
    title: "Devine l'image",
    description: "L'IA a dessiné une image, mais elle ne la montre que petit à petit. Pourras-tu deviner ce qu'elle représente avant la fin du temps imparti ?",
    category: "recognition",
    difficulty: "intermediate",
    min_age: 7,
    max_age: 10,
    duration: 15,
    image_url: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    game_url: "/games/image-guessing",
    instructions: "Regarde l'image qui apparaît progressivement et devine ce que c'est !",
    learning_objectives: ["Reconnaissance visuelle", "Rapidité", "Déduction"],
    created_at: "2024-01-15T11:00:00Z",
    updated_at: "2024-01-15T11:00:00Z"
  },
  {
    id: 3,
    title: "Crée ton robot",
    description: "Construis et programme ton propre robot virtuel ! Définis ses actions, ses réponses et son apparence.",
    category: "programming",
    difficulty: "advanced",
    min_age: 8,
    max_age: 12,
    duration: 25,
    image_url: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    game_url: "/games/robot-builder",
    instructions: "Utilise les blocs de programmation pour créer ton robot et le tester !",
    learning_objectives: ["Programmation", "Créativité", "Logique"],
    created_at: "2024-01-15T12:00:00Z",
    updated_at: "2024-01-15T12:00:00Z"
  },
  {
    id: 4,
    title: "L'IA détective",
    description: "Résous des enquêtes mystérieuses en analysant des indices comme le ferait une intelligence artificielle.",
    category: "detective",
    difficulty: "intermediate",
    min_age: 9,
    max_age: 12,
    duration: 20,
    image_url: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    game_url: "/games/ai-detective",
    instructions: "Analyse les indices et utilise la logique pour résoudre l'enquête !",
    learning_objectives: ["Analyse", "Déduction", "Logique"],
    created_at: "2024-01-15T13:00:00Z",
    updated_at: "2024-01-15T13:00:00Z"
  },
  {
    id: 5,
    title: "Course d'apprentissage",
    description: "Entraîne ton IA de course et fais-la progresser à chaque partie ! Plus tu joues, plus ton IA apprend.",
    category: "racing",
    difficulty: "beginner",
    min_age: 7,
    max_age: 11,
    duration: 15,
    image_url: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    game_url: "/games/ai-racing",
    instructions: "Guide ton IA à travers le parcours et aide-la à apprendre !",
    learning_objectives: ["Stratégie", "Persévérance", "Apprentissage"],
    created_at: "2024-01-15T14:00:00Z",
    updated_at: "2024-01-15T14:00:00Z"
  },
  {
    id: 6,
    title: "L'IA compositeur",
    description: "Crée de la musique avec l'aide de l'intelligence artificielle ! Compose des mélodies et mixe des sons.",
    category: "music",
    difficulty: "intermediate",
    min_age: 8,
    max_age: 12,
    duration: 20,
    image_url: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    game_url: "/games/ai-composer",
    instructions: "Utilise l'IA pour générer des mélodies et compose ta propre musique !",
    learning_objectives: ["Créativité", "Musique", "IA générative"],
    created_at: "2024-01-15T15:00:00Z",
    updated_at: "2024-01-15T15:00:00Z"
  }
];

// Données mock pour les utilisateurs
export const mockUsers: User[] = [
  {
    id: 1,
    email: "enfant@exemple.com",
    first_name: "Alex",
    last_name: "Petit",
    is_staff: false,
    date_joined: "2024-01-01T09:00:00Z"
  },
  {
    id: 2,
    email: "parent@exemple.com",
    first_name: "Marie",
    last_name: "Parent",
    is_staff: false,
    date_joined: "2024-01-02T10:00:00Z"
  }
];

// Fonction pour simuler un délai réseau
export const simulateNetworkDelay = (ms: number = 1000): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

// Fonction pour simuler une erreur aléatoire (pour tester la gestion d'erreurs)
export const simulateRandomError = (errorRate: number = 0.1): boolean => {
  return Math.random() < errorRate;
};
