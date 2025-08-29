import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Camera, Eye, Brain, Target } from 'lucide-react';

interface ImageRecognitionProps {
  onComplete: (score: number, accuracy: number) => void;
  onClose: () => void;
}

interface RecognitionTask {
  id: string;
  image: string;
  correctLabel: string;
  options: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
}

const ImageRecognition: React.FC<ImageRecognitionProps> = ({ onComplete, onClose }) => {
  const [phase, setPhase] = useState<'training' | 'testing' | 'completed'>('training');
  const [currentTask, setCurrentTask] = useState(0);
  const [score, setScore] = useState(0);
  const [trainingProgress, setTrainingProgress] = useState(0);
  const [testResults, setTestResults] = useState({ correct: 0, total: 0 });
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [feedbackType, setFeedbackType] = useState<'positive' | 'negative'>('positive');

  // Tâches d'entraînement
  const trainingTasks: RecognitionTask[] = [
    {
      id: 't1',
      image: '🐕',
      correctLabel: 'Chien',
      options: ['Chien', 'Chat', 'Loup', 'Renard'],
      difficulty: 'easy',
      points: 10
    },
    {
      id: 't2',
      image: '🌳',
      correctLabel: 'Arbre',
      options: ['Arbre', 'Buisson', 'Herbe', 'Fleur'],
      difficulty: 'easy',
      points: 10
    },
    {
      id: 't3',
      image: '🚗',
      correctLabel: 'Voiture',
      options: ['Voiture', 'Camion', 'Moto', 'Bus'],
      difficulty: 'easy',
      points: 10
    },
    {
      id: 't4',
      image: '🍎',
      correctLabel: 'Pomme',
      options: ['Pomme', 'Orange', 'Banane', 'Fraise'],
      difficulty: 'easy',
      points: 10
    },
    {
      id: 't5',
      image: '🏠',
      correctLabel: 'Maison',
      options: ['Maison', 'Immeuble', 'Château', 'Cabane'],
      difficulty: 'easy',
      points: 10
    }
  ];

  // Tâches de test
  const testTasks: RecognitionTask[] = [
    {
      id: 'test1',
      image: '🐱',
      correctLabel: 'Chat',
      options: ['Chat', 'Tigre', 'Lion', 'Léopard'],
      difficulty: 'medium',
      points: 20
    },
    {
      id: 'test2',
      image: '🌺',
      correctLabel: 'Fleur',
      options: ['Fleur', 'Arbre', 'Herbe', 'Buisson'],
      difficulty: 'medium',
      points: 20
    },
    {
      id: 'test3',
      image: '🚲',
      correctLabel: 'Vélo',
      options: ['Vélo', 'Moto', 'Scooter', 'Skateboard'],
      difficulty: 'medium',
      points: 20
    }
  ];

  useEffect(() => {
    if (phase === 'training' && trainingProgress >= 5) {
      setPhase('testing');
    }
  }, [trainingProgress, phase]);

  const handleTrainingAnswer = (answer: string) => {
    const task = trainingTasks[currentTask];
    const isCorrect = answer === task.correctLabel;
    
    if (isCorrect) {
      setScore(prev => prev + task.points);
      setFeedbackMessage('Bravo ! Tu as bien reconnu l\'image !');
      setFeedbackType('positive');
    } else {
      setFeedbackMessage(`Oups ! C'était un(e) ${task.correctLabel}`);
      setFeedbackType('negative');
    }
    
    setShowFeedback(true);
    setTimeout(() => setShowFeedback(false), 2000);
    
    setTrainingProgress(prev => prev + 1);
    
    if (currentTask < trainingTasks.length - 1) {
      setCurrentTask(prev => prev + 1);
    }
  };

  const handleTestAnswer = (answer: string) => {
    const task = testTasks[testResults.total];
    const isCorrect = answer === task.correctLabel;
    
    if (isCorrect) {
      setTestResults(prev => ({ ...prev, correct: prev.correct + 1 }));
      setScore(prev => prev + task.points);
      setFeedbackMessage('Excellent ! L\'IA a bien reconnu l\'image !');
      setFeedbackType('positive');
    } else {
      setFeedbackMessage(`L'IA s'est trompée ! C'était un(e) ${task.correctLabel}`);
      setFeedbackType('negative');
    }
    
    setShowFeedback(true);
    setTimeout(() => setShowFeedback(false), 2000);
    
    setTestResults(prev => ({ ...prev, total: prev.total + 1 }));
    
    if (testResults.total + 1 >= testTasks.length) {
      const accuracy = Math.round(((testResults.correct + (isCorrect ? 1 : 0)) / testTasks.length) * 100);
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
            <CardTitle className="text-2xl text-kid-green">Test terminé !</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-kid-blue mb-2">{score}</div>
              <div className="text-sm text-gray-600">Points totaux</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-kid-green mb-2">{testResults.correct}/{testResults.total}</div>
              <div className="text-sm text-gray-600">Réponses correctes</div>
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
              <CardTitle className="text-2xl text-kid-blue">📸 Test de reconnaissance d'images</CardTitle>
              <Button variant="outline" onClick={onClose}>
                ✕
              </Button>
            </div>
            <p className="text-gray-600">Teste la reconnaissance d'images avec l'IA !</p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-kid-blue/20 p-3 rounded-lg text-center">
                <div className="text-xl font-bold text-kid-blue">{score}</div>
                <div className="text-sm text-gray-600">Points</div>
              </div>
              <div className="bg-kid-green/20 p-3 rounded-lg text-center">
                <div className="text-xl font-bold text-kid-green">{phase}</div>
                <div className="text-sm text-gray-600">Phase</div>
              </div>
              <div className="bg-kid-yellow/20 p-3 rounded-lg text-center">
                <div className="text-xl font-bold text-kid-yellow">
                  {phase === 'training' ? `${trainingProgress}/5` : `${testResults.total + 1}/3`}
                </div>
                <div className="text-sm text-gray-600">Progression</div>
              </div>
            </div>

            {/* Phase d'entraînement */}
            {phase === 'training' && (
              <div className="space-y-4">
                <div className="text-center">
                  <h4 className="text-lg font-bold text-kid-blue mb-2">🎓 Phase d'entraînement</h4>
                  <p className="text-gray-600">Apprends à reconnaître les images comme l'IA</p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progression</span>
                    <span>{trainingProgress}/5 exemples</span>
                  </div>
                  <Progress value={(trainingProgress / 5) * 100} className="h-3" />
                </div>

                {trainingTasks[currentTask] && (
                  <div className="text-center space-y-6">
                    <div className="bg-kid-blue/10 p-8 rounded-lg">
                      <div className="text-8xl mb-4">{trainingTasks[currentTask].image}</div>
                      <h5 className="text-lg font-bold text-kid-blue">Qu'est-ce que c'est ?</h5>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      {trainingTasks[currentTask].options.map((option) => (
                        <Button
                          key={option}
                          variant="outline"
                          className="h-16 text-lg font-medium"
                          onClick={() => handleTrainingAnswer(option)}
                        >
                          {option}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Phase de test */}
            {phase === 'testing' && (
              <div className="space-y-4">
                <div className="text-center">
                  <h4 className="text-lg font-bold text-kid-blue mb-2">🧪 Phase de test</h4>
                  <p className="text-gray-600">Maintenant teste l'IA !</p>
                </div>

                {testTasks[testResults.total] && (
                  <div className="text-center space-y-6">
                    <div className="bg-kid-green/10 p-8 rounded-lg">
                      <div className="text-8xl mb-4">{testTasks[testResults.total].image}</div>
                      <h5 className="text-lg font-bold text-kid-blue">L'IA doit reconnaître :</h5>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      {testTasks[testResults.total].options.map((option) => (
                        <Button
                          key={option}
                          variant="outline"
                          className="h-16 text-lg font-medium"
                          onClick={() => handleTestAnswer(option)}
                        >
                          {option}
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
                <li>• <strong>Phase 1 :</strong> Entraîne-toi à reconnaître 5 images simples</li>
                <li>• <strong>Phase 2 :</strong> Teste l'IA avec 3 nouvelles images</li>
                <li>• <strong>Objectif :</strong> Voir si l'IA reconnaît aussi bien que toi !</li>
              </ul>
            </div>

            {/* Badges disponibles */}
            <div className="bg-kid-purple/10 p-4 rounded-lg">
              <h5 className="font-semibold text-kid-blue mb-2">🏆 Badges à gagner :</h5>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-kid-green text-white">
                  👁️ Détective d'images
                </Badge>
                <Badge variant="secondary" className="bg-kid-blue text-white">
                  🧠 Testeur d'IA
                </Badge>
                <Badge variant="secondary" className="bg-kid-purple text-white">
                  🏆 Expert en vision
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Feedback */}
        {showFeedback && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60]">
            <Card className="max-w-sm w-full mx-4">
              <CardContent className="p-6 text-center">
                <div className={`text-4xl mb-4 ${feedbackType === 'positive' ? 'text-kid-green' : 'text-kid-red'}`}>
                  {feedbackType === 'positive' ? '🎉' : '💡'}
                </div>
                <p className="text-lg font-medium text-kid-blue">{feedbackMessage}</p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageRecognition;
