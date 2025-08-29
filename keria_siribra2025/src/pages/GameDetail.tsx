
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Gamepad2, 
  Clock, 
  Target, 
  Users, 
  Play, 
  ArrowLeft, 
  Star,
  Loader2
} from "lucide-react";
import { useApi } from "@/hooks/useApi";
import { gameService, Game } from "@/services";

const GameDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { 
    data: game, 
    loading: gameLoading, 
    error: gameError, 
    execute: loadGame 
  } = useApi<Game>(gameService.getGameById);

  useEffect(() => {
    if (id) {
      console.log('Chargement du jeu avec ID:', id);
      loadGame(parseInt(id));
    }
  }, [id, loadGame]);

  const handleStartGame = () => {
    console.log('Démarrage du jeu:', game?.title);
    alert(`Démarrage du jeu: ${game?.title}`);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'Facile';
      case 'intermediate': return 'Moyen';
      case 'advanced': return 'Difficile';
      default: return difficulty;
    }
  };

  if (gameLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="h-12 w-12 animate-spin text-kid-blue mx-auto mb-4" />
            <p className="text-lg text-gray-600">Chargement du jeu...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (gameError || !game) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <p className="text-lg text-red-600 mb-4">
              {gameError || "Jeu non trouvé"}
            </p>
            <Button onClick={() => navigate('/games')} className="bg-kid-blue hover:bg-blue-500">
              Retour aux jeux
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  console.log('Jeu chargé:', game);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-8">
          {/* Navigation */}
          <div className="mb-6">
            <Link to="/games" className="inline-flex items-center text-kid-blue hover:text-blue-600">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour aux jeux
            </Link>
          </div>

          {/* En-tête du jeu */}
          <div className="bg-gradient-to-r from-kid-purple to-purple-600 rounded-3xl p-8 text-white mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Gamepad2 className="h-6 w-6" />
                  <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                    {game.category}
                  </Badge>
                  <Badge className={getDifficultyColor(game.difficulty)}>
                    {getDifficultyLabel(game.difficulty)}
                  </Badge>
                </div>
                
                <h1 className="text-4xl font-bold mb-4">{game.title}</h1>
                <p className="text-xl opacity-90 mb-6">{game.description}</p>
                
                <div className="flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    <span>{game.duration} minutes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    <span>{game.min_age}-{game.max_age} ans</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    <span>Niveau {getDifficultyLabel(game.difficulty)}</span>
                  </div>
                </div>
              </div>
              
              <div className="text-center">
                {game.image_url && (
                  <div className="relative">
                    <img 
                      src={game.image_url} 
                      alt={game.title}
                      className="w-full h-64 object-cover rounded-2xl shadow-lg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl"></div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Actions principales */}
          <div className="text-center mb-8">
            <Button 
              onClick={handleStartGame}
              className="bg-kid-blue hover:bg-blue-500 text-lg px-8 py-4 h-auto"
              size="lg"
            >
              <Play className="h-6 w-6 mr-2" />
              Jouer maintenant !
            </Button>
          </div>

          {/* Contenu principal */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {/* Instructions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Gamepad2 className="h-6 w-6 text-kid-blue" />
                    Comment jouer
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    {game.instructions}
                  </p>
                </CardContent>
              </Card>

              {/* Objectifs d'apprentissage */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-6 w-6 text-kid-blue" />
                    Ce que tu vas apprendre
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {game.learning_objectives.map((objective, index) => (
                      <div key={index} className="flex items-center gap-3 bg-kid-green/10 p-3 rounded-lg">
                        <Star className="h-5 w-5 text-kid-green" />
                        <span className="text-gray-700">{objective}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Informations rapides */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Informations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Catégorie</span>
                    <Badge variant="outline">{game.category}</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Difficulté</span>
                    <Badge className={getDifficultyColor(game.difficulty)}>
                      {getDifficultyLabel(game.difficulty)}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Durée</span>
                    <span className="font-medium">{game.duration} min</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Tranche d'âge</span>
                    <span className="font-medium">{game.min_age}-{game.max_age} ans</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default GameDetail;
