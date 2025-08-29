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
  Trophy, 
  Star,
  Loader2,
  Heart,
  Timer,
  Bot,
  Eye,
  Brain,
  Zap
} from "lucide-react";

interface RobotCard {
  id: number;
  robotType: string;
  emoji: string;
  color: string;
  isFlipped: boolean;
  isMatched: boolean;
}

interface GameState {
  level: number;
  score: number;
  lives: number;
  timeLeft: number;
  isPlaying: boolean;
  gameCompleted: boolean;
  cards: RobotCard[];
  flippedCards: number[];
  matchedPairs: number;
  totalPairs: number;
  sequence: number[];
  currentSequenceIndex: number;
  showingSequence: boolean;
}

const RobotMemoryGame = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [gameState, setGameState] = useState<GameState>({
    level: 1,
    score: 0,
    lives: 3,
    timeLeft: 90,
    isPlaying: false,
    gameCompleted: false,
    cards: [],
    flippedCards: [],
    matchedPairs: 0,
    totalPairs: 0,
    sequence: [],
    currentSequenceIndex: 0,
    showingSequence: false
  });

  const [canFlip, setCanFlip] = useState(true);

  // Types de robots disponibles
  const robotTypes = [
    { type: "Assistant", emoji: "🤖", color: "bg-blue-500" },
    { type: "Explorateur", emoji: "🚀", color: "bg-green-500" },
    { type: "Garde", emoji: "🛡️", color: "bg-red-500" },
    { type: "Médecin", emoji: "🏥", color: "bg-purple-500" },
    { type: "Cuisinier", emoji: "👨‍🍳", color: "bg-orange-500" },
    { type: "Artiste", emoji: "🎨", color: "bg-pink-500" },
    { type: "Scientifique", emoji: "🔬", color: "bg-indigo-500" },
    { type: "Musicien", emoji: "🎵", color: "bg-yellow-500" }
  ];

  useEffect(() => {
    if (gameState.isPlaying && gameState.timeLeft > 0 && !gameState.showingSequence) {
      const timer = setTimeout(() => {
        setGameState(prev => ({
          ...prev,
          timeLeft: prev.timeLeft - 1
        }));
      }, 1000);

      return () => clearTimeout(timer);
    } else if (gameState.timeLeft === 0) {
      handleTimeUp();
    }
  }, [gameState.timeLeft, gameState.isPlaying, gameState.showingSequence]);

  const createDeck = (level: number) => {
    const pairsCount = Math.min(3 + level, robotTypes.length);
    const selectedRobots = robotTypes.slice(0, pairsCount);
    
    const cards: RobotCard[] = [];
    selectedRobots.forEach((robot, index) => {
      // Ajouter deux cartes de chaque robot
      cards.push({
        id: index * 2,
        robotType: robot.type,
        emoji: robot.emoji,
        color: robot.color,
        isFlipped: false,
        isMatched: false
      });
      cards.push({
        id: index * 2 + 1,
        robotType: robot.type,
        emoji: robot.emoji,
        color: robot.color,
        isFlipped: false,
        isMatched: false
      });
    });

    // Mélanger les cartes
    return cards.sort(() => Math.random() - 0.5);
  };

  const generateSequence = (level: number) => {
    const sequenceLength = 3 + level;
    const sequence: number[] = [];
    
    for (let i = 0; i < sequenceLength; i++) {
      sequence.push(Math.floor(Math.random() * 8));
    }
    
    return sequence;
  };

  const showSequence = async (sequence: number[]) => {
    setGameState(prev => ({ ...prev, showingSequence: true }));
    
    for (let i = 0; i < sequence.length; i++) {
      const cardIndex = sequence[i];
      const card = gameState.cards[cardIndex];
      
      // Montrer la carte
      const newCards = [...gameState.cards];
      newCards[cardIndex].isFlipped = true;
      setGameState(prev => ({ ...prev, cards: newCards }));
      
      // Attendre 1 seconde
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Cacher la carte
      newCards[cardIndex].isFlipped = false;
      setGameState(prev => ({ ...prev, cards: newCards }));
      
      // Attendre 0.5 seconde
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    setGameState(prev => ({ ...prev, showingSequence: false }));
  };

  const startGame = async () => {
    const cards = createDeck(gameState.level);
    const sequence = generateSequence(gameState.level);
    
    setGameState(prev => ({
      ...prev,
      isPlaying: true,
      cards,
      flippedCards: [],
      matchedPairs: 0,
      totalPairs: cards.length / 2,
      timeLeft: 90,
      score: 0,
      sequence,
      currentSequenceIndex: 0
    }));

    // Montrer la séquence
    setTimeout(() => {
      showSequence(sequence);
    }, 1000);
  };

  const handleCardClick = (cardId: number) => {
    if (!canFlip || gameState.cards[cardId].isMatched || gameState.cards[cardId].isFlipped || gameState.showingSequence) {
      return;
    }

    const newCards = [...gameState.cards];
    newCards[cardId].isFlipped = true;

    const newFlippedCards = [...gameState.flippedCards, cardId];

    setGameState(prev => ({
      ...prev,
      cards: newCards,
      flippedCards: newFlippedCards
    }));

    // Si deux cartes sont retournées, vérifier si elles correspondent
    if (newFlippedCards.length === 2) {
      setCanFlip(false);
      
      setTimeout(() => {
        checkMatch(newFlippedCards);
      }, 1000);
    }
  };

  const checkMatch = (flippedCardIds: number[]) => {
    const [firstId, secondId] = flippedCardIds;
    const firstCard = gameState.cards[firstId];
    const secondCard = gameState.cards[secondId];

    if (firstCard.robotType === secondCard.robotType) {
      // Match trouvé !
      const newCards = [...gameState.cards];
      newCards[firstId].isMatched = true;
      newCards[secondId].isMatched = true;

      setGameState(prev => ({
        ...prev,
        cards: newCards,
        flippedCards: [],
        matchedPairs: prev.matchedPairs + 1,
        score: prev.score + 20
      }));

      // Vérifier si le niveau est terminé
      if (gameState.matchedPairs + 1 >= gameState.totalPairs) {
        setTimeout(() => {
          nextLevel();
        }, 1500);
      }
    } else {
      // Pas de match, retourner les cartes
      const newCards = [...gameState.cards];
      newCards[firstId].isFlipped = false;
      newCards[secondId].isFlipped = false;

      setGameState(prev => ({
        ...prev,
        cards: newCards,
        flippedCards: []
      }));
    }

    setCanFlip(true);
  };

  const nextLevel = () => {
    const newLevel = gameState.level + 1;
    const newTimeLimit = Math.max(45, 90 - (newLevel - 1) * 10);
    
    setGameState(prev => ({
      ...prev,
      level: newLevel,
      timeLeft: newTimeLimit,
      isPlaying: false
    }));

    // Démarrer automatiquement le niveau suivant
    setTimeout(() => {
      startGame();
    }, 2000);
  };

  const handleTimeUp = () => {
    setGameState(prev => ({
      ...prev,
      lives: prev.lives - 1
    }));

    if (gameState.lives <= 1) {
      endGame();
    } else {
      setGameState(prev => ({
        ...prev,
        timeLeft: 45
      }));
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
    setGameState(prev => ({
      ...prev,
      level: 1,
      score: 0,
      lives: 3,
      timeLeft: 90,
      isPlaying: false,
      gameCompleted: false,
      cards: [],
      flippedCards: [],
      matchedPairs: 0,
      totalPairs: 0,
      sequence: [],
      currentSequenceIndex: 0,
      showingSequence: false
    }));
  };

  if (!gameState.isPlaying && !gameState.gameCompleted) {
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
                🤖 Mémoire des Robots
              </h1>
              <p className="text-xl text-gray-700">
                Mémorise la séquence et trouve les paires de robots !
              </p>
            </div>

            {/* Écran de démarrage */}
            <div className="max-w-2xl mx-auto text-center">
              <Card className="p-8">
                <CardHeader>
                  <CardTitle className="text-3xl text-kid-blue mb-4">
                    🎮 Niveau {gameState.level}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-left space-y-3">
                    <div className="flex items-center gap-3">
                      <Bot className="h-5 w-5 text-kid-blue" />
                      <span>Trouve {3 + gameState.level} paires de robots</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Zap className="h-5 w-5 text-kid-yellow" />
                      <span>Séquence de {3 + gameState.level} robots à mémoriser</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Heart className="h-5 w-5 text-kid-pink" />
                      <span>{gameState.lives} vies</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Timer className="h-5 w-5 text-kid-green" />
                      <span>{Math.max(45, 90 - (gameState.level - 1) * 10)} secondes</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Brain className="h-5 w-5 text-kid-purple" />
                      <span>Entraîne ta mémoire et ta concentration</span>
                    </div>
                  </div>
                  
                  <Button 
                    onClick={startGame}
                    className="bg-kid-blue hover:bg-blue-500 text-lg px-8 py-4 h-auto"
                    size="lg"
                  >
                    <Play className="h-6 w-6 mr-2" />
                    Commencer le niveau {gameState.level} !
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    );
  }

  if (gameState.gameCompleted) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-kid-blue/10 to-kid-purple/10">
        <Header />
        
        <main className="flex-grow">
          <div className="container mx-auto px-4 py-8">
            {/* Écran de fin de jeu */}
            <div className="max-w-2xl mx-auto text-center">
              <Card className="p-8">
                <CardHeader>
                  <CardTitle className="text-3xl text-kid-blue mb-4">
                    🎉 Partie terminée !
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center">
                    <Trophy className="h-16 w-16 text-kid-yellow mx-auto mb-4" />
                    <p className="text-2xl font-bold text-kid-blue">
                      Score final : {gameState.score} points
                    </p>
                    <p className="text-lg text-gray-600 mt-2">
                      Niveau atteint : {gameState.level}
                    </p>
                  </div>
                  
                  <div className="flex gap-4 justify-center">
                    <Button 
                      onClick={restartGame}
                      className="bg-kid-blue hover:bg-blue-500"
                    >
                      Recommencer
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
          </div>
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
              🤖 Mémoire des Robots
            </h1>
            <p className="text-xl text-gray-700">
              Niveau {gameState.level} - Mémorise et trouve les paires !
            </p>
          </div>

          {/* Stats du jeu */}
          <div className="grid grid-cols-4 gap-4 mb-6">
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

            <div className="bg-white p-4 rounded-xl text-center shadow-sm">
              <div className="flex items-center justify-center gap-2 text-kid-purple">
                <Eye className="h-5 w-5" />
                <span className="font-bold text-xl">{gameState.matchedPairs}/{gameState.totalPairs}</span>
              </div>
              <p className="text-sm text-gray-600">Paires</p>
            </div>
          </div>

          {/* Grille des cartes */}
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-center text-xl text-kid-blue">
                  {gameState.showingSequence ? "Mémorise la séquence..." : "Retourne les cartes pour trouver les paires !"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 gap-4">
                  {gameState.cards.map((card) => (
                    <div
                      key={card.id}
                      onClick={() => handleCardClick(card.id)}
                      className={`aspect-square rounded-xl cursor-pointer transition-all duration-300 transform ${
                        card.isFlipped || card.isMatched
                          ? 'rotate-y-0'
                          : 'rotate-y-180'
                      } ${
                        card.isMatched
                          ? 'opacity-60 scale-95'
                          : 'hover:scale-105'
                      }`}
                    >
                      <div className={`w-full h-full rounded-xl flex items-center justify-center text-white font-bold text-2xl ${
                        card.isFlipped || card.isMatched
                          ? card.color
                          : 'bg-gray-300'
                      }`}>
                        {card.isFlipped || card.isMatched ? (
                          <div className="text-center">
                            <div className="text-4xl mb-2">{card.emoji}</div>
                            <div className="text-sm">{card.robotType}</div>
                          </div>
                        ) : (
                          <div className="text-gray-500 text-4xl">?</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default RobotMemoryGame;
