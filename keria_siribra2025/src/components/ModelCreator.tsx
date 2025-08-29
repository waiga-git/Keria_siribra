import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { FlaskConical, TestTube, Brain, Trophy } from 'lucide-react';

interface ModelCreatorProps {
  onComplete: (score: number, modelAccuracy: number) => void;
  onClose: () => void;
}

interface TrainingData {
  id: string;
  features: string[];
  animal: string;
  emoji: string;
}

const ModelCreator: React.FC<ModelCreatorProps> = ({ onComplete, onClose }) => {
  const [phase, setPhase] = useState<'collect' | 'train' | 'test' | 'completed'>('collect');
  const [trainingData, setTrainingData] = useState<TrainingData[]>([]);
  const [modelAccuracy, setModelAccuracy] = useState(0);
  const [score, setScore] = useState(0);
  const [currentData, setCurrentData] = useState<TrainingData | null>(null);
  const [testResults, setTestResults] = useState({ correct: 0, total: 0 });

  // Données d'entraînement disponibles
  const availableData: TrainingData[] = [
    { id: 'd1', features: ['4 pattes', 'aboie'], animal: 'Chien', emoji: '🐕' },
    { id: 'd2', features: ['4 pattes', 'remue queue'], animal: 'Chien', emoji: '🐕' },
    { id: 'c1', features: ['4 pattes', 'miaule'], animal: 'Chat', emoji: '🐱' },
    { id: 'c2', features: ['4 pattes', 'grimpe arbres'], animal: 'Chat', emoji: '🐱' },
    { id: 'o1', features: ['2 pattes', 'vole'], animal: 'Oiseau', emoji: '🐦' },
    { id: 'o2', features: ['2 pattes', 'gazouille'], animal: 'Oiseau', emoji: '🐦' },
    { id: 'p1', features: ['nage', 'vit eau'], animal: 'Poisson', emoji: '🐠' },
    { id: 'p2', features: ['nage', 'nageoires'], animal: 'Poisson', emoji: '🐠' }
  ];

  // Exemples de test
  const testExamples = [
    { features: ['4 pattes', 'aboie'], correct: 'Chien' },
    { features: ['4 pattes', 'miaule'], correct: 'Chat' },
    { features: ['2 pattes', 'vole'], correct: 'Oiseau' }
  ];

  useEffect(() => {
    if (phase === 'collect' && trainingData.length >= 6) {
      setPhase('train');
    }
  }, [trainingData, phase]);

  const handleDataCollection = (data: TrainingData) => {
    if (!trainingData.find(d => d.id === data.id)) {
      setTrainingData(prev => [...prev, data]);
      setScore(prev => prev + 10);
    }
  };

  const startTraining = () => {
    setPhase('train');
    // Simulation de l'entraînement
    setTimeout(() => {
      setPhase('test');
    }, 2000);
  };

  const handleTest = (guessedAnimal: string, correctAnimal: string) => {
    const isCorrect = guessedAnimal === correctAnimal;
    if (isCorrect) {
      setTestResults(prev => ({ ...prev, correct: prev.correct + 1 }));
      setScore(prev => prev + 20);
    }
    setTestResults(prev => ({ ...prev, total: prev.total + 1 }));

    if (testResults.total + 1 >= testExamples.length) {
      const accuracy = Math.round(((testResults.correct + (isCorrect ? 1 : 0)) / testExamples.length) * 100);
      setModelAccuracy(accuracy);
      setPhase('completed');
      onComplete(score, accuracy);
    }
  };

  if (phase === 'completed') {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <Card className="max-w-md w-full mx-4">
          <CardHeader className="text-center">
            <div className="text-6xl mb-4">🏆</div>
            <CardTitle className="text-2xl text-kid-green">Modèle terminé !</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-kid-blue mb-2">{score}</div>
              <div className="text-sm text-gray-600">Points totaux</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-kid-green mb-2">{modelAccuracy}%</div>
              <div className="text-sm text-gray-600">Précision du modèle</div>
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
              <CardTitle className="text-2xl text-kid-blue">🔬 Créer ton premier modèle</CardTitle>
              <Button variant="outline" onClick={onClose}>
                ✕
              </Button>
            </div>
            <p className="text-gray-600">Crée un modèle d'IA simple pour reconnaître les animaux !</p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-kid-blue/20 p-3 rounded-lg text-center">
                <div className="text-xl font-bold text-kid-blue">{score}</div>
                <div className="text-sm text-gray-600">Points</div>
              </div>
              <div className="bg-kid-green/20 p-3 rounded-lg text-center">
                <div className="text-xl font-bold text-kid-green">{trainingData.length}/6</div>
                <div className="text-sm text-gray-600">Données collectées</div>
              </div>
              <div className="bg-kid-yellow/20 p-3 rounded-lg text-center">
                <div className="text-xl font-bold text-kid-yellow">{phase}</div>
                <div className="text-sm text-gray-600">Phase</div>
              </div>
            </div>

            {/* Phase de collecte */}
            {phase === 'collect' && (
              <div className="space-y-4">
                <div className="text-center">
                  <h4 className="text-lg font-bold text-kid-blue mb-2">📊 Phase 1 : Collecter les données</h4>
                  <p className="text-gray-600">Rassemble des exemples pour entraîner ton modèle</p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progression</span>
                    <span>{trainingData.length}/6 exemples</span>
                  </div>
                  <Progress value={(trainingData.length / 6) * 100} className="h-3" />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {availableData.map((data) => {
                    const isCollected = trainingData.find(d => d.id === data.id);
                    return (
                      <Card 
                        key={data.id}
                        className={`cursor-pointer transition-all duration-300 ${
                          isCollected 
                            ? 'border-kid-green bg-green-50' 
                            : 'border-gray-200 hover:border-kid-blue hover:shadow-lg'
                        }`}
                        onClick={() => !isCollected && handleDataCollection(data)}
                      >
                        <CardContent className="p-3 text-center">
                          <div className="text-2xl mb-2">{data.emoji}</div>
                          <h5 className="font-medium text-kid-blue text-sm">{data.animal}</h5>
                          <div className="text-xs text-gray-600 space-y-1">
                            {data.features.map((feature, i) => (
                              <div key={i}>• {feature}</div>
                            ))}
                          </div>
                          {!isCollected && (
                            <Badge variant="secondary" className="bg-kid-blue text-white text-xs mt-2">
                              Clique pour collecter
                            </Badge>
                          )}
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Phase d'entraînement */}
            {phase === 'train' && (
              <div className="text-center space-y-4">
                <h4 className="text-lg font-bold text-kid-blue mb-2">🧠 Phase 2 : Entraîner le modèle</h4>
                <div className="text-4xl mb-4">🤖</div>
                <p className="text-gray-600">Ton modèle apprend avec les données collectées...</p>
                <div className="animate-pulse">
                  <div className="w-16 h-16 bg-kid-blue rounded-full mx-auto mb-4"></div>
                  <p className="text-sm text-gray-500">Entraînement en cours...</p>
                </div>
                <Button onClick={startTraining} className="bg-kid-green">
                  Commencer l'entraînement
                </Button>
              </div>
            )}

            {/* Phase de test */}
            {phase === 'test' && (
              <div className="space-y-4">
                <div className="text-center">
                  <h4 className="text-lg font-bold text-kid-blue mb-2">🧪 Phase 3 : Tester le modèle</h4>
                  <p className="text-gray-600">Vérifie si ton modèle fonctionne bien !</p>
                </div>

                {testExamples[testResults.total] && (
                  <div className="text-center space-y-4">
                    <div className="bg-kid-blue/10 p-4 rounded-lg">
                      <h5 className="font-semibold text-kid-blue mb-2">Test {testResults.total + 1}/3</h5>
                      <p className="text-gray-700">
                        <strong>Caractéristiques :</strong><br/>
                        {testExamples[testResults.total].features.map((feature, i) => (
                          <span key={i}>• {feature}<br/></span>
                        ))}
                      </p>
                    </div>
                    
                    <h6 className="font-medium text-kid-blue">Quel animal est-ce ?</h6>
                    
                    <div className="grid grid-cols-2 gap-4">
                      {['Chien', 'Chat', 'Oiseau', 'Poisson'].map((animal) => (
                        <Button
                          key={animal}
                          variant="outline"
                          className="h-12"
                          onClick={() => handleTest(animal, testExamples[testResults.total].correct)}
                        >
                          {animal}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Instructions */}
            <div className="bg-kid-blue/10 p-4 rounded-lg">
              <h5 className="font-semibold text-kid-blue mb-2">📋 Comment ça marche :</h5>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• <strong>Phase 1 :</strong> Collecte 6 exemples d'animaux avec leurs caractéristiques</li>
                <li>• <strong>Phase 2 :</strong> Le modèle apprend à partir de ces exemples</li>
                <li>• <strong>Phase 3 :</strong> Teste ton modèle avec de nouveaux exemples</li>
                <li>• <strong>Objectif :</strong> Créer un modèle précis qui reconnaît les animaux !</li>
              </ul>
            </div>

            {/* Badges disponibles */}
            <div className="bg-kid-purple/10 p-4 rounded-lg">
              <h5 className="font-semibold text-kid-blue mb-2">🏆 Badges à gagner :</h5>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-kid-green text-white">
                  🔬 Scientifique en herbe
                </Badge>
                <Badge variant="secondary" className="bg-kid-blue text-white">
                  🧠 Créateur de modèles
                </Badge>
                <Badge variant="secondary" className="bg-kid-purple text-white">
                  🏆 Maître de l'IA
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ModelCreator;
