

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Loader2, Brain, Palette, Star, Heart, Timer, Search, Bot, Zap } from "lucide-react";

const Games = () => {



  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-kid-blue mb-4">Jeux Éducatifs</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Amuse-toi tout en développant tes compétences avec nos jeux interactifs et éducatifs !
              Chaque jeu t'aide à améliorer un aspect différent de ton cerveau.
            </p>
          </div>

          {/* Section des jeux amusants et éducatifs */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-black mb-8 text-center">
              🎮 Jeux Amusants et Éducatifs
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Quiz des Animaux */}
              <Card className="kid-card overflow-hidden hover:shadow-xl transition-shadow">
                <div className="bg-gradient-to-br from-kid-orange to-orange-500 h-40 flex items-center justify-center relative overflow-hidden">
                  <div className="text-white text-6xl">🦁</div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
                <CardHeader>
                  <CardTitle className="text-kid-blue flex justify-between items-center">
                    <span>Quiz des Animaux</span>
                    <span className="text-sm bg-kid-yellow px-3 py-1 rounded-full">
                      5-12 ans
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">Devine quel animal se cache derrière chaque photo ! Un quiz amusant avec des images et des faits intéressants sur les animaux.</p>
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold">
                      Difficulté: <span className="font-normal">Facile</span>
                    </span>
                    <span className="font-semibold">
                      Durée: <span className="font-normal">5-10 min</span>
                    </span>
                  </div>
                  <div className="mt-3">
                    <span className="font-semibold text-sm">Objectifs: </span>
                    <span className="text-sm text-gray-600">
                      Reconnaissance visuelle, Culture générale, Logique
                    </span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Link to="/games/animal-quiz" className="w-full">
                    <Button className="w-full bg-kid-orange hover:bg-orange-500 rounded-full">
                      Jouer maintenant
                    </Button>
                  </Link>
                </CardFooter>
              </Card>

              {/* Mémoire des Couleurs */}
              <Card className="kid-card overflow-hidden hover:shadow-xl transition-shadow">
                <div className="bg-gradient-to-br from-kid-purple to-purple-500 h-40 flex items-center justify-center relative overflow-hidden">
                  <div className="text-white text-6xl">🎨</div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
                <CardHeader>
                  <CardTitle className="text-kid-blue flex justify-between items-center">
                    <span>Mémoire des Couleurs</span>
                    <span className="text-sm bg-kid-yellow px-3 py-1 rounded-full">
                      4-10 ans
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">Retourne les cartes et trouve les paires de couleurs ! Un jeu de mémoire qui développe la concentration et la logique visuelle.</p>
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold">
                      Difficulté: <span className="font-normal">Facile</span>
                    </span>
                    <span className="font-semibold">
                      Durée: <span className="font-normal">3-8 min</span>
                    </span>
                  </div>
                  <div className="mt-3">
                    <span className="font-semibold text-sm">Objectifs: </span>
                    <span className="text-sm text-gray-600">
                      Mémoire visuelle, Concentration, Logique
                    </span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Link to="/games/color-memory" className="w-full">
                    <Button className="w-full bg-kid-purple hover:bg-purple-600 rounded-full">
                      Jouer maintenant
                    </Button>
                  </Link>
                </CardFooter>
              </Card>

              {/* Trouve le Mot Caché */}
              <Card className="kid-card overflow-hidden hover:shadow-xl transition-shadow">
                <div className="bg-gradient-to-br from-kid-blue to-blue-500 h-40 flex items-center justify-center relative overflow-hidden">
                  <div className="text-white text-6xl">🔍</div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
                <CardHeader>
                  <CardTitle className="text-kid-blue flex justify-between items-center">
                    <span>Trouve le Mot Caché</span>
                    <span className="text-sm bg-kid-yellow px-3 py-1 rounded-full">
                      6-12 ans
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">Clique sur les lettres pour former les mots cachés dans la grille ! Un jeu de concentration et de logique.</p>
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold">
                      Difficulté: <span className="font-normal">Facile</span>
                    </span>
                    <span className="font-semibold">
                      Durée: <span className="font-normal">5-15 min</span>
                    </span>
                  </div>
                  <div className="mt-3">
                    <span className="font-semibold text-sm">Objectifs: </span>
                    <span className="text-sm text-gray-600">
                      Concentration, Logique, Lecture
                    </span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Link to="/games/word-search" className="w-full">
                    <Button className="w-full bg-kid-blue hover:bg-blue-500 rounded-full">
                      Jouer maintenant
                    </Button>
                  </Link>
                </CardFooter>
              </Card>

              {/* Mémoire des Robots */}
              <Card className="kid-card overflow-hidden hover:shadow-xl transition-shadow">
                <div className="bg-gradient-to-br from-kid-green to-green-500 h-40 flex items-center justify-center relative overflow-hidden">
                  <div className="text-white text-6xl">🤖</div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
                <CardHeader>
                  <CardTitle className="text-kid-blue flex justify-between items-center">
                    <span>Mémoire des Robots</span>
                    <span className="text-sm bg-kid-yellow px-3 py-1 rounded-full">
                      5-12 ans
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">Mémorise la séquence de robots et trouve les paires ! Un jeu qui combine mémoire et logique.</p>
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold">
                      Difficulté: <span className="font-normal">Moyen</span>
                    </span>
                    <span className="font-semibold">
                      Durée: <span className="font-normal">5-12 min</span>
                    </span>
                  </div>
                  <div className="mt-3">
                    <span className="font-semibold text-sm">Objectifs: </span>
                    <span className="text-sm text-gray-600">
                      Mémoire, Concentration, Logique
                    </span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Link to="/games/robot-memory" className="w-full">
                    <Button className="w-full bg-kid-green hover:bg-green-500 rounded-full">
                      Jouer maintenant
                    </Button>
                  </Link>
                </CardFooter>
              </Card>

              {/* Jeu à venir */}
              <Card className="kid-card overflow-hidden opacity-60">
                <div className="bg-gradient-to-br from-kid-pink to-pink-500 h-40 flex items-center justify-center relative overflow-hidden">
                  <div className="text-white text-6xl">🚀</div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
                <CardHeader>
                  <CardTitle className="text-kid-blue flex justify-between items-center">
                    <span>Nouveau Jeu</span>
                    <span className="text-sm bg-kid-yellow px-3 py-1 rounded-full">
                      Bientôt
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">Un nouveau jeu passionnant arrive bientôt ! Reste connecté pour découvrir ce qui se prépare.</p>
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold">
                      Difficulté: <span className="font-normal">-</span>
                    </span>
                    <span className="font-semibold">
                      Durée: <span className="font-normal">-</span>
                    </span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-kid-pink hover:bg-pink-500 rounded-full" disabled>
                    Bientôt disponible
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
          
          <div className="mt-16 bg-kid-purple/20 p-8 rounded-3xl">
            <h2 className="text-2xl font-bold text-kid-blue mb-4 text-center">Pourquoi jouer à des jeux éducatifs ?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="text-xl font-bold text-kid-orange mb-2">Apprendre en s'amusant</h3>
                <p>Les jeux rendent l'apprentissage amusant et accessible, même pour les débutants !</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="text-xl font-bold text-kid-green mb-2">Développer des compétences</h3>
                <p>La logique, l'analyse, la créativité... Nos jeux t'aident à développer des compétences importantes pour l'avenir.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="text-xl font-bold text-kid-pink mb-2">Stimuler le cerveau</h3>
                <p>Entraîne ta mémoire, ta concentration et ta logique avec des défis adaptés à ton niveau !</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Games;
