import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { BookOpen, CheckCircle, Clock, Target } from 'lucide-react';

interface ExercisePlayerProps {
  exercise: any;
  onComplete: (score: number, timeSpent: number) => void;
  onClose: () => void;
}

const ExercisePlayer: React.FC<ExercisePlayerProps> = ({ exercise, onComplete, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [timeSpent, setTimeSpent] = useState(0);
  const [exerciseCompleted, setExerciseCompleted] = useState(false);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);

  // Simuler des étapes d'exercice basées sur le type
  const exerciseSteps = generateExerciseSteps(exercise);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeSpent(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const generateExerciseSteps = (exercise: any) => {
    const steps = [];
    
    switch (exercise.exercise_type) {
      case 'coding':
        steps.push(
          { type: 'instruction', content: 'Lis attentivement les instructions de l\'exercice' },
          { type: 'coding', content: 'Écris le code demandé dans l\'éditeur' },
          { type: 'testing', content: 'Teste ton code avec les exemples fournis' },
          { type: 'reflection', content: 'Réfléchis à ce que tu as appris' }
        );
        break;
      case 'problem_solving':
        steps.push(
          { type: 'analysis', content: 'Analyse le problème étape par étape' },
          { type: 'planning', content: 'Fais un plan pour résoudre le problème' },
          { type: 'execution', content: 'Exécute ton plan' },
          { type: 'verification', content: 'Vérifie ta solution' }
        );
        break;
      case 'experiment':
        steps.push(
          { type: 'hypothesis', content: 'Formule une hypothèse' },
          { type: 'experiment', content: 'Conduis l\'expérience' },
          { type: 'observation', content: 'Observe les résultats' },
          { type: 'conclusion', content: 'Tire tes conclusions' }
        );
        break;
      default:
        steps.push(
          { type: 'reading', content: 'Lis le contenu de l\'exercice' },
          { type: 'practice', content: 'Pratique les concepts appris' },
          { type: 'application', content: 'Applique tes connaissances' },
          { type: 'evaluation', content: 'Évalue tes progrès' }
        );
    }
    
    return steps;
  };

  const handleStepComplete = () => {
    const stepPoints = 25; // Points par étape
    setScore(prev => prev + stepPoints);
    
    if (currentStep < exerciseSteps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setExerciseCompleted(true);
      onComplete(score + stepPoints, timeSpent);
    }
  };

  const handleAnswerSubmit = (answer: string) => {
    setUserAnswers(prev => [...prev, answer]);
    setShowFeedback(true);
    setTimeout(() => setShowFeedback(false), 2000);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (exerciseCompleted) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <Card className="max-w-md w-full mx-4">
          <CardHeader className="text-center">
            <div className="text-6xl mb-4">🏆</div>
            <CardTitle className="text-2xl text-kid-green">Exercice terminé !</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-kid-blue mb-2">{score}</div>
              <div className="text-sm text-gray-600">Points totaux</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-kid-green mb-2">{formatTime(timeSpent)}</div>
              <div className="text-sm text-gray-600">Temps passé</div>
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
              <CardTitle className="text-2xl text-kid-blue">📚 {exercise.title}</CardTitle>
              <Button variant="outline" onClick={onClose}>
                ✕
              </Button>
            </div>
            <p className="text-gray-600">{exercise.description}</p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-kid-blue/20 p-3 rounded-lg text-center">
                <div className="text-xl font-bold text-kid-blue">{score}</div>
                <div className="text-sm text-gray-600">Points</div>
              </div>
              <div className="bg-kid-green/20 p-3 rounded-lg text-center">
                <div className="text-xl font-bold text-kid-green">{currentStep + 1}/{exerciseSteps.length}</div>
                <div className="text-sm text-gray-600">Étape</div>
              </div>
              <div className="bg-kid-yellow/20 p-3 rounded-lg text-center">
                <div className="text-xl font-bold text-kid-yellow">{formatTime(timeSpent)}</div>
                <div className="text-sm text-gray-600">Temps</div>
              </div>
            </div>

            {/* Progression */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progression</span>
                <span>{currentStep + 1}/{exerciseSteps.length} étapes</span>
              </div>
              <Progress value={((currentStep + 1) / exerciseSteps.length) * 100} className="h-3" />
            </div>

            {/* Contenu de l'exercice */}
            <div className="bg-white border-2 border-kid-blue rounded-xl p-6">
              <div className="mb-4">
                <Badge variant="secondary" className="bg-kid-blue text-white">
                  Étape {currentStep + 1} : {exerciseSteps[currentStep].type}
                </Badge>
              </div>
              
              <div className="prose max-w-none">
                <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {exercise.content}
                </div>
              </div>

              {/* Instructions spécifiques à l'étape */}
              <div className="mt-6 bg-kid-blue/10 p-4 rounded-lg">
                <h5 className="font-semibold text-kid-blue mb-2">📋 Instructions pour cette étape :</h5>
                <p className="text-gray-700">{exerciseSteps[currentStep].content}</p>
              </div>
            </div>

            {/* Zone de travail selon le type d'exercice */}
            {exercise.exercise_type === 'coding' && (
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                <div className="mb-2 text-white">💻 Éditeur de code :</div>
                <div className="space-y-1">
                  <div># Écris ton code ici</div>
                  <div>print("Bonjour l'IA !")</div>
                  <div># ...</div>
                </div>
              </div>
            )}

            {exercise.exercise_type === 'problem_solving' && (
              <div className="bg-kid-yellow/10 p-4 rounded-lg">
                <h5 className="font-semibold text-kid-blue mb-2">🧠 Zone de réflexion :</h5>
                <textarea
                  className="w-full p-3 border border-gray-300 rounded-lg h-24"
                  placeholder="Écris tes idées, ton plan, tes calculs..."
                />
              </div>
            )}

            {exercise.exercise_type === 'experiment' && (
              <div className="bg-kid-green/10 p-4 rounded-lg">
                <h5 className="font-semibold text-kid-blue mb-2">🔬 Zone d'expérimentation :</h5>
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-16">
                    🧪 Lancer l'expérience
                  </Button>
                  <Button variant="outline" className="h-16">
                    📊 Voir les résultats
                  </Button>
                </div>
              </div>
            )}

            {/* Bouton pour passer à l'étape suivante */}
            <div className="text-center">
              <Button 
                onClick={handleStepComplete}
                className="bg-kid-green hover:bg-green-600 text-white px-8 py-3 text-lg"
              >
                ✅ Étape terminée
              </Button>
            </div>

            {/* Conseils */}
            <div className="bg-kid-purple/10 p-4 rounded-lg">
              <h5 className="font-semibold text-kid-blue mb-2">💡 Conseils :</h5>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Prends ton temps pour bien comprendre chaque étape</li>
                <li>• N'hésite pas à faire des essais et des erreurs</li>
                <li>• Demande de l'aide si tu es bloqué</li>
                <li>• Réfléchis à ce que tu apprends à chaque étape</li>
              </ul>
            </div>

            {/* Badges disponibles */}
            <div className="bg-kid-yellow/10 p-4 rounded-lg">
              <h5 className="font-semibold text-kid-blue mb-2">🏆 Badges à gagner :</h5>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-kid-green text-white">
                  📚 Étudiant appliqué
                </Badge>
                <Badge variant="secondary" className="bg-kid-blue text-white">
                  🧠 Résolveur de problèmes
                </Badge>
                <Badge variant="secondary" className="bg-kid-purple text-white">
                  ⚡ Apprenant rapide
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
                <div className="text-4xl mb-4 text-kid-green">🎉</div>
                <p className="text-lg font-medium text-kid-blue">Bonne réponse !</p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExercisePlayer;
