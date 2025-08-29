
import React, { useState, useEffect } from 'react';
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useProgress } from "@/contexts/ProgressContext";
import { useAuth } from "@/contexts/AuthContext";
import { Trophy, Star, Award, Flame, Crown, Clock, Target, Loader2, AlertCircle, RefreshCw, Trash2, Brain, Gamepad2, BookOpen, Zap, Rocket, Shield, Heart, Gem, Medal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Import des composants de jeux pour afficher les statistiques
import { GAME_TYPES } from "@/config/gameTypes";

const ProgressPage = () => {
  const { userProgress, loading, error, refreshProgress, resetProgress, completeLesson, completeGame, addBadge } = useProgress();
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  
  // Obtenir le nom à afficher
  const displayName = isAuthenticated && user ? user.username : userProgress?.name || "Explorateur d'IA";
  
  // Calculer le pourcentage de progression vers le niveau suivant
  const progressPercentage = userProgress && userProgress.xp_to_next_level > 0 
    ? (userProgress.xp / userProgress.xp_to_next_level) * 100 
    : 0;
  
  // Calculer le temps total en heures et minutes
  const totalHours = userProgress ? Math.floor(userProgress.time_spent / 60) : 0;
  const totalMinutes = userProgress ? userProgress.time_spent % 60 : 0;
  
  // Debug: afficher les données dans la console
  console.log('🔍 ProgressPage RENDER - userProgress:', userProgress);
  console.log('🔍 ProgressPage RENDER - loading:', loading);
  console.log('🔍 ProgressPage RENDER - error:', error);
  console.log('🔍 ProgressPage RENDER - displayName:', displayName);
  console.log('🔍 ProgressPage RENDER - progressPercentage:', progressPercentage);
  console.log('🔍 ProgressPage RENDER - totalHours:', totalHours, 'totalMinutes:', totalMinutes);
  
  // Debug supplémentaire pour identifier le problème
  if (!userProgress) {
    console.error('🚨 PROBLÈME: userProgress est null/undefined');
  } else if (userProgress.id === 0) {
    console.warn('⚠️ ATTENTION: userProgress utilise les données par défaut (id=0)');
  } else {
    console.log('✅ DONNÉES API: userProgress contient des données réelles:', {
      id: userProgress.id,
      level: userProgress.level,
      xp: userProgress.xp,
      lessons: userProgress.lessons_completed
    });
  }
  
  // Afficher le chargement
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="h-16 w-16 text-kid-blue animate-spin mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-kid-blue mb-2">Chargement...</h2>
            <p className="text-gray-600">Récupération de votre progression</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Afficher l'erreur
  if (error) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-red-600 mb-2">Erreur</h2>
            <p className="text-gray-600 mb-4">{error}</p>
            <Button onClick={refreshProgress} className="bg-kid-blue hover:bg-blue-500">
              <RefreshCw className="h-4 w-4 mr-2" />
              Réessayer
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Afficher un message si pas de progression
  if (!userProgress) {
    console.log('❌ userProgress est null, affichage du message d\'erreur');
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">🚀</div>
            <h2 className="text-2xl font-bold text-kid-blue mb-2">Chargement de la progression...</h2>
            <p className="text-gray-600 mb-4">Veuillez patienter pendant le chargement des données</p>
            <div className="mb-4 p-4 bg-gray-100 rounded-lg">
              <p className="text-sm text-gray-700">Debug: userProgress = {JSON.stringify(userProgress)}</p>
              <p className="text-sm text-gray-700">Loading: {loading.toString()}</p>
              <p className="text-sm text-gray-700">Error: {error || 'Aucune erreur'}</p>
            </div>
            <Button onClick={refreshProgress} className="bg-kid-blue hover:bg-blue-500">
              <RefreshCw className="h-4 w-4 mr-2" />
              Actualiser
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  console.log('✅ userProgress est défini, affichage de la page:', userProgress);
  
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Section d'accueil avec profil */}
        <div className="bg-gradient-to-r from-kid-blue via-kid-purple to-kid-pink py-16">
          <div className="container mx-auto px-4 text-center text-white">
            <div className="text-6xl mb-4">🚀</div>
            <h1 className="text-5xl font-bold mb-4">
              {displayName}
            </h1>
            <p className="text-xl mb-6">
              Niveau {userProgress.level} • Explorateur d'IA
              {isAuthenticated && user && (
                <span className="block text-sm text-green-200 mt-2">
                  ✅ Connecté en tant que {user.username}
                </span>
              )}
            </p>
            
            {/* Debug info */}
            <div className="mb-4 p-4 bg-white/20 rounded-lg text-left text-sm">
              <div className="flex justify-between items-start mb-2">
                <p><strong>Debug Info:</strong></p>
                <div className="flex gap-1">
                  <Button 
                    onClick={refreshProgress}
                    disabled={loading}
                    size="sm"
                    className="bg-white/20 hover:bg-white/30 text-white border border-white/30 text-xs h-6 px-2"
                    title="Actualiser les données"
                  >
                    {loading ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <RefreshCw className="h-3 w-3" />
                    )}
                  </Button>
                  <Button 
                    onClick={resetProgress}
                    disabled={loading}
                    size="sm"
                    className="bg-red-500/20 hover:bg-red-500/30 text-white border border-red-300/50 text-xs h-6 px-2"
                    title="Remettre à zéro (TEST)"
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
              <p>Level: {userProgress.level}</p>
              <p>XP: {userProgress.xp}/{userProgress.xp_to_next_level}</p>
              <p>Badges: {userProgress.badges.length}</p>
              <p>Activities: {userProgress.recent_activities.length}</p>
              <p>Goals: {userProgress.goals.length}</p>
              <p>Achievements: {userProgress.achievements.length}</p>
            </div>
            
            {/* Barre de progression du niveau */}
            <div className="bg-white/20 p-6 rounded-2xl max-w-2xl mx-auto">
              <div className="flex justify-between items-center mb-2">
                <span className="text-lg font-semibold">Niveau {userProgress.level}</span>
                <span className="text-lg font-semibold">Niveau {userProgress.level + 1}</span>
              </div>
              <Progress value={progressPercentage} className="h-4 mb-3" />
              <div className="flex justify-between text-sm">
                <span>{userProgress.xp} XP</span>
                <span>{userProgress.xp_to_next_level} XP</span>
              </div>
              <p className="text-sm mt-2">
                {userProgress.xp_to_next_level - userProgress.xp} XP restants pour le niveau suivant
                  </p>
                </div>
          </div>
          </div>
          
        {/* Section Statistiques */}
        <div className="container mx-auto px-4 py-12 -mt-8">
          {/* En-tête des statistiques */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800">📊 Tes Statistiques</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <StatCard 
              icon={<BookOpen className="h-8 w-8 text-blue-500" />}
              title="Leçons terminées"
              value={`${userProgress.lessons_completed}/${userProgress.total_lessons}`}
              color="from-blue-400 to-purple-500"
              progress={userProgress.total_lessons > 0 ? (userProgress.lessons_completed / userProgress.total_lessons * 100) : 0}
            />
            <StatCard 
              icon={<Star className="h-8 w-8 text-yellow-500" />}
              title="Points gagnés"
              value={userProgress.xp}
              color="from-yellow-400 to-orange-500"
              progress={Math.min((userProgress.xp / 1000) * 100, 100)}
            />
            <StatCard 
              icon={<Award className="h-8 w-8 text-green-500" />}
              title="Badges"
              value={userProgress.badges.length}
              color="from-green-400 to-teal-500"
              progress={Math.min((userProgress.badges.length / 20) * 100, 100)}
            />
            <StatCard 
              icon={<Flame className="h-8 w-8 text-red-500" />}
              title="Streak"
              value={`${userProgress.streak} jours`}
              color="from-red-400 to-pink-500"
              progress={Math.min((userProgress.streak / 7) * 100, 100)}
            />
          </div>
        </div>

        {/* Onglets de navigation */}
        <div className="container mx-auto px-4 py-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="overview">📊 Vue d'ensemble</TabsTrigger>
              <TabsTrigger value="badges">🏆 Badges</TabsTrigger>
              <TabsTrigger value="activities">🎮 Activités</TabsTrigger>
              <TabsTrigger value="achievements">⭐ Achievements</TabsTrigger>
            </TabsList>

            {/* Onglet Vue d'ensemble */}
            <TabsContent value="overview" className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Carte Profil */}
                <Card className="border-4 border-kid-blue shadow-xl">
                  <CardHeader className="bg-gradient-to-br from-kid-blue to-kid-purple text-white rounded-t-lg">
                    <CardTitle className="flex items-center gap-2">
                  <Crown className="h-6 w-6 text-yellow-300" />
                  Mon Profil
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl font-bold text-kid-blue mb-2">Niveau {userProgress.level}</div>
                    <div className="text-sm text-gray-600 mb-4">Explorateur d'IA</div>
                    <div className="p-4 bg-kid-yellow/20 rounded-2xl">
                      <div className="text-2xl font-bold text-kid-blue">{totalHours}h {totalMinutes}m</div>
                      <div className="text-sm text-gray-600">Temps total d'apprentissage</div>
                    </div>
                  </CardContent>
                </Card>

                {/* Carte Objectifs */}
                <Card className="border-4 border-kid-green shadow-xl">
                  <CardHeader className="bg-gradient-to-br from-kid-green to-teal-500 text-white rounded-t-lg">
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-6 w-6 text-yellow-300" />
                      Mes Objectifs
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      {(userProgress.goals || []).slice(0, 3).map((goal) => (
                        <div key={goal.id} className={`p-3 rounded-lg border-2 ${
                          goal.completed 
                            ? 'bg-green-50 border-green-300' 
                            : 'bg-gray-50 border-gray-300'
                        }`}>
                          <div className="flex items-center justify-between mb-1">
                            <span className={`font-medium text-sm ${
                              goal.completed ? 'text-green-800' : 'text-gray-700'
                            }`}>
                              {goal.name}
                            </span>
                            <span className={goal.completed ? 'text-green-600' : 'text-gray-400'}>
                              {goal.completed ? '✅' : '⏳'}
                            </span>
              </div>
                          <div className="text-xs text-gray-600 mb-2">{goal.description}</div>
                          <div className="text-right">
                            <Badge variant="secondary" className="bg-kid-green text-white">
                              +{goal.xp_reward} XP
                            </Badge>
                </div>
              </div>
                      ))}
            </div>
                  </CardContent>
                </Card>

                {/* Carte Leçons Terminées */}
                <Card className="border-4 border-kid-green shadow-xl">
                  <CardHeader className="bg-gradient-to-br from-kid-green to-green-600 text-white rounded-t-lg">
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="h-6 w-6 text-green-200" />
                      Leçons Terminées ({(userProgress.completed_lessons || []).length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-3 max-h-64 overflow-y-auto">
                      {(userProgress.completed_lessons || []).map((lesson) => (
                        <div key={lesson.id} className="p-3 bg-green-50 rounded-lg border border-green-200">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-sm text-green-800">{lesson.lesson_name}</span>
                            <span className="text-xs text-green-600">
                              {new Date(lesson.completed_at).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-green-600">Score: {lesson.score}%</span>
                            <span className="text-xs text-blue-600">{lesson.time_spent} min</span>
                          </div>
                        </div>
                      ))}
                      {(userProgress.completed_lessons || []).length === 0 && (
                        <p className="text-gray-500 text-center py-4">Aucune leçon terminée</p>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Carte Activités Récentes */}
                <Card className="border-4 border-kid-orange shadow-xl">
                  <CardHeader className="bg-gradient-to-br from-kid-orange to-red-500 text-white rounded-t-lg">
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-6 w-6 text-yellow-300" />
                      Activités Récentes
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      {(userProgress.recent_activities || []).slice(0, 3).map((activity) => (
                        <div key={activity.id} className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-sm text-blue-800">{activity.name}</span>
                            <span className="text-xs text-blue-600">{activity.type}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-blue-600">Score: {activity.score}</span>
                            <span className="text-xs text-green-600">+{activity.xp} XP</span>
                          </div>
                        </div>
                      ))}
                      {(userProgress.recent_activities || []).length === 0 && (
                        <div className="text-center py-4 text-gray-500">
                          <div className="text-2xl mb-2">🎯</div>
                          <p className="text-sm">Aucune activité récente</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Onglet Badges */}
            <TabsContent value="badges" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-kid-blue mb-4">🏆 Collection de Badges</h2>
                <p className="text-gray-600">Débloque des badges en progressant dans ton apprentissage !</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {(userProgress.badges || []).map((badge) => (
                  <Card key={badge.id} className="border-2 border-kid-green shadow-lg hover:shadow-xl transition-all duration-300">
                    <CardContent className="p-6 text-center">
                      <div className="text-6xl mb-4">{badge.icon}</div>
                      <h3 className="text-xl font-bold text-kid-green mb-2">{badge.name}</h3>
                      <p className="text-gray-600 mb-4">{badge.description}</p>
                      <Badge variant="secondary" className="bg-kid-green text-white">
                        Débloqué le {new Date(badge.unlocked_at).toLocaleDateString()}
                      </Badge>
                    </CardContent>
                  </Card>
                ))}
                
                {/* Badges à débloquer */}
                {Array.from({ length: Math.max(0, 6 - (userProgress.badges || []).length) }).map((_, index) => (
                  <Card key={`locked-${index}`} className="border-2 border-gray-300 opacity-60">
                    <CardContent className="p-6 text-center">
                      <div className="text-6xl mb-4 text-gray-400">🔒</div>
                      <h3 className="text-xl font-bold text-gray-400 mb-2">Badge Secret</h3>
                      <p className="text-gray-400 mb-4">Continue à apprendre pour le débloquer !</p>
                      <Badge variant="secondary" className="bg-gray-400 text-white">
                        Verrouillé
                      </Badge>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Onglet Activités */}
            <TabsContent value="activities" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-kid-blue mb-4">🎮 Activités Ludiques</h2>
                <p className="text-gray-600">Suis tes progrès dans tous les jeux et activités !</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.entries(GAME_TYPES).map(([gameId, gameType]) => (
                  <Card key={gameId} className="border-2 border-kid-blue shadow-lg hover:shadow-xl transition-all duration-300">
                    <CardHeader className="bg-gradient-to-br from-kid-blue to-kid-purple text-white rounded-t-lg">
                      <CardTitle className="flex items-center gap-2">
                        <span className="text-2xl">{gameType.icon}</span>
                        {gameType.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <p className="text-gray-600 mb-4">{gameType.description}</p>
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span>Difficulté:</span>
                          <Badge variant="outline" className="capitalize">
                            {gameType.difficulty}
                          </Badge>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Durée:</span>
                          <span className="font-medium">{gameType.estimatedTime} min</span>
            </div>
                        <div className="flex justify-between text-sm">
                          <span>Âge:</span>
                          <span className="font-medium">{gameType.minAge}-{gameType.maxAge} ans</span>
          </div>
        </div>
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="text-sm text-gray-600 mb-2">Compétences développées:</div>
                        <div className="flex flex-wrap gap-1">
                          {gameType.skills.slice(0, 3).map((skill) => (
                            <Badge key={skill} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                    </div>
                  </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Onglet Achievements */}
            <TabsContent value="achievements" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-kid-blue mb-4">⭐ Achievements</h2>
                <p className="text-gray-600">Débloque des achievements en accomplissant des objectifs !</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {userProgress.achievements.map((achievement) => (
                  <Card key={achievement.id} className={`border-2 shadow-lg transition-all duration-300 ${
                    achievement.unlocked 
                      ? 'border-kid-green hover:shadow-xl' 
                      : 'border-gray-300 opacity-60'
                  }`}>
                    <CardContent className="p-6 text-center">
                      <div className={`text-6xl mb-4 ${
                        achievement.unlocked ? '' : 'text-gray-400'
                      }`}>
                        {achievement.icon}
                      </div>
                      <h3 className={`text-xl font-bold mb-2 ${
                        achievement.unlocked ? 'text-kid-green' : 'text-gray-700'
                      }`}>
                        {achievement.name}
                      </h3>
                      <p className={`mb-4 ${
                        achievement.unlocked ? 'text-gray-600' : 'text-gray-400'
                      }`}>
                        {achievement.description}
                      </p>
                      <Badge variant="secondary" className={
                        achievement.unlocked 
                          ? 'bg-kid-green text-white' 
                          : 'bg-gray-400 text-white'
                      }>
                        {achievement.unlocked ? 'Débloqué' : 'Verrouillé'}
                      </Badge>
                      {achievement.unlocked && achievement.unlocked_at && (
                        <div className="mt-2 text-xs text-gray-500">
                          Débloqué le {new Date(achievement.unlocked_at).toLocaleDateString()}
                    </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
        
        {/* Boutons d'action */}
        <div className="container mx-auto px-4 py-8 text-center space-y-4">
          <div className="flex justify-center gap-4">
          <Button 
            onClick={refreshProgress} 
            className="bg-kid-blue hover:bg-blue-500 text-lg px-8 py-3"
          >
            <RefreshCw className="h-5 w-5 mr-2" />
            Actualiser la progression
          </Button>
            
            <Button 
              onClick={() => {
                // Forcer le rechargement des données par défaut
                window.location.reload();
              }} 
              className="bg-kid-green hover:bg-green-500 text-lg px-8 py-3"
            >
              <Zap className="h-5 w-5 mr-2" />
              Recharger les données
            </Button>
            
            <Button 
              onClick={() => {
                // Test du contexte
                console.log('Test du contexte Progress:');
                console.log('userProgress:', userProgress);
                console.log('loading:', loading);
                console.log('error:', error);
                alert(`Données de progression: ${JSON.stringify(userProgress, null, 2)}`);
              }} 
              className="bg-kid-purple hover:bg-purple-500 text-lg px-8 py-3"
            >
              <Brain className="h-5 w-5 mr-2" />
              Tester le contexte
            </Button>
          </div>
          
          <div className="text-sm text-gray-600">
            💡 Astuce : Si la page semble vide, clique sur "Recharger les données"
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

type StatCardProps = {
  icon: React.ReactNode;
  title: string;
  value: string | number;
  color: string;
  progress?: number;
};

const StatCard = ({ icon, title, value, color, progress }: StatCardProps) => (
  <div className={`bg-gradient-to-br ${color} p-6 rounded-3xl text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105`}>
    <div className="text-center">
      <div className="mb-4">{icon}</div>
      <h3 className="font-bold text-sm mb-2">{title}</h3>
      <p className="text-2xl font-bold mb-3">{value}</p>
      {progress !== undefined && (
        <div className="w-full bg-white/20 rounded-full h-2">
          <div 
            className="bg-white h-2 rounded-full transition-all duration-500" 
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
      )}
    </div>
  </div>
);

export default ProgressPage;


