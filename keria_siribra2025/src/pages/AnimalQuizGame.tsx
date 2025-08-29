import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Play, 
  CheckCircle, 
  XCircle, 
  Trophy, 
  Star,
  Loader2,
  Heart,
  Timer
} from "lucide-react";
import { ProgressTracker } from "@/components/ProgressTracker";

interface AnimalQuestion {
  id: number;
  animal_name: string;
  emoji: string;
  image_url: string;
  options: string[];
  correct_answer: string;
  fun_fact: string;
}

interface GameState {
  currentQuestion: number;
  score: number;
  lives: number;
  timeLeft: number;
  isPlaying: boolean;
  gameCompleted: boolean;
  questions: AnimalQuestion[];
}

const AnimalQuizGame = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [gameState, setGameState] = useState<GameState>({
    currentQuestion: 0,
    score: 0,
    lives: 3,
    timeLeft: 30,
    isPlaying: false,
    gameCompleted: false,
    questions: []
  });

  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // Questions d'exemple avec de vraies photos d'animaux cohérentes
  const sampleQuestions: AnimalQuestion[] = [
    {
      id: 1,
      animal_name: "Lion",
      emoji: "🦁",
      image_url: "https://images.unsplash.com/photo-1549366021-9f761d450615?w=400&h=300&fit=crop&crop=center",
      options: ["Lion", "Tigre", "Léopard", "Guépard"],
      correct_answer: "Lion",
      fun_fact: "Le lion est le roi de la jungle ! Il peut rugir si fort qu'on l'entend à 8 km de distance."
    },
    {
      id: 2,
      animal_name: "Éléphant",
      emoji: "🐘",
      image_url: "https://images.unsplash.com/photo-1549366021-9f761d450615?w=400&h=300&fit=crop&crop=center",
      options: ["Éléphant", "Rhinocéros", "Hippopotame", "Girafe"],
      correct_answer: "Éléphant",
      fun_fact: "L'éléphant est le plus grand animal terrestre ! Il peut vivre jusqu'à 70 ans."
    },
    {
      id: 3,
      animal_name: "Girafe",
      emoji: "🦒",
      image_url: "https://images.unsplash.com/photo-1547721064-da6cfb341d50?w=400&h=300&fit=crop&crop=center",
      options: ["Girafe", "Zèbre", "Antilope", "Okapi"],
      correct_answer: "Girafe",
      fun_fact: "La girafe a le plus long cou du monde ! Elle peut atteindre les feuilles des arbres les plus hauts."
    },
    {
      id: 4,
      animal_name: "Singe",
      emoji: "🐒",
      image_url: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center",
      options: ["Singe", "Gorille", "Chimpanzé", "Orang-outan"],
      correct_answer: "Singe",
      fun_fact: "Les singes sont très intelligents ! Ils peuvent utiliser des outils et apprendre des signes."
    },
    {
      id: 5,
      animal_name: "Panda",
      emoji: "🐼",
      image_url: "https://images.unsplash.com/photo-1525382455947-f319bc05fb35?w=400&h=300&fit=crop&crop=center",
      options: ["Panda", "Ours", "Koala", "Raton laveur"],
      correct_answer: "Panda",
      fun_fact: "Le panda mange principalement du bambou ! Il peut manger jusqu'à 20 kg par jour."
    },
    {
      id: 6,
      animal_name: "Chat",
      emoji: "🐱",
      image_url: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=400&h=300&fit=crop&crop=center",
      options: ["Chat", "Lynx", "Guépard", "Léopard"],
      correct_answer: "Chat",
      fun_fact: "Le chat domestique est l'un des animaux de compagnie les plus populaires au monde !"
    },
    {
      id: 7,
      animal_name: "Chien",
      emoji: "🐕",
      image_url: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop&crop=center",
      options: ["Chien", "Loup", "Coyote", "Renard"],
      correct_answer: "Chien",
      fun_fact: "Le chien est le meilleur ami de l'homme et peut apprendre plus de 100 mots !"
    },
    {
      id: 8,
      animal_name: "Hibou",
      emoji: "🦉",
      image_url: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=400&h=300&fit=crop&crop=center",
      options: ["Hibou", "Chouette", "Aigle", "Faucon"],
      correct_answer: "Hibou",
      fun_fact: "Le hibou peut tourner sa tête à 270 degrés et voit très bien la nuit !"
    },
    {
      id: 9,
      animal_name: "Dauphin",
      emoji: "🐬",
      image_url: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center",
      options: ["Dauphin", "Baleine", "Orque", "Marsouin"],
      correct_answer: "Dauphin",
      fun_fact: "Le dauphin est l'un des animaux les plus intelligents et peut sauter jusqu'à 6 mètres !"
    },
    {
      id: 10,
      animal_name: "Tigre",
      emoji: "🐯",
      image_url: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=400&h=300&fit=crop&crop=center",
      options: ["Tigre", "Lion", "Léopard", "Jaguar"],
      correct_answer: "Tigre",
      fun_fact: "Le tigre est le plus grand félin du monde et peut sauter jusqu'à 5 mètres !"
    }
  ];

  useEffect(() => {
    setGameState(prev => ({
      ...prev,
      questions: sampleQuestions
    }));
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    
    if (gameState.isPlaying && gameState.timeLeft > 0 && !showResult) {
      timer = setTimeout(() => {
        setGameState(prev => ({
          ...prev,
          timeLeft: prev.timeLeft - 1
        }));
      }, 1000);
    } else if (gameState.timeLeft === 0 && !showResult) {
      handleTimeUp();
    }

    return () => clearTimeout(timer);
  }, [gameState.timeLeft, gameState.isPlaying, showResult]);

  const startGame = () => {
    setGameState(prev => ({
      ...prev,
      isPlaying: true,
      currentQuestion: 0,
      score: 0,
      lives: 3,
      timeLeft: 30,
      gameCompleted: false
    }));
    setSelectedAnswer(null);
    setShowResult(false);
  };

  const handleAnswerSelect = (answer: string) => {
    if (selectedAnswer || showResult) return;
    
    setSelectedAnswer(answer);
    const correct = answer === gameState.questions[gameState.currentQuestion].correct_answer;
    setIsCorrect(correct);
    setShowResult(true);

    setTimeout(() => {
      if (correct) {
        handleCorrectAnswer();
      } else {
        handleWrongAnswer();
      }
    }, 2000);
  };

  const handleCorrectAnswer = () => {
    setGameState(prev => ({
      ...prev,
      score: prev.score + 10,
      timeLeft: Math.min(prev.timeLeft + 5, 30) // Bonus de temps
    }));
    
    setTimeout(() => {
      nextQuestion();
    }, 1000);
  };

  const handleWrongAnswer = () => {
    setGameState(prev => ({
      ...prev,
      lives: prev.lives - 1
    }));
    
    setTimeout(() => {
      if (gameState.lives <= 1) {
        endGame();
      } else {
        nextQuestion();
      }
    }, 1000);
  };

  const handleTimeUp = () => {
    setGameState(prev => ({
      ...prev,
      lives: prev.lives - 1
    }));
    
    if (gameState.lives <= 1) {
      endGame();
    } else {
      nextQuestion();
    }
  };

  const nextQuestion = () => {
    if (gameState.currentQuestion < gameState.questions.length - 1) {
      setGameState(prev => ({
        ...prev,
        currentQuestion: prev.currentQuestion + 1,
        timeLeft: 30
      }));
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      endGame();
    }
  };

  const endGame = () => {
    setGameState(prev => ({
      ...prev,
      isPlaying: false,
      gameCompleted: true
    }));
  };

  const restartGame = () => {
    startGame();
  };

  const currentQuestion = gameState.questions[gameState.currentQuestion];
  const progress = (gameState.currentQuestion / gameState.questions.length) * 100;

  if (!currentQuestion) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <Loader2 className="h-12 w-12 animate-spin text-kid-blue" />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-kid-blue/10 to-kid-purple/10">
      <Header />
      
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-8">
          {/* Navigation */}
          <div className="mb-6">
            <Button 
              variant="ghost" 
              onClick={() => navigate('/games')}
              className="inline-flex items-center text-kid-blue hover:text-blue-600"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour aux jeux
            </Button>
          </div>

          {/* En-tête du jeu */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-kid-blue mb-4">
              🦁 Quiz des Animaux
            </h1>
            <p className="text-xl text-gray-700">
              Devine quel animal se cache derrière chaque photo !
            </p>
          </div>

          {!gameState.isPlaying && !gameState.gameCompleted ? (
            /* Écran de démarrage */
            <div className="max-w-2xl mx-auto text-center">
              <Card className="p-8">
                <CardHeader>
                  <CardTitle className="text-3xl text-kid-blue mb-4">
                    🎮 Prêt à jouer ?
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-left space-y-3">
                    <div className="flex items-center gap-3">
                      <Star className="h-5 w-5 text-kid-yellow" />
                      <span>{gameState.questions.length} questions passionnantes sur les animaux</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Heart className="h-5 w-5 text-kid-pink" />
                      <span>3 vies pour réussir le quiz</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Timer className="h-5 w-5 text-kid-green" />
                      <span>30 secondes par question</span>
                    </div>
                  </div>
                  
                  {/* Aperçu des animaux */}
                  <div className="mt-6">
                    <p className="text-sm text-gray-600 mb-3">Aperçu des animaux du quiz :</p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {gameState.questions.slice(0, 6).map((q, index) => (
                        <div key={index} className="relative group">
                          <img 
                            src={q.image_url} 
                            alt={q.animal_name}
                            className="w-16 h-16 object-cover rounded-lg border-2 border-gray-200 group-hover:border-kid-blue transition-all"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.src = `https://via.placeholder.com/64/4F46E5/FFFFFF?text=${q.animal_name.charAt(0)}`;
                            }}
                          />
                          <div className="absolute -top-1 -right-1 bg-white rounded-full p-1 shadow-sm">
                            <span className="text-xs">{q.emoji}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <Button 
                    onClick={startGame}
                    className="bg-kid-blue hover:bg-blue-500 text-lg px-8 py-4 h-auto"
                    size="lg"
                  >
                    <Play className="h-6 w-6 mr-2" />
                    Commencer le jeu !
                  </Button>
                </CardContent>
              </Card>
            </div>
          ) : gameState.gameCompleted ? (
            /* Écran de fin de jeu */
            <div className="max-w-2xl mx-auto text-center">
              <Card className="p-8">
                <CardHeader>
                  <CardTitle className="text-3xl text-kid-blue mb-4">
                    🎉 Quiz terminé !
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center">
                    <Trophy className="h-16 w-16 text-kid-yellow mx-auto mb-4" />
                    <p className="text-2xl font-bold text-kid-blue">
                      Score final : {gameState.score} points
                    </p>
                    <p className="text-lg text-gray-600 mt-2">
                      Vies restantes : {gameState.lives}
                    </p>
                  </div>
                  
                  <div className="flex gap-4 justify-center">
                    <Button 
                      onClick={restartGame}
                      className="bg-kid-blue hover:bg-blue-500"
                    >
                      Rejouer
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => navigate('/games')}
                    >
                      Retour aux jeux
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            /* Interface de jeu */
            <div className="max-w-4xl mx-auto">
              {/* Barre de progression */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    Question {gameState.currentQuestion + 1} / {gameState.questions.length}
                  </span>
                  <span className="text-sm font-medium text-gray-700">
                    Score: {gameState.score}
                  </span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>

              {/* Stats du jeu */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-white p-4 rounded-xl text-center shadow-sm">
                  <div className="flex items-center justify-center gap-2 text-kid-pink">
                    <Heart className="h-5 w-5" />
                    <span className="font-bold text-xl">{gameState.lives}</span>
                  </div>
                  <p className="text-sm text-gray-600">Vies</p>
                </div>
                
                <div className="bg-white p-4 rounded-xl text-center shadow-sm">
                  <div className="flex items-center justify-center gap-2 text-kid-green">
                    <Timer className="h-5 w-5" />
                    <span className="font-bold text-xl">{gameState.timeLeft}</span>
                  </div>
                  <p className="text-sm text-gray-600">Temps</p>
                </div>
                
                <div className="bg-white p-4 rounded-xl text-center shadow-sm">
                  <div className="flex items-center justify-center gap-2 text-kid-blue">
                    <Star className="h-5 w-5" />
                    <span className="font-bold text-xl">{gameState.score}</span>
                  </div>
                  <p className="text-sm text-gray-600">Points</p>
                </div>
              </div>

              {/* Question actuelle */}
              <Card className="mb-6">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl text-kid-blue">
                    Quel est cet animal ?
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Image de l'animal */}
                  <div className="text-center">
                    <div className="relative inline-block">
                      <img 
                        src={currentQuestion.image_url} 
                        alt="Animal à deviner"
                        className="w-full max-w-lg h-80 object-cover rounded-2xl mx-auto shadow-2xl border-4 border-white"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = `https://via.placeholder.com/400/300/4F46E5/FFFFFF?text=${currentQuestion.animal_name}`;
                        }}
                      />
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                        <span className="text-4xl">{currentQuestion.emoji}</span>
                      </div>
                    </div>
                  </div>

                  {/* Options de réponse */}
                  <div className="grid grid-cols-2 gap-4">
                    {currentQuestion.options.map((option, index) => (
                      <Button
                        key={index}
                        onClick={() => handleAnswerSelect(option)}
                        disabled={selectedAnswer !== null}
                        variant={selectedAnswer === option ? "default" : "outline"}
                        className={`h-16 text-lg font-medium transition-all ${
                          selectedAnswer === option
                            ? option === currentQuestion.correct_answer
                              ? "bg-green-500 hover:bg-green-600 text-white"
                              : "bg-red-500 hover:bg-red-600 text-white"
                            : "hover:bg-kid-blue hover:text-white"
                        }`}
                      >
                        {option}
                      </Button>
                    ))}
                  </div>

                  {/* Résultat */}
                  {showResult && (
                    <div className={`text-center p-4 rounded-xl ${
                      isCorrect ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      <div className="flex items-center justify-center gap-2 mb-2">
                        {isCorrect ? (
                          <CheckCircle className="h-6 w-6 text-green-600" />
                        ) : (
                          <XCircle className="h-6 w-6 text-red-600" />
                        )}
                        <span className={`font-bold text-lg ${
                          isCorrect ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {isCorrect ? 'Correct ! 🎉' : 'Incorrect ! 😅'}
                        </span>
                      </div>
                      
                      {!isCorrect && (
                        <p className="text-gray-700">
                          La bonne réponse était : <strong>{currentQuestion.correct_answer}</strong>
                        </p>
                      )}
                      
                      <div className="mt-3 p-3 bg-white rounded-lg">
                        <p className="text-sm text-gray-600">
                          <strong>Fun fact :</strong> {currentQuestion.fun_fact}
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>

      {/* ProgressTracker - Enregistre automatiquement les progrès du jeu */}
      {gameState.gameCompleted && (
        <ProgressTracker 
          gameName="Quiz des Animaux"
          score={gameState.score}
          timeSpent={10}
          onProgressUpdate={() => {
            console.log("🎮 Progrès du jeu enregistré ! Vérifie la page Progress pour voir tes récompenses !");
          }}
        />
      )}
      
      <Footer />
    </div>
  );
};

export default AnimalQuizGame;
