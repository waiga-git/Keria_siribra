import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Camera, CheckCircle, Trophy, Star } from 'lucide-react';

interface InteractiveHuntProps {
  gameData: any;
  onComplete: (score: number, badges: string[]) => void;
  onClose: () => void;
}

const InteractiveHunt: React.FC<InteractiveHuntProps> = ({ gameData, onComplete, onClose }) => {
  const [foundObjects, setFoundObjects] = useState<string[]>([]);
  const [currentObject, setCurrentObject] = useState<string | null>(null);
  const [explanations, setExplanations] = useState<{ [key: string]: string }>({});
  const [score, setScore] = useState(0);

  const objects = gameData.objects || [];
  const bonusObject = gameData.bonus_object;

  const handleObjectFound = (objectName: string) => {
    if (!foundObjects.includes(objectName)) {
      setFoundObjects([...foundObjects, objectName]);
      setCurrentObject(objectName);
      setScore(score + 10);
    }
  };

  const handleExplanationSubmit = (objectName: string, explanation: string) => {
    setExplanations({ ...explanations, [objectName]: explanation });
    setScore(score + 5);
    setCurrentObject(null);
  };

  const handleBonusObjectFound = () => {
    if (!foundObjects.includes(bonusObject.name)) {
      setFoundObjects([...foundObjects, bonusObject.name]);
      setScore(score + 20);
    }
  };

  const isGameComplete = foundObjects.length >= objects.length;

  const getBadges = () => {
    const badges = [];
    if (foundObjects.length >= 3) badges.push('🔍 Détective IA');
    if (foundObjects.length >= 5) badges.push('🏆 Chasseur de trésors');
    if (foundObjects.includes(bonusObject.name)) badges.push('🎁 Explorateur surprise');
    if (score >= 100) badges.push('⭐ Expert IA');
    return badges;
  };

  const handleComplete = () => {
    const finalBadges = getBadges();
    onComplete(score, finalBadges);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="bg-gradient-to-r from-kid-blue to-kid-purple text-white">
          <CardTitle className="flex items-center gap-2">
            🔍 {gameData.title}
          </CardTitle>
          <div className="flex items-center gap-4 text-sm">
            <span>Score: {score}</span>
            <span>Objets trouvés: {foundObjects.length}/{objects.length}</span>
            <Progress value={(foundObjects.length / objects.length) * 100} className="w-32" />
          </div>
        </CardHeader>
        
        <CardContent className="p-6">
          {/* Instructions */}
          <div className="mb-6 p-4 bg-kid-yellow/10 rounded-lg border border-kid-yellow">
            <h3 className="font-semibold text-kid-blue mb-2">📋 Instructions</h3>
            <ul className="space-y-1 text-sm">
              {gameData.instructions.map((instruction: string, index: number) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-kid-blue font-bold">{index + 1}.</span>
                  <span>{instruction}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Objets à trouver */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {objects.map((obj: any) => (
              <div 
                key={obj.name}
                className={`p-4 rounded-lg border-2 transition-all ${
                  foundObjects.includes(obj.name) 
                    ? 'border-green-500 bg-green-50' 
                    : 'border-gray-200 bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{obj.icon}</div>
                  <div className="flex-1">
                    <h4 className="font-semibold">{obj.name}</h4>
                    <p className="text-sm text-gray-600">{obj.hint}</p>
                  </div>
                  {foundObjects.includes(obj.name) ? (
                    <CheckCircle className="h-6 w-6 text-green-500" />
                  ) : (
                    <Button 
                      size="sm" 
                      onClick={() => handleObjectFound(obj.name)}
                      className="bg-kid-blue hover:bg-blue-600"
                    >
                      <Camera className="h-4 w-4 mr-1" />
                      Trouvé
                    </Button>
                  )}
                </div>
                
                {/* Zone d'explication */}
                {foundObjects.includes(obj.name) && !explanations[obj.name] && (
                  <div className="mt-3 p-3 bg-blue-50 rounded border border-blue-200">
                    <textarea
                      placeholder="Explique pourquoi tu penses qu'il y a de l'IA dedans..."
                      className="w-full p-2 border rounded text-sm"
                      rows={2}
                      onChange={(e) => setExplanations({ ...explanations, [obj.name]: e.target.value })}
                    />
                    <Button 
                      size="sm" 
                      className="mt-2 bg-kid-green hover:bg-green-600"
                      onClick={() => handleExplanationSubmit(obj.name, explanations[obj.name] || '')}
                    >
                      Valider l'explication
                    </Button>
                  </div>
                )}
                
                {explanations[obj.name] && (
                  <div className="mt-3 p-3 bg-green-50 rounded border border-green-200">
                    <p className="text-sm text-green-700">
                      <strong>Ton explication :</strong> {explanations[obj.name]}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Objet bonus */}
          <div className="mb-6 p-4 bg-gradient-to-r from-kid-pink/10 to-kid-purple/10 rounded-lg border-2 border-dashed border-kid-pink">
            <h3 className="font-semibold text-kid-purple mb-2">🎁 Objet bonus surprise</h3>
            <div className="flex items-center gap-3">
              <div className="text-2xl">{bonusObject.icon}</div>
              <div className="flex-1">
                <h4 className="font-semibold">{bonusObject.name}</h4>
                <p className="text-sm text-gray-600">{bonusObject.hint}</p>
              </div>
              {foundObjects.includes(bonusObject.name) ? (
                <CheckCircle className="h-6 w-6 text-green-500" />
              ) : (
                <Button 
                  onClick={handleBonusObjectFound}
                  className="bg-kid-pink hover:bg-pink-600"
                >
                  <Star className="h-4 w-4 mr-1" />
                  Trouvé !
                </Button>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={onClose}>
              Fermer
            </Button>
            {isGameComplete && (
              <Button 
                onClick={handleComplete}
                className="bg-gradient-to-r from-kid-green to-kid-blue hover:from-green-600 hover:to-blue-600"
              >
                <Trophy className="h-4 w-4 mr-2" />
                Terminer la chasse !
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default InteractiveHunt;
