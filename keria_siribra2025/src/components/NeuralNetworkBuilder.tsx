import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface NeuralNetworkBuilderProps {
  onComplete: (score: number, connections: number) => void;
  onClose: () => void;
}

const NeuralNetworkBuilder: React.FC<NeuralNetworkBuilderProps> = ({ onComplete, onClose }) => {
  const [connections, setConnections] = useState(0);
  const [score, setScore] = useState(0);
  const [phase, setPhase] = useState<'build' | 'test' | 'completed'>('build');

  const handleConnection = () => {
    setConnections(prev => prev + 1);
    setScore(prev => prev + 5);
    
    if (connections + 1 >= 10) {
      setPhase('test');
    }
  };

  const handleTest = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore(prev => prev + 20);
    }
    setPhase('completed');
    onComplete(score, connections);
  };

  if (phase === 'completed') {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <Card className="max-w-md w-full mx-4">
          <CardHeader className="text-center">
            <div className="text-6xl mb-4">🏆</div>
            <CardTitle className="text-2xl text-kid-green">Réseau terminé !</CardTitle>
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
            <CardTitle className="text-2xl text-kid-blue">🧠 Construis ton Cerveau d'IA</CardTitle>
            <p className="text-gray-600">Crée un réseau de neurones visuel !</p>
          </CardHeader>
          <CardContent className="space-y-6">
            {phase === 'build' && (
              <div className="text-center space-y-4">
                <h4 className="text-lg font-bold text-kid-blue">🔧 Phase de construction</h4>
                <p>Connexions créées : {connections}/10</p>
                <Button onClick={handleConnection} className="bg-kid-green">
                  Créer une connexion
                </Button>
              </div>
            )}

            {phase === 'test' && (
              <div className="text-center space-y-4">
                <h4 className="text-lg font-bold text-kid-blue">🧪 Phase de test</h4>
                <p>4 pattes + Miaule = ?</p>
                <div className="grid grid-cols-3 gap-4">
                  <Button onClick={() => handleTest(false)} className="bg-kid-red">
                    Chien
                  </Button>
                  <Button onClick={() => handleTest(true)} className="bg-kid-green">
                    Chat
                  </Button>
                  <Button onClick={() => handleTest(false)} className="bg-kid-red">
                    Oiseau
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

export default NeuralNetworkBuilder;
