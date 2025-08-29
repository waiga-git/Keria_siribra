import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Camera, CheckCircle, XCircle, Trophy, Star } from 'lucide-react';

interface InteractiveHuntProps {
  onComplete: (score: number, foundObjects: number) => void;
  onClose: () => void;
}

const InteractiveHunt: React.FC<InteractiveHuntProps> = ({ onComplete, onClose }) => {
  const [foundObjects, setFoundObjects] = useState<string[]>([]);
  const [currentObject, setCurrentObject] = useState<string>('');
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [gameCompleted, setGameCompleted] = useState(false);

  // Objets à trouver avec de l'IA
  const objectsToFind = [
    { id: 'smartphone', name: '📱 Smartphone/Tablette', description: 'Reconnaissance faciale, assistant vocal', points: 20 },
    { id: 'tv', name: '📺 Télé connectée/Box', description: 'Recommandations personnalisées, reconnaissance vocale', points: 20 },
    { id: 'console', name: '🎮 Console de jeux', description: 'IA pour les PNJ, adaptation du niveau', points: 20 },
    { id: 'assistant', name: '🔊 Assistant vocal', description: 'Alexa, Google, Siri - IA conversationnelle', points: 20 },
    { id: 'car', name: '🚗 Voiture récente', description: 'GPS intelligent, assistance à la conduite', points: 20 }
  ];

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

  const handleObjectFound = (objectId: string) => {
    if (!foundObjects.includes(objectId)) {
      const object = objectsToFind.find(obj => obj.id === objectId);
      if (object) {
        setFoundObjects(prev => [...prev, objectId]);
        setScore(prev => prev + object.points);
        setCurrentObject(objectId);
        
        // Vérifier si tous les objets sont trouvés
        if (foundObjects.length + 1 === objectsToFind.length) {
          setTimeout(() => {
            setGameCompleted(true);
            endGame();
          }, 1000);
        }
      }
    }
  };

  const endGame = () => {
    const bonusPoints = Math.floor(timeLeft / 10); // Bonus pour le temps restant
    const finalScore = score + bonusPoints;
    onComplete(finalScore, foundObjects.length);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (gameCompleted) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <Card className="max-w-md w-full mx-4">
          <CardHeader className="text-center">
            <div className="text-6xl mb-4">🏆</div>
            <CardTitle className="text-2xl text-kid-green">Chasse au trésor terminée !</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-kid-blue mb-2">{score}</div>
              <div className="text-sm text-gray-600">Points totaux</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-kid-green mb-2">{foundObjects.length}/5</div>
              <div className="text-sm text-gray-600">Objets trouvés</div>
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
      <div className="max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-2xl text-kid-blue">🔍 Chasse au trésor IA</CardTitle>
              <Button variant="outline" onClick={onClose}>
                ✕
              </Button>
            </div>
            <p className="text-gray-600">Trouve tous les objets avec de l'IA dans ta maison !</p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Barre de progression */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progression</span>
                <span>{foundObjects.length}/5 objets trouvés</span>
              </div>
              <Progress value={(foundObjects.length / 5) * 100} className="h-3" />
            </div>

            {/* Timer et score */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-kid-yellow/20 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-kid-yellow">{formatTime(timeLeft)}</div>
                <div className="text-sm text-gray-600">Temps restant</div>
              </div>
              <div className="bg-kid-green/20 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-kid-green">{score}</div>
                <div className="text-sm text-gray-600">Points</div>
              </div>
            </div>

            {/* Grille des objets */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {objectsToFind.map((object) => {
                const isFound = foundObjects.includes(object.id);
                return (
                  <Card 
                    key={object.id} 
                    className={`cursor-pointer transition-all duration-300 ${
                      isFound 
                        ? 'border-kid-green bg-green-50' 
                        : 'border-gray-200 hover:border-kid-blue hover:shadow-lg'
                    }`}
                    onClick={() => !isFound && handleObjectFound(object.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="text-3xl">{object.name.split(' ')[0]}</div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-kid-blue">
                            {object.name.split(' ').slice(1).join(' ')}
                          </h4>
                          <p className="text-sm text-gray-600">{object.description}</p>
                          <div className="flex items-center gap-2 mt-2">
                            {isFound ? (
                              <>
                                <CheckCircle className="h-4 w-4 text-kid-green" />
                                <span className="text-sm text-kid-green font-medium">Trouvé !</span>
                                <Badge variant="secondary" className="bg-kid-green text-white">
                                  +{object.points} pts
                                </Badge>
                              </>
                            ) : (
                              <>
                                <Camera className="h-4 w-4 text-kid-blue" />
                                <span className="text-sm text-kid-blue">Clique pour trouver</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Instructions */}
            <div className="bg-kid-blue/10 p-4 rounded-lg">
              <h5 className="font-semibold text-kid-blue mb-2">📋 Comment jouer :</h5>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Clique sur chaque objet que tu trouves chez toi</li>
                <li>• Explique pourquoi tu penses qu'il y a de l'IA dedans</li>
                <li>• Collectionne tous les objets pour gagner des badges !</li>
                <li>• Plus tu trouves vite, plus tu gagnes de points bonus !</li>
              </ul>
            </div>

            {/* Badges disponibles */}
            <div className="bg-kid-yellow/10 p-4 rounded-lg">
              <h5 className="font-semibold text-kid-blue mb-2">🏆 Badges à gagner :</h5>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-kid-green text-white">
                  🔍 Détective IA
                </Badge>
                <Badge variant="secondary" className="bg-kid-blue text-white">
                  🏆 Chasseur de trésors
                </Badge>
                <Badge variant="secondary" className="bg-kid-purple text-white">
                  ⚡ Rapide comme l'éclair
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default InteractiveHunt;
