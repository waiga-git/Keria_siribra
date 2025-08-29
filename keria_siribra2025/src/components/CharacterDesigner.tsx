import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { User, Brain, Gamepad2, Trophy } from 'lucide-react';

interface CharacterDesignerProps {
  onComplete: (score: number, characterComplexity: number) => void;
  onClose: () => void;
}

interface Character {
  name: string;
  appearance: string;
  personality: string;
  abilities: string[];
  aiLevel: number;
}

const CharacterDesigner: React.FC<CharacterDesignerProps> = ({ onComplete, onClose }) => {
  const [phase, setPhase] = useState<'design' | 'program' | 'test' | 'completed'>('design');
  const [character, setCharacter] = useState<Character>({
    name: '',
    appearance: '',
    personality: '',
    abilities: [],
    aiLevel: 1
  });
  const [score, setScore] = useState(0);
  const [selectedAbilities, setSelectedAbilities] = useState<string[]>([]);
  const [aiBehaviors, setAiBehaviors] = useState<string[]>([]);
  const [testResults, setTestResults] = useState({ correct: 0, total: 0 });

  const availableAbilities = [
    'Combat', 'Magie', 'Exploration', 'Social', 'Survie', 'Technologie'
  ];

  const aiBehaviorsList = [
    'Adaptation au niveau du joueur',
    'Réaction aux événements',
    'Coopération avec d\'autres PNJ',
    'Apprentissage des préférences',
    'Création de dialogues dynamiques',
    'Gestion des quêtes'
  ];

  const testScenarios = [
    { scenario: 'Le joueur est en difficulté', expected: 'Aide le joueur' },
    { scenario: 'Le joueur est trop fort', expected: 'Augmente la difficulté' },
    { scenario: 'Le joueur explore', expected: 'Crée des mystères' }
  ];

  useEffect(() => {
    if (phase === 'design' && character.name && character.appearance && character.personality && selectedAbilities.length >= 3) {
      setPhase('program');
    }
  }, [character, selectedAbilities, phase]);

  const handleCharacterUpdate = (field: keyof Character, value: any) => {
    setCharacter(prev => ({ ...prev, [field]: value }));
    setScore(prev => prev + 5);
  };

  const handleAbilityToggle = (ability: string) => {
    if (selectedAbilities.includes(ability)) {
      setSelectedAbilities(prev => prev.filter(a => a !== ability));
    } else {
      setSelectedAbilities(prev => [...prev, ability]);
    }
    setScore(prev => prev + 2);
  };

  const handleAiBehaviorToggle = (behavior: string) => {
    if (aiBehaviors.includes(behavior)) {
      setAiBehaviors(prev => prev.filter(b => b !== behavior));
    } else {
      setAiBehaviors(prev => [...prev, behavior]);
    }
    setScore(prev => prev + 5);
  };

  const startProgramming = () => {
    setCharacter(prev => ({ ...prev, abilities: selectedAbilities }));
    setPhase('program');
  };

  const startTesting = () => {
    if (aiBehaviors.length >= 3) {
      setPhase('test');
    }
  };

  const handleTestScenario = (response: string, expected: string) => {
    const isCorrect = response === expected;
    if (isCorrect) {
      setTestResults(prev => ({ ...prev, correct: prev.correct + 1 }));
      setScore(prev => prev + 20);
    }
    setTestResults(prev => ({ ...prev, total: prev.total + 1 }));

    if (testResults.total + 1 >= testScenarios.length) {
      const complexity = Math.round((aiBehaviors.length / 6) * 100);
      setPhase('completed');
      onComplete(score, complexity);
    }
  };

  if (phase === 'completed') {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <Card className="max-w-md w-full mx-4">
          <CardHeader className="text-center">
            <div className="text-6xl mb-4">🏆</div>
            <CardTitle className="text-2xl text-kid-green">Personnage terminé !</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-kid-blue mb-2">{score}</div>
              <div className="text-sm text-gray-600">Points totaux</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-kid-green mb-2">{character.name}</div>
              <div className="text-sm text-gray-600">Personnage créé</div>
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
              <CardTitle className="text-2xl text-kid-blue">👤 Concepteur de Personnages</CardTitle>
              <Button variant="outline" onClick={onClose}>
                ✕
              </Button>
            </div>
            <p className="text-gray-600">Conçois un personnage de jeu intelligent avec de l'IA !</p>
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
                <div className="text-xl font-bold text-kid-yellow">{aiBehaviors.length}</div>
                <div className="text-sm text-gray-600">IA activée</div>
              </div>
            </div>

            {/* Phase de conception */}
            {phase === 'design' && (
              <div className="space-y-4">
                <div className="text-center">
                  <h4 className="text-lg font-bold text-kid-blue mb-2">🎨 Phase 1 : Conception du personnage</h4>
                  <p className="text-gray-600">Crée l'apparence et la personnalité de ton personnage</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-kid-blue">Nom du personnage</label>
                    <input
                      type="text"
                      value={character.name}
                      onChange={(e) => handleCharacterUpdate('name', e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg"
                      placeholder="Ex: Zara l'Exploratrice"
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-kid-blue">Apparence</label>
                    <input
                      type="text"
                      value={character.appearance}
                      onChange={(e) => handleCharacterUpdate('appearance', e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg"
                      placeholder="Ex: Elfe avec cape bleue"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="block text-sm font-medium text-kid-blue">Personnalité</label>
                  <textarea
                    value={character.personality}
                    onChange={(e) => handleCharacterUpdate('personality', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg h-20"
                    placeholder="Ex: Courageuse, curieuse, aime aider les autres..."
                  />
                </div>

                <div className="space-y-3">
                  <label className="block text-sm font-medium text-kid-blue">Capacités spéciales</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {availableAbilities.map((ability) => (
                      <Button
                        key={ability}
                        variant={selectedAbilities.includes(ability) ? "default" : "outline"}
                        className={selectedAbilities.includes(ability) ? "bg-kid-green" : ""}
                        onClick={() => handleAbilityToggle(ability)}
                      >
                        {ability}
                      </Button>
                    ))}
                  </div>
                  <p className="text-sm text-gray-500">Sélectionne au moins 3 capacités</p>
                </div>

                {character.name && character.appearance && character.personality && selectedAbilities.length >= 3 && (
                  <div className="text-center">
                    <Button onClick={startProgramming} className="bg-kid-blue hover:bg-blue-600">
                      🧠 Passer à la programmation IA
                    </Button>
                  </div>
                )}
              </div>
            )}

            {/* Phase de programmation IA */}
            {phase === 'program' && (
              <div className="space-y-4">
                <div className="text-center">
                  <h4 className="text-lg font-bold text-kid-blue mb-2">🤖 Phase 2 : Programmation IA</h4>
                  <p className="text-gray-600">Configure l'intelligence artificielle de ton personnage</p>
                </div>

                <div className="bg-kid-blue/10 p-4 rounded-lg">
                  <h5 className="font-semibold text-kid-blue mb-3">Personnage créé :</h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p><strong>Nom :</strong> {character.name}</p>
                      <p><strong>Apparence :</strong> {character.appearance}</p>
                      <p><strong>Personnalité :</strong> {character.personality}</p>
                    </div>
                    <div>
                      <p><strong>Capacités :</strong></p>
                      <div className="flex flex-wrap gap-1">
                        {selectedAbilities.map((ability) => (
                          <Badge key={ability} variant="secondary" className="bg-kid-green text-white">
                            {ability}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="block text-sm font-medium text-kid-blue">Comportements IA à activer</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {aiBehaviorsList.map((behavior) => (
                      <Button
                        key={behavior}
                        variant={aiBehaviors.includes(behavior) ? "default" : "outline"}
                        className={aiBehaviors.includes(behavior) ? "bg-kid-purple" : ""}
                        onClick={() => handleAiBehaviorToggle(behavior)}
                      >
                        {behavior}
                      </Button>
                    ))}
                  </div>
                  <p className="text-sm text-gray-500">Sélectionne au moins 3 comportements</p>
                </div>

                {aiBehaviors.length >= 3 && (
                  <div className="text-center">
                    <Button onClick={startTesting} className="bg-kid-green hover:bg-green-600">
                      🧪 Tester le personnage
                    </Button>
                  </div>
                )}
              </div>
            )}

            {/* Phase de test */}
            {phase === 'test' && (
              <div className="space-y-4">
                <div className="text-center">
                  <h4 className="text-lg font-bold text-kid-blue mb-2">🧪 Phase 3 : Test du personnage</h4>
                  <p className="text-gray-600">Vérifie si ton personnage IA fonctionne bien !</p>
                </div>

                {testScenarios[testResults.total] && (
                  <div className="text-center space-y-4">
                    <div className="bg-kid-blue/10 p-4 rounded-lg">
                      <h5 className="font-semibold text-kid-blue mb-2">Test {testResults.total + 1}/3</h5>
                      <p className="text-gray-700">
                        <strong>Scénario :</strong> {testScenarios[testResults.total].scenario}
                      </p>
                    </div>
                    
                    <h6 className="font-medium text-kid-blue">Que devrait faire ton personnage ?</h6>
                    
                    <div className="grid grid-cols-1 gap-3">
                      {['Aide le joueur', 'Augmente la difficulté', 'Crée des mystères'].map((response) => (
                        <Button
                          key={response}
                          variant="outline"
                          className="h-12 justify-start"
                          onClick={() => handleTestScenario(response, testScenarios[testResults.total].expected)}
                        >
                          {response}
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
                <li>• <strong>Phase 1 :</strong> Conçois l'apparence et la personnalité de ton personnage</li>
                <li>• <strong>Phase 2 :</strong> Active des comportements IA pour le rendre intelligent</li>
                <li>• <strong>Phase 3 :</strong> Teste ses réactions dans différents scénarios</li>
                <li>• <strong>Objectif :</strong> Créer un personnage IA qui s'adapte au joueur !</li>
              </ul>
            </div>

            {/* Badges disponibles */}
            <div className="bg-kid-purple/10 p-4 rounded-lg">
              <h5 className="font-semibold text-kid-blue mb-2">🏆 Badges à gagner :</h5>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-kid-green text-white">
                  👤 Créateur de personnages
                </Badge>
                <Badge variant="secondary" className="bg-kid-blue text-white">
                  🤖 Maître de l'IA
                </Badge>
                <Badge variant="secondary" className="bg-kid-purple text-white">
                  🎮 Concepteur de jeux
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CharacterDesigner;
