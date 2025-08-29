import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// Import de tous les composants
import {
  InteractiveHunt,
  TimelineBuilder,
  RobotTraining,
  NeuralNetworkBuilder,
  ModelCreator,
  CharacterDesigner,
  ImageRecognition,
  AiArtCreator,
  ScenarioSimulator,
  ExercisePlayer,
  GameManager,
  QuizPlayer
} from '@/components';

const TestComponents: React.FC = () => {
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);
  const [testResults, setTestResults] = useState<{ [key: string]: any }>({});

  const handleComponentTest = (componentName: string) => {
    setSelectedComponent(componentName);
  };

  const handleComponentComplete = (componentName: string, score: number, additionalData: any) => {
    setTestResults(prev => ({
      ...prev,
      [componentName]: { score, additionalData, completed: true }
    }));
    setSelectedComponent(null);
  };

  const handleComponentClose = () => {
    setSelectedComponent(null);
  };

  const components = [
    {
      name: 'InteractiveHunt',
      title: '🔍 Chasse au trésor IA',
      description: 'Trouve des objets avec de l\'IA dans ta maison',
      component: InteractiveHunt,
      difficulty: 'Facile',
      duration: '5 min'
    },
    {
      name: 'TimelineBuilder',
      title: '⏰ Ma journée avec l\'IA',
      description: 'Crée ta timeline d\'une journée type',
      component: TimelineBuilder,
      difficulty: 'Facile',
      duration: '7 min'
    },
    {
      name: 'RobotTraining',
      title: '🤖 L\'École des Robots',
      description: 'Entraîne ton robot à reconnaître les formes',
      component: RobotTraining,
      difficulty: 'Moyen',
      duration: '10 min'
    },
    {
      name: 'NeuralNetworkBuilder',
      title: '🧠 Construis ton Cerveau d\'IA',
      description: 'Crée un réseau de neurones visuel',
      component: NeuralNetworkBuilder,
      difficulty: 'Moyen',
      duration: '12 min'
    },
    {
      name: 'ModelCreator',
      title: '🔬 Créer ton premier modèle',
      description: 'Crée un modèle d\'IA simple pour reconnaître les animaux',
      component: ModelCreator,
      difficulty: 'Moyen',
      duration: '15 min'
    },
    {
      name: 'CharacterDesigner',
      title: '👤 Concepteur de Personnages',
      description: 'Conçois un personnage de jeu intelligent avec de l\'IA',
      component: CharacterDesigner,
      difficulty: 'Moyen',
      duration: '18 min'
    },
    {
      name: 'ImageRecognition',
      title: '📸 Test de reconnaissance d\'images',
      description: 'Teste la reconnaissance d\'images avec l\'IA',
      component: ImageRecognition,
      difficulty: 'Moyen',
      duration: '8 min'
    },
    {
      name: 'AiArtCreator',
      title: '🎨 Créateur d\'Art IA',
      description: 'Crée de l\'art unique avec l\'intelligence artificielle',
      component: AiArtCreator,
      difficulty: 'Facile',
      duration: '20 min'
    },
    {
      name: 'ScenarioSimulator',
      title: '⚖️ Simulateur de Scénarios IA',
      description: 'Apprends à utiliser l\'IA de façon responsable',
      component: ScenarioSimulator,
      difficulty: 'Difficile',
      duration: '15 min'
    },
    {
      name: 'ExercisePlayer',
      title: '📚 Lecteur d\'Exercices',
      description: 'Gère les exercices pratiques des leçons',
      component: ExercisePlayer,
      difficulty: 'Variable',
      duration: 'Variable'
    }
  ];

  const renderComponent = () => {
    if (!selectedComponent) return null;

    const componentInfo = components.find(c => c.name === selectedComponent);
    if (!componentInfo) return null;

    const Component = componentInfo.component;
    
    return (
      <Component
        onComplete={(score, additionalData) => 
          handleComponentComplete(selectedComponent, score, additionalData)
        }
        onClose={handleComponentClose}
      />
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-kid-blue mb-4">
            🧪 Page de Test des Composants
          </h1>
          <p className="text-lg text-gray-600">
            Teste tous les composants d'activités ludiques et d'exercices
          </p>
        </div>

        <Tabs defaultValue="components" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="components">🎮 Composants</TabsTrigger>
            <TabsTrigger value="results">📊 Résultats</TabsTrigger>
          </TabsList>

          <TabsContent value="components" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {components.map((component) => {
                const isCompleted = testResults[component.name]?.completed;
                const score = testResults[component.name]?.score;
                
                return (
                  <Card 
                    key={component.name}
                    className={`transition-all duration-300 hover:shadow-lg ${
                      isCompleted ? 'border-kid-green bg-green-50' : 'border-gray-200'
                    }`}
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg text-kid-blue">
                          {component.title}
                        </CardTitle>
                        {isCompleted && (
                          <Badge variant="secondary" className="bg-kid-green text-white">
                            ✅ Testé
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">{component.description}</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between text-sm">
                        <Badge variant="outline" className="text-kid-purple">
                          {component.difficulty}
                        </Badge>
                        <Badge variant="outline" className="text-kid-yellow">
                          {component.duration}
                        </Badge>
                      </div>
                      
                      {isCompleted && score !== undefined && (
                        <div className="bg-kid-blue/10 p-3 rounded-lg text-center">
                          <div className="text-2xl font-bold text-kid-blue">{score}</div>
                          <div className="text-sm text-gray-600">Points gagnés</div>
                        </div>
                      )}
                      
                      <Button 
                        onClick={() => handleComponentTest(component.name)}
                        className="w-full"
                        variant={isCompleted ? "outline" : "default"}
                      >
                        {isCompleted ? 'Retester' : 'Tester le composant'}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="results" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-kid-blue">
                  📊 Résultats des Tests
                </CardTitle>
              </CardHeader>
              <CardContent>
                {Object.keys(testResults).length === 0 ? (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-4">🧪</div>
                    <p className="text-gray-600">Aucun composant testé pour le moment</p>
                    <p className="text-sm text-gray-500 mt-2">
                      Commence par tester quelques composants dans l'onglet "Composants"
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {Object.entries(testResults).map(([componentName, result]) => (
                      <div 
                        key={componentName}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                      >
                        <div>
                          <h4 className="font-semibold text-kid-blue">{componentName}</h4>
                          <p className="text-sm text-gray-600">
                            Score: {result.score} points
                          </p>
                        </div>
                        <Badge variant="secondary" className="bg-kid-green text-white">
                          ✅ Terminé
                        </Badge>
                      </div>
                    ))}
                    
                    <div className="mt-6 p-4 bg-kid-blue/10 rounded-lg">
                      <h4 className="font-semibold text-kid-blue mb-2">Statistiques</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">Composants testés:</span>
                          <span className="ml-2 font-semibold">{Object.keys(testResults).length}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Total des points:</span>
                          <span className="ml-2 font-semibold">
                            {Object.values(testResults).reduce((sum: number, result: any) => sum + result.score, 0)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Composant sélectionné en modal */}
        {renderComponent()}
      </div>
    </div>
  );
};

export default TestComponents;
