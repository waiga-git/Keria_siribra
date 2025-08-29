
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const FeaturedGames = () => {
  // Les vrais jeux de notre plateforme avec les mêmes émojis que la page jeux
  const games = [
    {
      id: 1,
      title: "Quiz des Animaux",
      description: "Devine quel animal se cache derrière chaque photo ! Un quiz amusant avec des images et des faits intéressants sur les animaux.",
      difficulty: "beginner",
      duration: "5-10 min",
      ageRange: "5-12 ans",
      emoji: "🦁",
      color: "from-kid-orange to-orange-500",
      objectives: ["Reconnaissance visuelle", "Culture générale", "Logique"],
      route: "/games/animal-quiz"
    },
    {
      id: 2,
      title: "Mémoire des Couleurs",
      description: "Retourne les cartes et trouve les paires de couleurs ! Un jeu de mémoire qui développe la concentration et la logique visuelle.",
      difficulty: "beginner",
      duration: "3-8 min",
      ageRange: "4-10 ans",
      emoji: "🎨",
      color: "from-kid-purple to-purple-500",
      objectives: ["Mémoire visuelle", "Concentration", "Logique"],
      route: "/games/color-memory"
    },
    {
      id: 3,
      title: "Trouve le Mot Caché",
      description: "Clique sur les lettres pour former les mots cachés dans la grille ! Un jeu de concentration et de logique.",
      difficulty: "beginner",
      duration: "5-15 min",
      ageRange: "6-12 ans",
      emoji: "🔍",
      color: "from-kid-blue to-blue-500",
      objectives: ["Concentration", "Logique", "Lecture"],
      route: "/games/word-search"
    },
    {
      id: 4,
      title: "Mémoire des Robots",
      description: "Mémorise la séquence de robots et trouve les paires ! Un jeu qui combine mémoire et logique.",
      difficulty: "intermediate",
      duration: "5-12 min",
      ageRange: "5-12 ans",
      emoji: "🤖",
      color: "from-kid-green to-green-500",
      objectives: ["Mémoire", "Concentration", "Logique"],
      route: "/games/robot-memory"
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-kid-green';
      case 'intermediate': return 'bg-kid-yellow';
      case 'advanced': return 'bg-kid-pink';
      default: return 'bg-kid-blue';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'Facile';
      case 'intermediate': return 'Moyen';
      case 'advanced': return 'Difficile';
      default: return 'Tous niveaux';
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 bg-kid-yellow rounded-3xl my-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-black mb-4">Jeux Amusants et Éducatifs</h2>
        <p className="text-lg text-black max-w-3xl mx-auto">
          Amuse-toi tout en développant tes compétences avec nos jeux interactifs et éducatifs ! Chaque jeu t'aide à améliorer un aspect différent de ton cerveau.
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {games.map((game) => (
          <Card key={game.id} className="kid-card overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className={`bg-gradient-to-br ${game.color} h-32 flex items-center justify-center relative overflow-hidden`}>
              <div className="text-white text-4xl">{game.emoji}</div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded-full text-xs font-semibold text-kid-blue">
                {game.duration}
              </div>
              <div className="absolute top-2 left-2 bg-white px-2 py-1 rounded-full text-xs font-semibold text-kid-blue">
                {game.ageRange}
              </div>
            </div>
            <CardHeader className="pb-2">
              <CardTitle className="text-kid-blue text-lg">{game.title}</CardTitle>
            </CardHeader>
            <CardContent className="pb-3">
              <p className="text-sm text-gray-600 mb-3">{game.description}</p>
              <div className="mb-3">
                <p className="text-xs font-semibold text-kid-blue mb-1">Objectifs :</p>
                <div className="flex flex-wrap gap-1">
                  {game.objectives.map((objective, index) => (
                    <span key={index} className="text-xs bg-kid-blue/10 text-kid-blue px-2 py-1 rounded-full">
                      {objective}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
                          <CardFooter>
                <Link to={game.route} className="w-full">
                  <Button className={`w-full rounded-full ${
                    game.color.includes('orange') ? 'bg-kid-orange hover:bg-orange-500' :
                    game.color.includes('purple') ? 'bg-kid-purple hover:bg-purple-600' :
                    game.color.includes('blue') ? 'bg-kid-blue hover:bg-blue-500' :
                    game.color.includes('green') ? 'bg-kid-green hover:bg-green-500' :
                    'bg-kid-blue hover:bg-blue-500'
                  }`}>
                    Jouer maintenant
                  </Button>
                </Link>
              </CardFooter>
          </Card>
        ))}
      </div>
      
      <div className="mt-8 text-center">
        <Link to="/games">
          <Button variant="outline" className="border-2 border-kid-blue text-kid-blue rounded-full hover:bg-kid-yellow bg-white">
            Découvrir tous les jeux
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default FeaturedGames;
