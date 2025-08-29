import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Palette, Music, PenTool, Sparkles } from 'lucide-react';

interface AiArtCreatorProps {
  onComplete: (score: number, artworksCreated: number) => void;
  onClose: () => void;
}

interface Artwork {
  id: string;
  type: 'painting' | 'music' | 'story';
  prompt: string;
  result: string;
  style: string;
  points: number;
}

const AiArtCreator: React.FC<AiArtCreatorProps> = ({ onComplete, onClose }) => {
  const [phase, setPhase] = useState<'inspiration' | 'creation' | 'gallery' | 'completed'>('inspiration');
  const [selectedStyle, setSelectedStyle] = useState<string>('');
  const [customPrompt, setCustomPrompt] = useState('');
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [score, setScore] = useState(0);
  const [currentArtwork, setCurrentArtwork] = useState<Artwork | null>(null);
  const [creationProgress, setCreationProgress] = useState(0);

  const artStyles = [
    { name: 'Impressionniste', emoji: '🌅', description: 'Couleurs vives, coups de pinceau visibles' },
    { name: 'Pop Art', emoji: '🎨', description: 'Couleurs vives, formes géométriques' },
    { name: 'Fantastique', emoji: '🐉', description: 'Créatures magiques, mondes imaginaires' },
    { name: 'Minimaliste', emoji: '⚪', description: 'Formes simples, couleurs sobres' },
    { name: 'Cyberpunk', emoji: '🤖', description: 'Technologie futuriste, néons' },
    { name: 'Nature', emoji: '🌿', description: 'Paysages, animaux, éléments naturels' }
  ];

  const musicStyles = [
    { name: 'Classique', emoji: '🎻', description: 'Orchestre, instruments traditionnels' },
    { name: 'Jazz', emoji: '🎷', description: 'Improvisation, rythmes syncopés' },
    { name: 'Rock', emoji: '🎸', description: 'Guitares électriques, batterie' },
    { name: 'Électronique', emoji: '🎹', description: 'Synthétiseurs, beats numériques' },
    { name: 'Folk', emoji: '🪕', description: 'Instruments acoustiques, mélodies simples' },
    { name: 'Ambient', emoji: '🌊', description: 'Musique d\'ambiance, atmosphérique' }
  ];

  const storyThemes = [
    { name: 'Aventure', emoji: '🗺️', description: 'Quêtes, exploration, découvertes' },
    { name: 'Mystère', emoji: '🔍', description: 'Enquêtes, énigmes, suspense' },
    { name: 'Fantaisie', emoji: '🧙‍♀️', description: 'Magie, créatures, mondes imaginaires' },
    { name: 'Science-fiction', emoji: '🚀', description: 'Espace, technologie, futur' },
    { name: 'Historique', emoji: '⚔️', description: 'Époques passées, événements réels' },
    { name: 'Comédie', emoji: '😄', description: 'Humour, situations drôles' }
  ];

  const handleStyleSelection = (style: string) => {
    setSelectedStyle(style);
    setScore(prev => prev + 10);
  };

  const handlePromptInput = (prompt: string) => {
    setCustomPrompt(prompt);
    setScore(prev => prev + 5);
  };

  const createArtwork = (type: 'painting' | 'music' | 'story') => {
    const prompt = customPrompt || `Créer quelque chose de ${selectedStyle}`;
    
    const newArtwork: Artwork = {
      id: Date.now().toString(),
      type,
      prompt,
      result: generateArtworkResult(type, selectedStyle),
      style: selectedStyle,
      points: 25
    };

    setCurrentArtwork(newArtwork);
    setCreationProgress(0);
    
    // Simulation de la création
    const interval = setInterval(() => {
      setCreationProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setArtworks(prev => [...prev, newArtwork]);
          setScore(prev => prev + newArtwork.points);
          setPhase('gallery');
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const generateArtworkResult = (type: string, style: string): string => {
    const results = {
      painting: {
        'Impressionniste': '🎨 Une toile aux couleurs vibrantes avec des coups de pinceau visibles, représentant un paysage ensoleillé',
        'Pop Art': '🖼️ Une composition colorée avec des formes géométriques audacieuses et des motifs répétitifs',
        'Fantastique': '🐉 Une scène magique avec des créatures légendaires dans un monde enchanté',
        'Minimaliste': '⚪ Une œuvre épurée avec des formes simples et des couleurs sobres',
        'Cyberpunk': '🤖 Un paysage futuriste avec des néons brillants et des éléments technologiques',
        'Nature': '🌿 Un paysage naturel détaillé avec des animaux et des éléments de la nature'
      },
      music: {
        'Classique': '🎻 Une mélodie orchestrale élégante avec des instruments traditionnels',
        'Jazz': '🎷 Une improvisation jazz avec des rythmes syncopés et des harmonies riches',
        'Rock': '🎸 Une composition rock énergique avec des guitares électriques et une batterie puissante',
        'Électronique': '🎹 Une piste électronique avec des synthétiseurs et des beats numériques',
        'Folk': '🪕 Une mélodie folk acoustique avec des instruments traditionnels',
        'Ambient': '🌊 Une musique d\'ambiance atmosphérique et relaxante'
      },
      story: {
        'Aventure': '🗺️ Une histoire d\'exploration avec des quêtes passionnantes et des découvertes',
        'Mystère': '🔍 Un récit mystérieux avec des enquêtes et des énigmes à résoudre',
        'Fantaisie': '🧙‍♀️ Une histoire magique avec des créatures fantastiques et des mondes imaginaires',
        'Science-fiction': '🚀 Un récit futuriste avec de la technologie avancée et des voyages spatiaux',
        'Historique': '⚔️ Une histoire basée sur des événements historiques réels',
        'Comédie': '😄 Un récit humoristique avec des situations drôles et des personnages amusants'
      }
    };

    return results[type][style] || 'Une œuvre unique créée avec l\'IA !';
  };

  const finishGallery = () => {
    setPhase('completed');
    onComplete(score, artworks.length);
  };

  if (phase === 'completed') {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <Card className="max-w-md w-full mx-4">
          <CardHeader className="text-center">
            <div className="text-6xl mb-4">🏆</div>
            <CardTitle className="text-2xl text-kid-green">Création terminée !</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-kid-blue mb-2">{score}</div>
              <div className="text-sm text-gray-600">Points totaux</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-kid-green mb-2">{artworks.length}</div>
              <div className="text-sm text-gray-600">Œuvres créées</div>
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
              <CardTitle className="text-2xl text-kid-blue">🎨 Créateur d'Art IA</CardTitle>
              <Button variant="outline" onClick={onClose}>
                ✕
              </Button>
            </div>
            <p className="text-gray-600">Crée de l'art unique avec l'intelligence artificielle !</p>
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
                <div className="text-xl font-bold text-kid-yellow">{artworks.length}</div>
                <div className="text-sm text-gray-600">Œuvres</div>
              </div>
            </div>

            {/* Phase d'inspiration */}
            {phase === 'inspiration' && (
              <div className="space-y-4">
                <div className="text-center">
                  <h4 className="text-lg font-bold text-kid-blue mb-2">💡 Phase 1 : Trouver l'inspiration</h4>
                  <p className="text-gray-600">Choisis un style et décris ce que tu veux créer</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-kid-blue mb-2">Style artistique</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {artStyles.map((style) => (
                        <Card 
                          key={style.name}
                          className={`cursor-pointer transition-all duration-300 ${
                            selectedStyle === style.name 
                              ? 'border-kid-blue bg-blue-50' 
                              : 'border-gray-200 hover:border-kid-blue hover:shadow-lg'
                          }`}
                          onClick={() => handleStyleSelection(style.name)}
                        >
                          <CardContent className="p-3 text-center">
                            <div className="text-2xl mb-2">{style.emoji}</div>
                            <h5 className="font-medium text-kid-blue text-sm">{style.name}</h5>
                            <p className="text-xs text-gray-600">{style.description}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-kid-blue mb-2">Description personnalisée (optionnel)</label>
                    <textarea
                      value={customPrompt}
                      onChange={(e) => handlePromptInput(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg h-20"
                      placeholder="Décris ce que tu veux créer... (ex: un chat dans l'espace, une musique pour danser...)"
                    />
                  </div>

                  {selectedStyle && (
                    <div className="text-center">
                      <Button 
                        onClick={() => setPhase('creation')} 
                        className="bg-kid-green hover:bg-green-600"
                      >
                        🎨 Commencer la création
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Phase de création */}
            {phase === 'creation' && (
              <div className="space-y-4">
                <div className="text-center">
                  <h4 className="text-lg font-bold text-kid-blue mb-2">🎨 Phase 2 : Création artistique</h4>
                  <p className="text-gray-600">Choisis le type d'art que tu veux créer</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => createArtwork('painting')}>
                    <CardContent className="p-6 text-center">
                      <div className="text-4xl mb-4">🖼️</div>
                      <h5 className="font-semibold text-kid-blue mb-2">Peinture</h5>
                      <p className="text-sm text-gray-600">Crée une œuvre visuelle unique</p>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => createArtwork('music')}>
                    <CardContent className="p-6 text-center">
                      <div className="text-4xl mb-4">🎵</div>
                      <h5 className="font-semibold text-kid-blue mb-2">Musique</h5>
                      <p className="text-sm text-gray-600">Compose une mélodie originale</p>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => createArtwork('story')}>
                    <CardContent className="p-6 text-center">
                      <div className="text-4xl mb-4">📚</div>
                      <h5 className="font-semibold text-kid-blue mb-2">Histoire</h5>
                      <p className="text-sm text-gray-600">Écris un récit créatif</p>
                    </CardContent>
                  </Card>
                </div>

                {currentArtwork && (
                  <div className="bg-kid-green/10 p-4 rounded-lg text-center">
                    <h5 className="font-semibold text-kid-blue mb-2">Création en cours...</h5>
                    <Progress value={creationProgress} className="h-3 mb-2" />
                    <p className="text-sm text-gray-600">{creationProgress}% terminé</p>
                  </div>
                )}
              </div>
            )}

            {/* Phase galerie */}
            {phase === 'gallery' && (
              <div className="space-y-4">
                <div className="text-center">
                  <h4 className="text-lg font-bold text-kid-blue mb-2">🖼️ Phase 3 : Ta galerie d'art</h4>
                  <p className="text-gray-600">Admire tes créations et crée plus d'œuvres !</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {artworks.map((artwork) => (
                    <Card key={artwork.id} className="border-2 border-kid-yellow">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="text-2xl">
                            {artwork.type === 'painting' ? '🖼️' : artwork.type === 'music' ? '🎵' : '📚'}
                          </div>
                          <div>
                            <h5 className="font-semibold text-kid-blue">{artwork.style}</h5>
                            <p className="text-sm text-gray-600">{artwork.type}</p>
                          </div>
                        </div>
                        <div className="bg-gray-50 p-3 rounded text-sm">
                          <p><strong>Prompt :</strong> {artwork.prompt}</p>
                          <p><strong>Résultat :</strong> {artwork.result}</p>
                        </div>
                        <Badge variant="secondary" className="bg-kid-green text-white mt-2">
                          +{artwork.points} pts
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="flex gap-4 justify-center">
                  <Button onClick={() => setPhase('inspiration')} className="bg-kid-blue hover:bg-blue-600">
                    🎨 Créer une autre œuvre
                  </Button>
                  <Button onClick={finishGallery} className="bg-kid-green hover:bg-green-600">
                    🏆 Terminer
                  </Button>
                </div>
              </div>
            )}

            {/* Instructions */}
            <div className="bg-kid-blue/10 p-4 rounded-lg">
              <h5 className="font-semibold text-kid-blue mb-2">📋 Comment ça marche :</h5>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• <strong>Phase 1 :</strong> Choisis un style artistique et décris ton idée</li>
                <li>• <strong>Phase 2 :</strong> Sélectionne le type d'art (peinture, musique, histoire)</li>
                <li>• <strong>Phase 3 :</strong> Admire tes créations dans ta galerie personnelle</li>
                <li>• <strong>Objectif :</strong> Créer des œuvres uniques avec l'aide de l'IA !</li>
              </ul>
            </div>

            {/* Badges disponibles */}
            <div className="bg-kid-purple/10 p-4 rounded-lg">
              <h5 className="font-semibold text-kid-blue mb-2">🏆 Badges à gagner :</h5>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-kid-green text-white">
                  🎨 Artiste IA
                </Badge>
                <Badge variant="secondary" className="bg-kid-blue text-white">
                  🎵 Compositeur créatif
                </Badge>
                <Badge variant="secondary" className="bg-kid-purple text-white">
                  📚 Écrivain imaginatif
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AiArtCreator;
