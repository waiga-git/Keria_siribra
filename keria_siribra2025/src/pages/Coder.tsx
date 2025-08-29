import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Bot, Brain, Code, Lightbulb, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Coder = () => {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState('scratch');
  const [selectedLesson, setSelectedLesson] = useState<number>(1);
  const [pythonCode, setPythonCode] = useState('# Exemple de code Python\nprint("Bonjour le monde !")\nprint("Comment allez-vous ?")\nprint("Python est amusant !")\nprint("5 + 3 = 8")\nprint("10 * 2 = 20")');
  const [output, setOutput] = useState<string[]>([]);
  
  // Set the initial tab based on URL params
  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab) {
      setActiveTab(tab);
    }
    
    const lessonId = searchParams.get('lessonId');
    if (lessonId && !isNaN(Number(lessonId))) {
      setSelectedLesson(Number(lessonId));
    }
  }, [searchParams]);
  
  const lessons = [
    { id: 1, name: "Bases de l'IA", difficulty: "Débutant" },
    { id: 3, name: "Réseaux de neurones", difficulty: "Intermédiaire" },
    { id: 6, name: "Intelligence artificielle", difficulty: "Intermédiaire" },
    { id: 9, name: "Éthique et IA responsable", difficulty: "Avancé" }
  ];

  const openScratchEditor = () => {
    window.open('https://scratch.mit.edu/projects/editor/?tutorial=getStarted', '_blank');
  };

  const executePythonCode = () => {
    // Simulation simple d'exécution Python
    const lines = pythonCode.split('\n');
    const newOutput: string[] = [];
    
    lines.forEach(line => {
      if (line.trim() && !line.startsWith('#')) {
        if (line.includes('print(')) {
          // Extraire le texte entre guillemets
          const match = line.match(/print\("([^"]+)"\)/);
          if (match) {
            newOutput.push(`print("${match[1]}")`);
            newOutput.push(match[1]);
          }
        } else if (line.includes('=')) {
          // Variables
          newOutput.push(line);
        }
      }
    });
    
    setOutput(newOutput);
  };

  const saveCode = () => {
    // Sauvegarder dans le localStorage
    localStorage.setItem('savedPythonCode', pythonCode);
    alert('Code sauvegardé !');
  };

  const newFile = () => {
    setPythonCode('# Nouveau fichier Python\nprint("Hello World!")');
    setOutput([]);
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-8">
          <h1 className="text-3xl font-bold text-kid-blue mb-2 flex items-center">
            <Code className="mr-2" /> Espace de Codage
          </h1>
          <p className="text-gray-600 mb-6">
            Apprends à coder avec Scratch et explore les concepts de l'intelligence artificielle de façon interactive.
          </p>
          
          <div className="mb-6">
            <Button 
              onClick={openScratchEditor}
              className="bg-orange-500 hover:bg-orange-600 text-white flex items-center"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Ouvrir l'Éditeur Scratch Officiel
            </Button>
          </div>
          
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="scratch" variant="code" className="flex items-center justify-center">
                <Bot className="w-4 h-4 mr-2" />
                Scratch
              </TabsTrigger>
              <TabsTrigger value="projects" variant="code" className="flex items-center justify-center">
                <Brain className="w-4 h-4 mr-2" />
                Projets
              </TabsTrigger>
              <TabsTrigger value="help" variant="code" className="flex items-center justify-center">
                <Lightbulb className="w-4 h-4 mr-2" />
                Aide
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="scratch" className="space-y-6">
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-kid-blue mb-4">Scratch</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Éditeur Officiel</h3>
                    <p className="text-gray-600 mb-4">Utilise l'éditeur Scratch officiel pour créer tes projets</p>
                    <Button 
                      onClick={openScratchEditor}
                      className="bg-orange-500 hover:bg-orange-600 text-white w-full"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Ouvrir Scratch
                    </Button>
                  </div>
                  
                  <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Ressources</h3>
                    <p className="text-gray-600 mb-4">Liens utiles pour apprendre Scratch</p>
                    <div className="space-y-2">
                      <Button variant="outline" className="w-full justify-start" asChild>
                        <a href="https://scratch.mit.edu/ideas" target="_blank" rel="noopener noreferrer">
                          Idées de projets
                        </a>
                      </Button>
                      <Button variant="outline" className="w-full justify-start" asChild>
                        <a href="https://scratch.mit.edu/help" target="_blank" rel="noopener noreferrer">
                          Aide et tutoriels
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="projects" className="space-y-6">
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-kid-blue mb-4">Mes Projets</h2>
                
                {/* Éditeur Python Interactif */}
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <Code className="w-5 h-5 mr-2 text-green-600" />
                    Éditeur Python Interactif
                  </h3>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Zone de code */}
                    <div>
                      <h4 className="font-medium text-gray-700 mb-2">Écris ton code Python ici :</h4>
                      <textarea 
                        value={pythonCode}
                        onChange={(e) => setPythonCode(e.target.value)}
                        className="w-full h-64 p-4 bg-gray-900 text-green-400 font-mono text-sm rounded-lg border resize-none"
                        placeholder="# Exemple de code Python&#10;print(&quot;Bonjour le monde !&quot;)&#10;print(&quot;Comment allez-vous ?&quot;)&#10;print(&quot;Python est amusant !&quot;)"
                      />
                      <div className="mt-3 flex gap-2">
                        <Button onClick={executePythonCode} className="bg-green-600 hover:bg-green-700 text-white">
                          ▶️ Exécuter
                        </Button>
                        <Button onClick={saveCode} variant="outline">💾 Sauvegarder</Button>
                        <Button onClick={newFile} variant="outline">🆕 Nouveau</Button>
                      </div>
                    </div>
                    
                    {/* Zone de sortie */}
                    <div>
                      <h4 className="font-medium text-gray-700 mb-2">Résultat :</h4>
                      <div className="w-full h-64 p-4 bg-gray-100 text-gray-800 font-mono text-sm rounded-lg border overflow-y-auto">
                        {output.length > 0 ? (
                          output.map((line, index) => (
                            <div key={index} className={line.startsWith('print(') ? 'text-green-600' : 'text-blue-600'}>
                              {line}
                            </div>
                          ))
                        ) : (
                          <div className="text-gray-500 italic">
                            Clique sur "Exécuter" pour voir le résultat de ton code !
                          </div>
                        )}
                      </div>
                      <div className="mt-3 text-sm text-gray-500">
                        💡 Astuce : Clique sur "Exécuter" pour voir ton code en action !
                      </div>
                    </div>
                  </div>
                </div>


              </div>
            </TabsContent>
            
            <TabsContent value="help" className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h2 className="text-xl font-bold text-kid-blue mb-4">Aide au codage Scratch</h2>
                
                <div className="space-y-6">
                  <div className="bg-white p-4 rounded shadow-sm">
                    <h3 className="font-bold text-gray-800 mb-2">Comment utiliser l'éditeur Scratch?</h3>
                    <p className="text-gray-700">
                      Glisse et dépose les blocs de code à partir du panneau de gauche vers l'espace de travail central.
                      Combine les blocs pour créer des séquences d'instructions.
                    </p>
                  </div>
                  
                  <div className="bg-white p-4 rounded shadow-sm">
                    <h3 className="font-bold text-gray-800 mb-2">Blocs d'IA disponibles</h3>
                    <p className="text-gray-700">
                      Selon le kit sélectionné, tu auras accès à différents blocs spécifiques à l'intelligence artificielle.
                      Par exemple, des blocs pour créer une reconnaissance simple ou simuler un réseau de neurones.
                    </p>
                  </div>
                  
                  <div className="bg-white p-4 rounded shadow-sm">
                    <h3 className="font-bold text-gray-800 mb-2">Astuces</h3>
                    <ul className="list-disc pl-5 text-gray-700">
                      <li>Commence par un bloc "Quand drapeau vert cliqué" pour démarrer ton programme</li>
                      <li>Utilise des blocs de répétition pour automatiser les tâches</li>
                      <li>N'hésite pas à expérimenter - c'est comme ça qu'on apprend!</li>
                    </ul>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Coder;
