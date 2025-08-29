import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowLeft, 
  Clock, 
  Target, 
  BookOpen, 
  Play, 
  Star, 
  Trophy,
  Loader2,
  Eye,
  MessageSquare,
  Gamepad2
} from "lucide-react";
import { useApi } from "@/hooks/useApi";
import lessonService, { Lesson } from "@/services/lessonService";
import { useProgress } from "@/contexts/ProgressContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GameManager from "@/components/games/GameManager";
import QuizPlayer from "@/components/QuizPlayer";
import ExercisePlayer from "@/components/ExercisePlayer";

// Fonctions utilitaires pour les activités ludiques
const getGameIcon = (gameType: string) => {
  const icons: { [key: string]: string } = {
    'interactive_hunt': '🔍',
    'timeline_builder': '⏰',
    'robot_training': '🤖',
    'neural_network_builder': '🧠',
    'model_creator': '🔬',
    'character_designer': '👤',
    'image_recognition': '📸',
    'ai_art_creator': '🎨',
    'scenario_simulator': '⚖️',
    'default': '🎮'
  };
  return icons[gameType] || icons.default;
};

const getGameObjective = (gameType: string) => {
  const objectives: { [key: string]: string } = {
    'interactive_hunt': 'Trouver des objets avec de l\'IA dans ta maison',
    'timeline_builder': 'Créer ta timeline d\'une journée avec l\'IA',
    'robot_training': 'Entraîner ton robot à reconnaître les formes',
    'neural_network_builder': 'Construire un réseau de neurones visuel',
    'model_creator': 'Créer ton premier modèle d\'IA',
    'character_designer': 'Concevoir un personnage de jeu intelligent',
    'image_recognition': 'Tester la reconnaissance d\'images avec l\'IA',
    'ai_art_creator': 'Créer une œuvre d\'art unique avec l\'IA',
    'scenario_simulator': 'Apprendre à utiliser l\'IA de façon responsable',
    'default': 'S\'amuser tout en apprenant !'
  };
  return objectives[gameType] || objectives.default;
};

const getGameInstructions = (gameType: string) => {
  const instructions: { [key: string]: string[] } = {
    'interactive_hunt': [
      'Prends une photo de chaque objet que tu trouves',
      'Explique pourquoi tu penses qu\'il y a de l\'IA dedans',
      'Valide tes réponses en touchant l\'objet sur ton écran',
      'Collectionne tous les objets pour gagner des badges !'
    ],
    'timeline_builder': [
      'Glisse les activités sur la timeline',
      'Clique sur chaque activité pour découvrir l\'IA',
      'Collectionne les badges "Détective IA"',
      'Trouve au moins 8 moments où l\'IA t\'aide !'
    ],
    'robot_training': [
      'Choisis ton robot parmi 5 modèles colorés',
      'Montre des exemples pour l\'entraîner',
      'Teste ses connaissances',
      'Aide-le à s\'améliorer !'
    ],
    'default': [
      'Suis les instructions à l\'écran',
      'Amuse-toi bien !',
      'Apprends en jouant'
    ]
  };
  return instructions[gameType] || instructions.default;
};

const getGameBadges = (gameType: string) => {
  const badges: { [key: string]: Array<{ icon: string; name: string }> } = {
    'interactive_hunt': [
      { icon: '🔍', name: 'Détective IA' },
      { icon: '🏆', name: 'Chasseur de trésors' }
    ],
    'timeline_builder': [
      { icon: '⏰', name: 'Chronomètre' },
      { icon: '🔍', name: 'Détective IA' },
      { icon: '🏆', name: 'Expert IA' }
    ],
    'robot_training': [
      { icon: '🤖', name: 'Entraîneur de robots' },
      { icon: '⭐', name: 'Professeur IA' }
    ],
    'default': [
      { icon: '🎯', name: 'Joueur' },
      { icon: '🏆', name: 'Gagnant' }
    ]
  };
  return badges[gameType] || badges.default;
};

const LessonDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: lesson, loading, error, execute } = useApi<Lesson>(lessonService.getLessonById);
  const { startLesson, startQuiz, startExercise, startGame, updateTimeSpent, completeLesson, completeGame, refreshProgress } = useProgress();
  const [selectedGame, setSelectedGame] = useState<any>(null);
  const [selectedQuiz, setSelectedQuiz] = useState<any>(null);
  const [selectedExercise, setSelectedExercise] = useState<any>(null);
  const [lessonCompleted, setLessonCompleted] = useState<boolean>(false);
  const [lessonProgressRecorded, setLessonProgressRecorded] = useState<boolean>(false);

  // Déclencher automatiquement le suivi ET la completion quand la leçon se charge
  useEffect(() => {
    if (lesson && id && !lessonProgressRecorded) {
      console.log('🚀 Leçon chargée, démarrage du suivi automatique');
      startLesson(Number(id), lesson.title);
      
      // Enregistrer automatiquement la leçon comme terminée dès l'arrivée
      const autoCompleteLesson = async () => {
        console.log('🎯 Démarrage auto-completion de la leçon...');
        const defaultScore = 50; // Score par défaut pour avoir "commencé" la leçon
        const defaultTime = 5; // Temps minimal par défaut
        await recordLessonProgress(defaultScore, defaultTime, 'auto-completion au démarrage');
      };
      
      // Délai court pour laisser le temps à startLesson de s'exécuter
      setTimeout(autoCompleteLesson, 1000);
    }
  }, [lesson, id]); // Suppression de startLesson des dépendances

  React.useEffect(() => {
    if (id) {
      execute(Number(id));
    }
  }, [id, execute]);

  const handleGameStart = async (game: any) => {
    if (lesson && id) {
      console.log('🎮 Démarrage du jeu avec suivi automatique');
      await startGame(Number(id), game.title, game.game_type);
    }
    setSelectedGame(game);
  };

  const handleGameClose = () => {
    setSelectedGame(null);
  };

  const handleGameComplete = async (score: number, gameData: any) => {
    if (lesson && id && selectedGame) {
      try {
        // Calculer le temps passé approximatif
        const gameStartKey = `game_${id}_${selectedGame.game_type}_start_time`;
        const startTime = localStorage.getItem(gameStartKey);
        let timeSpent = 10; // Temps par défaut
        if (startTime) {
          const elapsed = Math.floor((Date.now() - parseInt(startTime)) / 60000);
          timeSpent = Math.max(elapsed, 5); // Minimum 5 minutes
        }
        
        // Enregistrer la completion du jeu
        await completeGame(selectedGame.title, score, timeSpent);
        console.log('✅ Progression du jeu enregistrée automatiquement');
        
        // Nettoyer le localStorage
        localStorage.removeItem(gameStartKey);
      } catch (error) {
        console.error('❌ Erreur lors de l\'enregistrement de la progression du jeu:', error);
      }
    }
    setSelectedGame(null);
  };

  const handleQuizStart = async (quiz: any) => {
    if (lesson && id) {
      console.log('🧠 Démarrage du quiz avec suivi automatique');
      await startQuiz(Number(id), lesson.title);
    }
    setSelectedQuiz(quiz);
  };

  const handleQuizClose = () => {
    setSelectedQuiz(null);
  };

  const handleQuizComplete = async (score: number, correctAnswers: number, totalQuestions: number) => {
    if (lesson && id) {
      console.log(`🧠 Quiz terminé avec suivi automatique: ${correctAnswers}/${totalQuestions} bonnes réponses, score: ${score}`);
      // Calculer le temps passé (approximatif)
      const timeSpent = Math.ceil(totalQuestions * 2); // 2 minutes par question en moyenne
      
      // Enregistrer la completion de la leçon avec le score du quiz (une seule fois)
      // Note: recordLessonProgress gère déjà le temps passé, pas besoin d'updateTimeSpent
      await recordLessonProgress(score, timeSpent, 'quiz terminé');
    } else {
      console.log(`Quiz terminé : ${correctAnswers}/${totalQuestions} bonnes réponses, score: ${score}`);
    }
  };

  const handleExerciseStart = async (exercise: any) => {
    if (lesson && id) {
      console.log('💪 Démarrage de l\'exercice avec suivi automatique');
      await startExercise(Number(id), lesson.title);
    }
    setSelectedExercise(exercise);
  };

  const recordLessonProgress = async (score: number, timeSpent: number, source: string) => {
    if (lesson && id && !lessonProgressRecorded) {
      try {
        console.log(`🎯 recordLessonProgress appelé (source: ${source}, score: ${score}) - lessonProgressRecorded: ${lessonProgressRecorded}`);
        const response = await completeLesson(lesson.title, score, timeSpent);
        
        // Le backend retourne maintenant le statut de completion
        if (response && typeof response === 'object' && 'completion_status' in response) {
          const status = response.completion_status;
          
          switch (status) {
            case 'completed':
              setLessonProgressRecorded(true);
              setLessonCompleted(true);
              console.log(`✅ Nouvelle leçon enregistrée (source: ${source}, score: ${score})`);
              // Recharger la progression pour afficher la nouvelle leçon terminée
              await refreshProgress();
              break;
            case 'updated':
              console.log(`✅ Score amélioré via ${source} (nouveau score: ${score})`);
              // Recharger la progression pour afficher le score mis à jour
              await refreshProgress();
              break;
            case 'already_completed':
              setLessonProgressRecorded(true);
              setLessonCompleted(true);
              console.log(`⚠️ Leçon déjà terminée, pas de changement (source: ${source})`);
              break;
          }
        } else {
          // Fallback si la réponse n'a pas le nouveau format
          setLessonProgressRecorded(true);
          setLessonCompleted(true);
          console.log(`✅ Progression enregistrée (source: ${source}, score: ${score})`);
          // Recharger la progression pour afficher la leçon terminée
          await refreshProgress();
        }
      } catch (error) {
        console.error('❌ Erreur lors de l\'enregistrement de la progression:', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-kid-blue/10 via-kid-purple/10 to-kid-pink/10">
        <Header />
        <main className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Loader2 className="h-12 w-12 animate-spin text-kid-blue mx-auto mb-4" />
            <p className="text-lg text-gray-600">Chargement de la leçon...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !lesson) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-kid-blue/10 via-kid-purple/10 to-kid-pink/10">
        <Header />
        <main className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="text-6xl mb-4">😕</div>
            <h1 className="text-2xl font-bold text-kid-blue mb-2">Oups !</h1>
            <p className="text-gray-600 mb-4">Impossible de charger cette leçon</p>
            <Link to="/lessons">
              <Button variant="outline">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour aux leçons
            </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-kid-blue/10 via-kid-purple/10 to-kid-pink/10">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Navigation retour */}
          <div className="mb-6">
          <Link to="/lessons" className="inline-flex items-center text-kid-blue hover:text-blue-600 transition-colors">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour aux leçons
            </Link>
          </div>

          {/* En-tête de la leçon */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-kid-blue mb-2">{lesson.title}</h1>
            <p className="text-lg text-gray-600">{lesson.description}</p>
            <div className="flex justify-center gap-4 mt-4">
              <Badge variant="secondary" className="bg-kid-yellow text-black">
                <Clock className="h-4 w-4 mr-1" />
                {lesson.estimated_time} min
              </Badge>
              <Badge variant="secondary" className="bg-kid-green text-white">
                <Target className="h-4 w-4 mr-1" />
                {lesson.difficulty}
              </Badge>
            </div>
          </div>

          {/* Contenu de la leçon */}
          <Card className="max-w-4xl mx-auto mb-8">
            <CardHeader>
              <CardTitle className="text-xl text-kid-blue">Contenu de la leçon</CardTitle>
            </CardHeader>
            <CardContent>
            <div className="space-y-6">
              {lesson.chapters && lesson.chapters.length > 0 ? (
                lesson.chapters.map((chapter, index) => (
                  <div key={chapter.id || index} className="border-l-4 border-kid-blue pl-4">
                    <h3 className="text-lg font-semibold text-kid-blue mb-2">
                      {chapter.title}
                    </h3>
              <div className="prose max-w-none">
                      <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                        {chapter.content}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
                      <Clock className="h-4 w-4" />
                      <span>{chapter.duration_estimate} min</span>
                      <Badge variant="outline" className="text-xs">
                        {chapter.chapter_type}
                      </Badge>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 italic">Contenu de la leçon en cours de préparation...</p>
              )}
            </div>
            

          </CardContent>
        </Card>

        {/* Quiz de la leçon */}
        {lesson.quiz && (
          <Card className="max-w-4xl mx-auto mb-8">
            <CardHeader>
              <CardTitle className="text-xl text-kid-blue flex items-center gap-2">
                <Target className="h-6 w-6" />
                Quiz : {lesson.quiz.title}
              </CardTitle>
              <p className="text-gray-600">{lesson.quiz.description}</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>⏱️ {lesson.quiz.time_limit} min</span>
                  <span>🎯 Score minimum : {lesson.quiz.passing_score}%</span>
                  <span>🔄 {lesson.quiz.max_attempts} tentatives</span>
                </div>
                <Button 
                  className="w-full bg-kid-green hover:bg-green-500 text-white"
                  onClick={() => handleQuizStart(lesson.quiz)}
                >
                  <Target className="h-5 w-5 mr-2" />
                  Commencer le quiz
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Exercices de la leçon */}
        {lesson.exercises && lesson.exercises.length > 0 && (
          <Card className="max-w-4xl mx-auto mb-8">
            <CardHeader>
              <CardTitle className="text-xl text-kid-blue flex items-center gap-2">
                <BookOpen className="h-6 w-6" />
                Exercices pratiques
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {lesson.exercises.map((exercise, index) => (
                  <div key={exercise.id || index} className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-semibold text-kid-blue mb-2">{exercise.title}</h4>
                    <p className="text-gray-700 mb-3">{exercise.description}</p>
                    <div className="bg-gray-50 p-3 rounded text-sm text-gray-600 whitespace-pre-line">
                      {exercise.content}
                    </div>
                    <div className="mt-3 flex items-center gap-4 text-sm text-gray-500">
                      <Clock className="h-4 w-4" />
                      <span>{exercise.estimated_time} min</span>
                      <Badge variant="outline" className="text-xs">
                        {exercise.exercise_type}
                      </Badge>
                    </div>
                                            <Button 
                          className="mt-3 bg-kid-pink hover:bg-pink-500 text-white"
                          onClick={() => handleExerciseStart(exercise)}
                        >
                          <Play className="h-4 w-4 mr-2" />
                          Commencer l'exercice
                        </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Activités ludiques de la leçon */}
        {lesson.games && lesson.games.length > 0 && (
          <Card className="max-w-4xl mx-auto mb-8">
            <CardHeader>
              <CardTitle className="text-xl text-kid-blue flex items-center gap-2">
                <Gamepad2 className="h-6 w-6" />
                Activités ludiques
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {lesson.games.map((game, index) => (
                  <div key={game.id || index} className="border-2 border-kid-yellow rounded-xl p-6 bg-gradient-to-r from-kid-yellow/10 to-kid-pink/10">
                    <div className="flex items-start gap-4">
                      <div className="text-4xl">{getGameIcon(game.game_type)}</div>
                      <div className="flex-1">
                        <h4 className="text-xl font-bold text-kid-blue mb-2">{game.title}</h4>
                        <p className="text-gray-700 mb-4">{game.description}</p>
                        
                        {/* Détails de l'activité */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="bg-white/50 p-3 rounded-lg">
                            <h5 className="font-semibold text-kid-blue mb-2">🎯 Objectif</h5>
                            <p className="text-sm text-gray-600">{getGameObjective(game.game_type)}</p>
                          </div>
                          <div className="bg-white/50 p-3 rounded-lg">
                            <h5 className="font-semibold text-kid-blue mb-2">⏱️ Durée</h5>
                            <p className="text-sm text-gray-600">{game.estimated_time} minutes</p>
                          </div>
                        </div>

                        {/* Instructions de base */}
                        <div className="bg-white/50 p-3 rounded-lg mb-4">
                          <h5 className="font-semibold text-kid-blue mb-2">📋 Instructions</h5>
                          <div className="text-sm text-gray-600 space-y-1">
                            {getGameInstructions(game.game_type).map((instruction, i) => (
                              <div key={i} className="flex items-start gap-2">
                                <span className="text-kid-blue font-bold">{i + 1}.</span>
                                <span>{instruction}</span>
                              </div>
                            ))}
                          </div>
                </div>

                        {/* Badges et récompenses */}
                        <div className="bg-white/50 p-3 rounded-lg mb-4">
                          <h5 className="font-semibold text-kid-blue mb-2">🏆 Récompenses</h5>
                          <div className="flex flex-wrap gap-2">
                            {getGameBadges(game.game_type).map((badge, i) => (
                              <Badge key={i} variant="secondary" className="bg-kid-green text-white">
                                {badge.icon} {badge.name}
                              </Badge>
                            ))}
                  </div>
                </div>

                        <Button 
                          className="w-full bg-gradient-to-r from-kid-blue to-kid-purple hover:from-blue-600 hover:to-purple-600 text-white font-bold py-3 text-lg"
                          onClick={() => handleGameStart(game)}
                        >
                          <Gamepad2 className="h-5 w-5 mr-2" />
                          Jouer à {game.title}
                    </Button>
                  </div>
                </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

          {/* Message d'encouragement */}
          <div className="text-center">
            <div className="text-sm text-gray-500">
              🚀 Continue à explorer cette leçon ! Complète le quiz et les exercices pour bien comprendre.
          </div>
        </div>
      </main>
      
      {/* Gestionnaire de jeux */}
      {selectedGame && (
        <GameManager 
          game={selectedGame} 
          onClose={handleGameClose}
          onComplete={handleGameComplete}
        />
      )}

      {/* Lecteur de quiz */}
      {selectedQuiz && (
        <QuizPlayer
          quiz={selectedQuiz}
          onComplete={handleQuizComplete}
          onClose={handleQuizClose}
        />
      )}

      {/* Lecteur d'exercice */}
      {selectedExercise && (
        <ExercisePlayer
          exercise={selectedExercise}
          onComplete={async (score, timeSpent) => {
            if (lesson && id) {
              console.log(`💪 Exercice terminé avec suivi automatique: score ${score}, temps ${timeSpent} min`);
              await updateTimeSpent(Number(id), timeSpent);
            } else {
              console.log(`Exercice terminé : score ${score}, temps ${timeSpent} min`);
            }
          }}
          onClose={() => setSelectedExercise(null)}
        />
      )}
      
      <Footer />
    </div>
  );
};

export default LessonDetail;
