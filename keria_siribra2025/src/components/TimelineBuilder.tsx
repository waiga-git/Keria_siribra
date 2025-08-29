import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Clock, CheckCircle, Star, Trophy, Lightbulb } from 'lucide-react';

interface TimelineBuilderProps {
  onComplete: (score: number, activitiesPlaced: number) => void;
  onClose: () => void;
}

interface Activity {
  id: string;
  name: string;
  emoji: string;
  description: string;
  time: string;
  aiExplanation: string;
  points: number;
}

const TimelineBuilder: React.FC<TimelineBuilderProps> = ({ onComplete, onClose }) => {
  const [placedActivities, setPlacedActivities] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(420); // 7 minutes
  const [gameCompleted, setGameCompleted] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  // Activités disponibles à placer sur la timeline
  const availableActivities: Activity[] = [
    {
      id: 'wakeup',
      name: 'Se réveiller',
      emoji: '🌅',
      description: 'Réveil intelligent',
      time: '7:00',
      aiExplanation: 'Ton réveil intelligent utilise l\'IA pour analyser ton sommeil et te réveiller au bon moment !',
      points: 15
    },
    {
      id: 'breakfast',
      name: 'Petit-déjeuner',
      emoji: '🍳',
      description: 'Micro-ondes connecté',
      time: '7:30',
      aiExplanation: 'Le micro-ondes connecté utilise l\'IA pour cuire tes aliments à la perfection !',
      points: 15
    },
    {
      id: 'school',
      name: 'Aller à l\'école',
      emoji: '🚌',
      description: 'GPS dans le bus',
      time: '8:00',
      aiExplanation: 'Le GPS utilise l\'IA pour trouver le meilleur chemin et éviter les embouteillages !',
      points: 20
    },
    {
      id: 'class',
      name: 'Cours avec tablette',
      emoji: '📚',
      description: 'Apps éducatives',
      time: '9:00',
      aiExplanation: 'Les apps éducatives s\'adaptent à ton niveau grâce à l\'IA !',
      points: 25
    },
    {
      id: 'gaming',
      name: 'Jouer aux jeux vidéo',
      emoji: '🎮',
      description: 'IA pour les PNJ',
      time: '16:00',
      aiExplanation: 'Les personnages du jeu réagissent intelligemment grâce à l\'IA !',
      points: 20
    },
    {
      id: 'youtube',
      name: 'Regarder YouTube/Netflix',
      emoji: '📺',
      description: 'Recommandations IA',
      time: '17:00',
      aiExplanation: 'YouTube utilise l\'IA pour te proposer des vidéos que tu vas aimer !',
      points: 20
    },
    {
      id: 'shopping',
      name: 'Courses avec parents',
      emoji: '🛒',
      description: 'Caisse automatique',
      time: '18:00',
      aiExplanation: 'Les caisses automatiques reconnaissent tes produits grâce à l\'IA !',
      points: 15
    },
    {
      id: 'story',
      name: 'Histoire du soir',
      emoji: '🌙',
      description: 'Assistant vocal',
      time: '20:00',
      aiExplanation: 'L\'assistant vocal raconte des histoires personnalisées avec l\'IA !',
      points: 20
    }
  ];

  // Timeline de 7h à 21h
  const timelineHours = Array.from({ length: 15 }, (_, i) => i + 7);

  useEffect(() => {
    if (timeLeft > 0 && !gameCompleted) {
      const timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && !gameCompleted) {
      endGame();
    }
  }, [timeLeft, gameCompleted]);

  const handleActivityPlace = (activity: Activity) => {
    if (!placedActivities.includes(activity.id)) {
      setPlacedActivities(prev => [...prev, activity.id]);
      setScore(prev => prev + activity.points);
      setSelectedActivity(activity);
      setShowExplanation(true);
      
      // Vérifier si toutes les activités sont placées
      if (placedActivities.length + 1 === availableActivities.length) {
        setTimeout(() => {
          setGameCompleted(true);
          endGame();
        }, 2000);
      }
    }
  };

  const endGame = () => {
    const bonusPoints = Math.floor(timeLeft / 10); // Bonus pour le temps restant
    const finalScore = score + bonusPoints;
    onComplete(finalScore, placedActivities.length);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getActivityAtTime = (hour: number) => {
    return availableActivities.find(activity => {
      const activityHour = parseInt(activity.time.split(':')[0]);
      return activityHour === hour && placedActivities.includes(activity.id);
    });
  };

  if (gameCompleted) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <Card className="max-w-md w-full mx-4">
          <CardHeader className="text-center">
            <div className="text-6xl mb-4">🏆</div>
            <CardTitle className="text-2xl text-kid-green">Timeline terminée !</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-kid-blue mb-2">{score}</div>
              <div className="text-sm text-gray-600">Points totaux</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-kid-green mb-2">{placedActivities.length}/8</div>
              <div className="text-sm text-gray-600">Activités placées</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-kid-yellow mb-2">{formatTime(timeLeft)}</div>
              <div className="text-sm text-gray-600">Temps restant</div>
            </div>
            <Button onClick={onClose} className="w-full bg-kid-blue hover:bg-blue-600">
              Retour à la leçon
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="max-w-6xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-2xl text-kid-blue">⏰ Ma journée avec l'IA</CardTitle>
              <Button variant="outline" onClick={onClose}>
                ✕
              </Button>
            </div>
            <p className="text-gray-600">Crée ta timeline d'une journée type en identifiant quand tu uses l'IA !</p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Barre de progression et stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progression</span>
                  <span>{placedActivities.length}/8 activités</span>
                </div>
                <Progress value={(placedActivities.length / 8) * 100} className="h-3" />
              </div>
              <div className="bg-kid-yellow/20 p-3 rounded-lg text-center">
                <div className="text-xl font-bold text-kid-yellow">{formatTime(timeLeft)}</div>
                <div className="text-sm text-gray-600">Temps restant</div>
              </div>
              <div className="bg-kid-green/20 p-3 rounded-lg text-center">
                <div className="text-xl font-bold text-kid-green">{score}</div>
                <div className="text-sm text-gray-600">Points</div>
              </div>
            </div>

            {/* Timeline principale */}
            <div className="bg-white border-2 border-kid-blue rounded-xl p-6">
              <h3 className="text-lg font-bold text-kid-blue mb-4 text-center">Timeline de ta journée</h3>
              <div className="relative">
                {/* Ligne de temps */}
                <div className="absolute left-0 top-1/2 w-full h-1 bg-kid-blue -translate-y-1/2"></div>
                
                {/* Heures et activités */}
                <div className="relative z-10">
                  <div className="grid grid-cols-15 gap-2">
                    {timelineHours.map((hour) => {
                      const activity = getActivityAtTime(hour);
                      return (
                        <div key={hour} className="text-center">
                          <div className="text-sm font-bold text-kid-blue mb-2">{hour}:00</div>
                          {activity ? (
                            <div className="bg-kid-green/20 border-2 border-kid-green rounded-lg p-2 cursor-pointer hover:bg-kid-green/30 transition-colors"
                                 onClick={() => {
                                   setSelectedActivity(activity);
                                   setShowExplanation(true);
                                 }}>
                              <div className="text-2xl mb-1">{activity.emoji}</div>
                              <div className="text-xs font-medium text-kid-blue">{activity.name}</div>
                              <Badge variant="secondary" className="bg-kid-green text-white text-xs mt-1">
                                +{activity.points}
                              </Badge>
                            </div>
                          ) : (
                            <div className="w-16 h-16 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-400">
                              ?
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Activités disponibles */}
            <div className="bg-kid-yellow/10 p-4 rounded-lg">
              <h4 className="font-semibold text-kid-blue mb-3">🎯 Activités disponibles :</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {availableActivities.map((activity) => {
                  const isPlaced = placedActivities.includes(activity.id);
                  return (
                    <Card 
                      key={activity.id}
                      className={`cursor-pointer transition-all duration-300 ${
                        isPlaced 
                          ? 'border-kid-green bg-green-50 opacity-60' 
                          : 'border-gray-200 hover:border-kid-blue hover:shadow-lg'
                      }`}
                      onClick={() => !isPlaced && handleActivityPlace(activity)}
                    >
                      <CardContent className="p-3 text-center">
                        <div className="text-2xl mb-2">{activity.emoji}</div>
                        <h5 className="font-medium text-kid-blue text-sm">{activity.name}</h5>
                        <p className="text-xs text-gray-600">{activity.description}</p>
                        {!isPlaced && (
                          <Badge variant="secondary" className="bg-kid-blue text-white text-xs mt-2">
                            Clique pour placer
                          </Badge>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-kid-blue/10 p-4 rounded-lg">
              <h5 className="font-semibold text-kid-blue mb-2">📋 Comment jouer :</h5>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Clique sur les activités pour les placer sur la timeline</li>
                <li>• Place-les à l'heure où tu les fais habituellement</li>
                <li>• Découvre où se cache l'IA dans chaque activité</li>
                <li>• Collectionne les badges "Détective IA" !</li>
              </ul>
            </div>

            {/* Badges disponibles */}
            <div className="bg-kid-purple/10 p-4 rounded-lg">
              <h5 className="font-semibold text-kid-blue mb-2">🏆 Badges à gagner :</h5>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-kid-green text-white">
                  ⏰ Chronomètre
                </Badge>
                <Badge variant="secondary" className="bg-kid-blue text-white">
                  🔍 Détective IA
                </Badge>
                <Badge variant="secondary" className="bg-kid-purple text-white">
                  🏆 Expert IA
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Modal d'explication */}
        {showExplanation && selectedActivity && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60]">
            <Card className="max-w-md w-full mx-4">
              <CardHeader>
                <CardTitle className="text-xl text-kid-blue flex items-center gap-2">
                  {selectedActivity.emoji} {selectedActivity.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-kid-blue/10 p-3 rounded-lg">
                  <h6 className="font-semibold text-kid-blue mb-2">🤖 Où se cache l'IA ?</h6>
                  <p className="text-sm text-gray-700">{selectedActivity.aiExplanation}</p>
                </div>
                <div className="text-center">
                  <Badge variant="secondary" className="bg-kid-green text-white">
                    +{selectedActivity.points} points gagnés !
                  </Badge>
                </div>
                <Button onClick={() => setShowExplanation(false)} className="w-full bg-kid-blue hover:bg-blue-600">
                  Super ! J'ai compris
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default TimelineBuilder;
