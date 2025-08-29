import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

interface RobotTrainingProps {
  onComplete: (score: number, accuracy: number) => void;
  onClose: () => void;
}

const RobotTraining: React.FC<RobotTrainingProps> = ({ onComplete, onClose }) => {
  const [phase, setPhase] = useState<'training' | 'testing' | 'completed'>('training');
  const [trainingProgress, setTrainingProgress] = useState(0);
  const [testResults, setTestResults] = useState({ correct: 0, total: 0 });
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);

  const handleTrainingExample = () => {
    setTrainingProgress(prev => prev + 1);
    if (trainingProgress + 1 >= 15) {
      setPhase('testing');
    }
  };

  const handleTestExample = (isCorrect: boolean) => {
    if (isCorrect) {
      setTestResults(prev => ({ ...prev, correct: prev.correct + 1 }));
      setScore(prev => prev + 20);
    }
    setTestResults(prev => ({ ...prev, total: prev.total + 1 }));

    if (testResults.total + 1 >= 5) {
      setPhase('completed');
      const accuracy = Math.round((testResults.correct + (isCorrect ? 1 : 0)) / 5 * 100);
      onComplete(score, accuracy);
    }
  };

  if (phase === 'completed') {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <Card className="max-w-md w-full mx-4">
          <CardHeader className="text-center">
            <div className="text-6xl mb-4">🏆</div>
            <CardTitle className="text-2xl text-kid-green">Entraînement terminé !</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-kid-blue mb-2">{score}</div>
              <div className="text-sm text-gray-600">Points totaux</div>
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
      <div className="max-w-4xl w-full mx-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl text-kid-blue">🤖 L'École des Robots</CardTitle>
            <p className="text-gray-600">Entraîne ton robot virtuel à reconnaître les formes !</p>
          </CardHeader>
          <CardContent className="space-y-6">
            {phase === 'training' && (
              <div className="text-center space-y-4">
                <h4 className="text-lg font-bold text-kid-blue">🎓 Phase d'entraînement</h4>
                <Progress value={(trainingProgress / 15) * 100} className="h-3" />
                <p>{trainingProgress}/15 exemples</p>
                <Button onClick={handleTrainingExample} className="bg-kid-green">
                  Montrer un exemple
                </Button>
              </div>
            )}

            {phase === 'testing' && (
              <div className="text-center space-y-4">
                <h4 className="text-lg font-bold text-kid-blue">🧪 Phase de test</h4>
                <p>Test {testResults.total + 1}/5</p>
                <div className="grid grid-cols-2 gap-4">
                  <Button onClick={() => handleTestExample(true)} className="bg-kid-green">
                    ✅ Correct
                  </Button>
                  <Button onClick={() => handleTestExample(false)} className="bg-kid-red">
                    ❌ Incorrect
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RobotTraining;
