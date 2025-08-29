
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Layers, Puzzle, Bot } from "lucide-react";
import { Link } from "react-router-dom";

const FeaturedLessons = () => {
  // Les 4 leçons principales de notre plateforme avec les mêmes icônes et couleurs que la page leçons
  const lessons = [
    {
      id: 1,
      title: "Qu'est-ce que l'IA ?",
      description: "Découvre ce qu'est l'intelligence artificielle et comment elle fonctionne ! Une introduction passionnante au monde de l'IA.",
      difficulty: "beginner",
      duration: "15 min",
      category: "introduction",
      icon: <Brain className="h-8 w-8 text-white" />,
      color: "bg-kid-yellow",
      objectives: ["Comprendre l'IA", "Découvrir les applications", "Bases fondamentales"]
    },
    {
      id: 2,
      title: "Comment les robots apprennent",
      description: "Comprends comment les robots peuvent apprendre comme toi ! Découvre les secrets de l'apprentissage automatique.",
      difficulty: "beginner",
      duration: "20 min",
      category: "machine-learning",
      icon: <Bot className="h-8 w-8 text-white" />,
      color: "bg-kid-green",
      objectives: ["Apprentissage automatique", "Données et algorithmes", "Processus d'apprentissage"]
    },
    {
      id: 3,
      title: "Les réseaux de neurones",
      description: "Découvre comment l'IA s'inspire du cerveau humain ! Explore les connexions qui font penser les machines.",
      difficulty: "intermediate",
      duration: "25 min",
      category: "neural-networks",
      icon: <Layers className="h-8 w-8 text-white" />,
      color: "bg-kid-pink",
      objectives: ["Architecture des réseaux", "Connexions neuronales", "Apprentissage profond"]
    },
    {
      id: 4,
      title: "Créer ton premier modèle",
      description: "Crée ton premier petit projet d'intelligence artificielle ! Passe de la théorie à la pratique avec un projet concret.",
      difficulty: "intermediate",
      duration: "30 min",
      category: "practical",
      icon: <Puzzle className="h-8 w-8 text-white" />,
      color: "bg-kid-purple",
      objectives: ["Projet pratique", "Création de modèle", "Application concrète"]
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
      case 'beginner': return 'Débutant';
      case 'intermediate': return 'Intermédiaire';
      case 'advanced': return 'Avancé';
      default: return 'Tous niveaux';
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-kid-blue mb-4">Nos leçons ludiques</h2>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          Découvre l'IA à travers des leçons amusantes, interactives et adaptées aux enfants !
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {lessons.map((lesson) => (
          <Card key={lesson.id} className="lesson-card overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className={`${lesson.color} h-40 flex items-center justify-center relative overflow-hidden`}>
              <div className="relative z-10">
                {lesson.icon}
              </div>
              <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded-full text-xs font-semibold text-kid-blue">
                {getDifficultyLabel(lesson.difficulty)}
              </div>
              <div className="absolute bottom-2 left-2 bg-white px-2 py-1 rounded-full text-xs font-semibold text-kid-blue">
                {lesson.duration}
              </div>
            </div>
            <CardHeader className="pb-2">
              <CardTitle className="text-kid-blue text-lg">{lesson.title}</CardTitle>
            </CardHeader>
            <CardContent className="pb-3">
              <p className="text-sm text-gray-600 mb-3">{lesson.description}</p>
              <div className="mb-3">
                <p className="text-xs font-semibold text-kid-blue mb-1">Objectifs :</p>
                <div className="flex flex-wrap gap-1">
                  {lesson.objectives.map((objective, index) => (
                    <span key={index} className="text-xs bg-kid-blue/10 text-kid-blue px-2 py-1 rounded-full">
                      {objective}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Link to={`/lessons/${lesson.id}`} className="w-full">
                <Button className={`w-full rounded-full ${
                  lesson.color.includes('yellow') ? 'bg-kid-yellow hover:bg-yellow-500' :
                  lesson.color.includes('green') ? 'bg-kid-green hover:bg-green-500' :
                  lesson.color.includes('pink') ? 'bg-kid-pink hover:bg-pink-500' :
                  lesson.color.includes('purple') ? 'bg-kid-purple hover:bg-purple-500' :
                  'bg-kid-blue hover:bg-blue-500'
                }`}>
                  Commencer
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      <div className="mt-8 text-center">
        <Link to="/lessons">
          <Button variant="outline" className="border-2 border-kid-blue text-kid-blue rounded-full hover:bg-kid-yellow">
            Voir toutes les leçons
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default FeaturedLessons;
