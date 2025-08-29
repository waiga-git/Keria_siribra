import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Shield, AlertTriangle, CheckCircle, Brain } from 'lucide-react';

interface ScenarioSimulatorProps {
  onComplete: (score: number, scenariosCompleted: number) => void;
  onClose: () => void;
}

interface Scenario {
  id: string;
  title: string;
  description: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  category: 'privacy' | 'ethics' | 'safety' | 'responsibility';
  points: number;
}

const ScenarioSimulator: React.FC<ScenarioSimulatorProps> = ({ onComplete, onClose }) => {
  const [phase, setPhase] = useState<'intro' | 'scenarios' | 'completed'>('intro');
  const [currentScenario, setCurrentScenario] = useState(0);
  const [score, setScore] = useState(0);
  const [scenariosCompleted, setScenariosCompleted] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [feedbackType, setFeedbackType] = useState<'positive' | 'negative'>('positive');

  const scenarios: Scenario[] = [
    {
      id: '1',
      title: 'Protection de la vie privée',
      description: 'Ton ami veut que tu partages tes photos personnelles sur une app d\'IA. Que fais-tu ?',
      options: [
        'Partager toutes tes photos sans réfléchir',
        'Demander conseil à un adulte avant de partager',
        'Partager seulement les photos floues'
      ],
      correctAnswer: 'Demander conseil à un adulte avant de partager',
      explanation: 'Il est important de protéger ta vie privée et de demander conseil à un adulte avant de partager des informations personnelles.',
      category: 'privacy',
      points: 20
    },
    {
      id: '2',
      title: 'Utilisation éthique',
      description: 'L\'IA te propose de tricher à un devoir. Que choisis-tu ?',
      options: [
        'Utiliser l\'IA pour faire tout le devoir',
        'Utiliser l\'IA seulement pour comprendre le sujet',
        'Ignorer complètement l\'IA'
      ],
      correctAnswer: 'Utiliser l\'IA seulement pour comprendre le sujet',
      explanation: 'L\'IA peut t\'aider à apprendre, mais tu dois faire ton travail toi-même. C\'est plus honnête et tu apprends mieux !',
      category: 'ethics',
      points: 20
    },
    {
      id: '3',
      title: 'Sécurité en ligne',
      description: 'Une IA te demande tes informations personnelles. Comment réagis-tu ?',
      options: [
        'Donner toutes tes informations',
        'Ne jamais donner d\'informations personnelles',
        'Demander à un adulte si c\'est sûr'
      ],
      correctAnswer: 'Demander à un adulte si c\'est sûr',
      explanation: 'Il faut toujours vérifier avec un adulte avant de donner des informations personnelles, même si c\'est une IA.',
      category: 'safety',
      points: 20
    },
    {
      id: '4',
      title: 'Responsabilité créative',
      description: 'Tu utilises l\'IA pour créer un dessin. Comment le présentes-tu ?',
      options: [
        'Dire que c\'est ton dessin original',
        'Expliquer que l\'IA t\'a aidé à le créer',
        'Ne rien dire du tout'
      ],
      correctAnswer: 'Expliquer que l\'IA t\'a aidé à le créer',
      explanation: 'Il est important d\'être honnête sur ce qui est créé par l\'IA et ce qui vient de toi. C\'est plus respectueux !',
      category: 'responsibility',
      points: 20
    },
    {
      id: '5',
      title: 'Vérification des informations',
      description: 'L\'IA te dit quelque chose qui te semble bizarre. Que fais-tu ?',
      options: [
        'Croire l\'IA sans vérifier',
        'Vérifier l\'information avec d\'autres sources',
        'Ignorer complètement l\'information'
      ],
      correctAnswer: 'Vérifier l\'information avec d\'autres sources',
      explanation: 'L\'IA peut se tromper ! Il faut toujours vérifier les informations importantes avec d\'autres sources.',
      category: 'safety',
      points: 20
    }
  ];

  const startScenarios = () => {
    setPhase('scenarios');
  };

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswer(answer);
  };

  const handleAnswerSubmit = () => {
    if (!selectedAnswer) return;

    const scenario = scenarios[currentScenario];
    const isCorrect = selectedAnswer === scenario.correctAnswer;
    
    if (isCorrect) {
      setScore(prev => prev + scenario.points);
      setFeedbackMessage('Excellent ! Tu as fait le bon choix !');
      setFeedbackType('positive');
    } else {
      setFeedbackMessage('Pas tout à fait ! Réfléchis bien à la prochaine fois.');
      setFeedbackType('negative');
    }
    
    setShowFeedback(true);
    setTimeout(() => setShowFeedback(false), 3000);
    
    setScenariosCompleted(prev => prev + 1);
    setSelectedAnswer(null);
    
    if (currentScenario < scenarios.length - 1) {
      setCurrentScenario(prev => prev + 1);
    } else {
      setPhase('completed');
      onComplete(score, scenariosCompleted + 1);
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'privacy': return '🔒';
      case 'ethics': return '⚖️';
      case 'safety': return '🛡️';
      case 'responsibility': return '🤝';
      default: return '❓';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'privacy': return 'bg-blue-100 border-blue-300';
      case 'ethics': return 'bg-purple-100 border-purple-300';
      case 'safety': return 'bg-red-100 border-red-300';
      case 'responsibility': return 'bg-green-100 border-green-300';
      default: return 'bg-gray-100 border-gray-300';
    }
  };

  if (phase === 'completed') {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <Card className="max-w-md w-full mx-4">
          <CardHeader className="text-center">
            <div className="text-6xl mb-4">🏆</div>
            <CardTitle className="text-2xl text-kid-green">Formation terminée !</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-kid-blue mb-2">{score}</div>
              <div className="text-sm text-gray-600">Points totaux</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-kid-green mb-2">{scenariosCompleted}/5</div>
              <div className="text-sm text-gray-600">Scénarios complétés</div>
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
              <CardTitle className="text-2xl text-kid-blue">⚖️ Simulateur de Scénarios IA</CardTitle>
              <Button variant="outline" onClick={onClose}>
                ✕
              </Button>
            </div>
            <p className="text-gray-600">Apprends à utiliser l'IA de façon responsable !</p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-kid-blue/20 p-3 rounded-lg text-center">
                <div className="text-xl font-bold text-kid-blue">{score}</div>
                <div className="text-sm text-gray-600">Points</div>
              </div>
              <div className="bg-kid-green/20 p-3 rounded-lg text-center">
                <div className="text-xl font-bold text-kid-green">{scenariosCompleted}/5</div>
                <div className="text-sm text-gray-600">Scénarios</div>
              </div>
              <div className="bg-kid-yellow/20 p-3 rounded-lg text-center">
                <div className="text-xl font-bold text-kid-yellow">{phase}</div>
                <div className="text-sm text-gray-600">Phase</div>
              </div>
            </div>

            {/* Phase d'introduction */}
            {phase === 'intro' && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="text-6xl mb-4">🛡️</div>
                  <h4 className="text-2xl font-bold text-kid-blue mb-4">Bienvenue au Simulateur de Scénarios IA !</h4>
                  <p className="text-lg text-gray-600 mb-6">
                    Tu vas découvrir comment utiliser l'IA de façon intelligente, respectueuse et sécurisée.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="bg-blue-50 border-blue-200">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="text-2xl">🔒</div>
                        <h5 className="font-semibold text-kid-blue">Protection de la vie privée</h5>
                      </div>
                      <p className="text-sm text-gray-600">Apprends à protéger tes informations personnelles</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-purple-50 border-purple-200">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="text-2xl">⚖️</div>
                        <h5 className="font-semibold text-kid-blue">Éthique et honnêteté</h5>
                      </div>
                      <p className="text-sm text-gray-600">Utilise l'IA de façon juste et honnête</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-red-50 border-red-200">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="text-2xl">🛡️</div>
                        <h5 className="font-semibold text-kid-blue">Sécurité en ligne</h5>
                      </div>
                      <p className="text-sm text-gray-600">Reste en sécurité quand tu utilises l'IA</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-green-50 border-green-200">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="text-2xl">🤝</div>
                        <h5 className="font-semibold text-kid-blue">Responsabilité</h5>
                      </div>
                      <p className="text-sm text-gray-600">Sois responsable de tes actions avec l'IA</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="text-center">
                  <Button onClick={startScenarios} className="bg-kid-green hover:bg-green-600 text-white text-lg px-8 py-3">
                    🚀 Commencer les scénarios
                  </Button>
                </div>
              </div>
            )}

            {/* Phase des scénarios */}
            {phase === 'scenarios' && scenarios[currentScenario] && (
              <div className="space-y-6">
                <div className="text-center">
                  <h4 className="text-lg font-bold text-kid-blue mb-2">Scénario {currentScenario + 1}/5</h4>
                  <div className="flex justify-center mb-4">
                    <div className={`p-3 rounded-full ${getCategoryColor(scenarios[currentScenario].category)}`}>
                      <span className="text-2xl">{getCategoryIcon(scenarios[currentScenario].category)}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progression</span>
                    <span>{scenariosCompleted + 1}/5 scénarios</span>
                  </div>
                  <Progress value={((scenariosCompleted + 1) / 5) * 100} className="h-3" />
                </div>

                <Card className="border-2 border-kid-blue">
                  <CardContent className="p-6">
                    <h5 className="text-xl font-bold text-kid-blue mb-4">{scenarios[currentScenario].title}</h5>
                    <p className="text-gray-700 text-lg mb-6">{scenarios[currentScenario].description}</p>
                    
                    <div className="space-y-3">
                      {scenarios[currentScenario].options.map((option, index) => (
                        <Button
                          key={index}
                          variant={selectedAnswer === option ? "default" : "outline"}
                          className={`w-full h-16 text-left justify-start ${
                            selectedAnswer === option ? "bg-kid-blue" : ""
                          }`}
                          onClick={() => handleAnswerSelect(option)}
                        >
                          <span className="mr-3 text-lg">{String.fromCharCode(65 + index)}.</span>
                          {option}
                        </Button>
                      ))}
                    </div>

                    {selectedAnswer && (
                      <div className="mt-6 text-center">
                        <Button 
                          onClick={handleAnswerSubmit}
                          className="bg-kid-green hover:bg-green-600 text-white px-8"
                        >
                          Valider ma réponse
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Conseils */}
                <div className="bg-kid-yellow/10 p-4 rounded-lg">
                  <h5 className="font-semibold text-kid-blue mb-2">💡 Conseils :</h5>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Réfléchis bien avant de répondre</li>
                    <li>• Pense à ta sécurité et à celle des autres</li>
                    <li>• Demande-toi si c'est honnête et juste</li>
                    <li>• N'hésite pas à demander conseil à un adulte</li>
                  </ul>
                </div>
              </div>
            )}

            {/* Badges disponibles */}
            <div className="bg-kid-purple/10 p-4 rounded-lg">
              <h5 className="font-semibold text-kid-blue mb-2">🏆 Badges à gagner :</h5>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-kid-green text-white">
                  🛡️ Gardien de la sécurité
                </Badge>
                <Badge variant="secondary" className="bg-kid-blue text-white">
                  ⚖️ Maître de l'éthique
                </Badge>
                <Badge variant="secondary" className="bg-kid-purple text-white">
                  🤝 Utilisateur responsable
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Feedback */}
        {showFeedback && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60]">
            <Card className="max-w-md w-full mx-4">
              <CardContent className="p-6 text-center">
                <div className={`text-4xl mb-4 ${feedbackType === 'positive' ? 'text-kid-green' : 'text-kid-red'}`}>
                  {feedbackType === 'positive' ? '🎉' : '💡'}
                </div>
                <p className="text-lg font-medium text-kid-blue mb-4">{feedbackMessage}</p>
                {scenarios[currentScenario] && (
                  <div className="bg-kid-blue/10 p-3 rounded-lg text-left">
                    <h6 className="font-semibold text-kid-blue mb-2">Explication :</h6>
                    <p className="text-sm text-gray-700">{scenarios[currentScenario].explanation}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScenarioSimulator;
