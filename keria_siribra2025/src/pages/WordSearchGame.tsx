import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Play, Trophy, Star, Heart, Timer, Search, Brain } from "lucide-react";

const WordSearchGame = () => {
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [selectedWord, setSelectedWord] = useState("");
  const [foundWords, setFoundWords] = useState<string[]>([]);

  // Grille simple et fixe pour le niveau 1
  const grid = [
    "CHATXXXXXXX",
    "XHXXXXXXX",
    "XXIXXXXXX",
    "XXXEXXXXX",
    "XXXXNXXXX",
    "XXXXXGXXX",
    "XXXXXXIXX",
    "XXXXXXXEX",
    "XXXXXXXXN"
  ];

  const wordsToFind = ["CHAT", "CHIEN", "LION", "POISSON"];

  const startGame = () => {
    setIsPlaying(true);
    setScore(0);
    setFoundWords([]);
    setSelectedWord("");
  };

  const handleCellClick = (row: number, col: number) => {
    if (!isPlaying) return;

    const letter = grid[row][col];
    console.log(`Clic sur: ${letter} à la position (${row}, ${col})`);

    // Ajouter la lettre au mot sélectionné
    setSelectedWord(prev => prev + letter);
    console.log(`Mot en cours: ${selectedWord + letter}`);
  };

  const checkWord = () => {
    if (selectedWord.length < 3) {
      alert("Sélectionnez au moins 3 lettres !");
      return;
    }

    if (wordsToFind.includes(selectedWord)) {
      if (!foundWords.includes(selectedWord)) {
        setFoundWords(prev => [...prev, selectedWord]);
        setScore(prev => prev + 25);
        alert(`🎉 Mot trouvé : ${selectedWord} !`);
        
        if (foundWords.length + 1 >= wordsToFind.length) {
          alert("🎊 Tous les mots sont trouvés !");
          setIsPlaying(false);
        }
      } else {
        alert(`Le mot ${selectedWord} a déjà été trouvé !`);
      }
    } else {
      alert(`"${selectedWord}" n'est pas un mot à trouver !`);
    }
    
    setSelectedWord("");
  };

  const clearSelection = () => {
    setSelectedWord("");
  };

  if (!isPlaying) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-kid-blue/10 to-kid-purple/10">
        <Header />
        
        <main className="flex-grow">
          <div className="container mx-auto px-4 py-8">
            {/* Navigation */}
            <div className="mb-6">
              <Button 
                variant="ghost" 
                onClick={() => navigate('/games')}
                className="inline-flex items-center text-kid-blue hover:text-blue-600"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour aux jeux
              </Button>
            </div>

            {/* En-tête du jeu */}
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-kid-blue mb-4">
                🔍 Trouve le Mot Caché - VERSION SIMPLE
              </h1>
              <p className="text-xl text-gray-700">
                Version ultra-simple pour tester !
              </p>
            </div>

            {/* Écran de démarrage */}
            <div className="max-w-2xl mx-auto text-center">
              <Card className="p-8">
                <CardHeader>
                  <CardTitle className="text-3xl text-kid-blue mb-4">
                    🎮 Niveau {level}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-left space-y-3">
                    <div className="flex items-center gap-3">
                      <Search className="h-5 w-5 text-kid-blue" />
                      <span>Trouve {wordsToFind.length} mots cachés</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Heart className="h-5 w-5 text-kid-pink" />
                      <span>3 vies</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Timer className="h-5 w-5 text-kid-green" />
                      <span>2 minutes</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Brain className="h-5 w-5 text-kid-blue" />
                      <span>Entraîne ta concentration</span>
                    </div>
                  </div>
                  
                  <Button 
                    onClick={startGame}
                    className="bg-kid-blue hover:bg-blue-500 text-lg px-8 py-4 h-auto"
                    size="lg"
                  >
                    <Play className="h-6 w-6 mr-2" />
                    Commencer le jeu !
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-kid-blue/10 to-kid-purple/10">
      <Header />
      
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-8">
          {/* Navigation */}
          <div className="mb-6">
            <Button 
              variant="ghost" 
              onClick={() => navigate('/games')}
              className="inline-flex items-center text-kid-blue hover:text-blue-600"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour aux jeux
            </Button>
          </div>

          {/* En-tête du jeu */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-kid-blue mb-4">
              🔍 Trouve le Mot Caché - EN JEU
            </h1>
            <p className="text-xl text-gray-700">
              Niveau {level} - Score: {score}
            </p>
          </div>

          {/* Stats du jeu */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-white p-4 rounded-xl text-center shadow-sm">
              <div className="flex items-center justify-center gap-2 text-kid-blue">
                <Star className="h-5 w-5" />
                <span className="font-bold text-xl">{score}</span>
              </div>
              <p className="text-sm text-gray-600">Points</p>
            </div>
            
            <div className="bg-white p-4 rounded-xl text-center shadow-sm">
              <div className="flex items-center justify-center gap-2 text-kid-purple">
                <Search className="h-5 w-5" />
                <span className="font-bold text-xl">{foundWords.length}/{wordsToFind.length}</span>
              </div>
              <p className="text-sm text-gray-600">Mots trouvés</p>
            </div>

            <div className="bg-white p-4 rounded-xl text-center shadow-sm">
              <div className="flex items-center justify-center gap-2 text-kid-green">
                <Brain className="h-5 w-5" />
                <span className="font-bold text-xl">{level}</span>
              </div>
              <p className="text-sm text-gray-600">Niveau</p>
            </div>
          </div>

          {/* Grille de jeu */}
          <div className="max-w-2xl mx-auto mb-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-center text-xl text-kid-blue">
                  Cliquez sur les lettres pour former un mot !
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-1 p-4 bg-gray-50 rounded-lg border-2 border-gray-200" style={{
                  gridTemplateColumns: `repeat(${grid[0].length}, 1fr)`
                }}>
                  {grid.map((row, rowIndex) =>
                    row.split('').map((cell, colIndex) => (
                      <div
                        key={`${rowIndex}-${colIndex}`}
                        onClick={() => handleCellClick(rowIndex, colIndex)}
                        className="w-10 h-10 flex items-center justify-center text-lg font-bold cursor-pointer rounded-md transition-all border-2 bg-white hover:bg-gray-100 text-gray-800 border-gray-300 hover:border-kid-blue"
                        title={`Lettre: ${cell} (${rowIndex}, ${colIndex})`}
                      >
                        {cell === 'X' ? '' : cell}
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Mot sélectionné */}
          <div className="max-w-2xl mx-auto mb-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-center text-lg text-kid-blue">
                  Mot sélectionné
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-2xl font-bold text-kid-purple mb-4">
                  {selectedWord || "Aucun mot sélectionné"}
                </div>
                <div className="flex gap-2 justify-center">
                  <Button 
                    onClick={checkWord}
                    disabled={selectedWord.length < 3}
                    className="bg-kid-green hover:bg-green-600"
                  >
                    Vérifier le mot
                  </Button>
                  <Button 
                    onClick={clearSelection}
                    variant="outline"
                  >
                    Effacer
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Mots à trouver */}
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-center text-lg text-kid-blue">
                  Mots à trouver
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3 justify-center">
                  {wordsToFind.map((word, index) => (
                    <div
                      key={index}
                      className={`px-3 py-2 rounded-lg font-mono text-sm ${
                        foundWords.includes(word)
                          ? 'bg-green-100 text-green-800 line-through'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {word}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default WordSearchGame;
