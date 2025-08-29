
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Brain, Clock, Target, Loader2, AlertCircle, RefreshCw } from "lucide-react";
import { useApi } from "@/hooks/useApi";
import { lessonService, Lesson } from "@/services";

const Lessons = () => {
  // Données par défaut en cas d'échec de l'API
  const fallbackLessons: Lesson[] = [
    {
      id: 1,
      title: "Qu'est-ce que l'IA ?",
      description: "Découvre ce qu'est l'intelligence artificielle et comment elle fonctionne !",
      difficulty: "beginner",
      estimated_time: 15,
      image_url: undefined,
      category: "introduction",
      tags: "IA, débutant",
      is_active: true,
      chapters: [],
      exercises: [],
      games: []
    }
  ];

  const { data: apiLessons, loading, error, execute } = useApi<Lesson[]>(lessonService.getAllLessons);
  
  // Utilise les données de l'API si disponibles, sinon les données par défaut
  const lessons = apiLessons || fallbackLessons;
  const isUsingFallback = !apiLessons && !loading;

  // Appeler l'API au chargement de la page
  useEffect(() => {
    execute();
  }, [execute]);

  const getColorForCategory = (category: string) => {
    switch (category) {
      case 'introduction': return 'bg-kid-yellow';
      case 'machine-learning': return 'bg-kid-green';
      case 'neural-networks': return 'bg-kid-pink';
      case 'practical': return 'bg-kid-purple';
      default: return 'bg-kid-blue';
    }
  };

  const getIconForCategory = (category: string) => {
    switch (category) {
      case 'introduction': return <Brain className="h-8 w-8 text-white" />;
      case 'machine-learning': return <Brain className="h-8 w-8 text-white" />;
      case 'neural-networks': return <Brain className="h-8 w-8 text-white" />;
      case 'practical': return <Brain className="h-8 w-8 text-white" />;
      default: return <Brain className="h-8 w-8 text-white" />;
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'Débutant';
      case 'intermediate': return 'Intermédiaire';
      case 'advanced': return 'Avancé';
      default: return 'Tous niveaux';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-kid-green text-white';
      case 'intermediate': return 'bg-kid-yellow text-black';
      case 'advanced': return 'bg-kid-pink text-white';
      default: return 'bg-kid-blue text-white';
    }
  };

  // Gestion des erreurs avec affichage gracieux
  if (error && !isUsingFallback) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center max-w-md mx-auto p-8">
            <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Erreur de connexion à l'API
            </h2>
            <p className="text-gray-600 mb-6">
              Impossible de récupérer les leçons depuis l'API. 
              Nous affichons des leçons par défaut pour que vous puissiez continuer à apprendre !
            </p>
            <div className="space-y-3">
              <Button onClick={() => execute()} className="w-full bg-kid-blue hover:bg-blue-500">
                <RefreshCw className="h-4 w-4 mr-2" />
                Réessayer l'API
              </Button>
              <Button 
                variant="outline" 
                onClick={() => window.location.reload()} 
                className="w-full"
              >
                Continuer avec les leçons par défaut
            </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-12">
          {/* En-tête avec statut de l'API */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-kid-blue mb-4">Leçons sur l'IA</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-6">
              Explore notre collection de leçons amusantes et interactives pour tout apprendre sur l'intelligence artificielle !
            </p>
            
            {/* Indicateur de statut de l'API */}
            <div className="flex justify-center items-center gap-4 mb-6">
              {loading && (
                <div className="flex items-center gap-2 text-kid-blue">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Chargement depuis l'API...</span>
                </div>
              )}
              
              {isUsingFallback && (
                <div className="flex items-center gap-2 text-kid-yellow bg-yellow-100 px-4 py-2 rounded-full">
                  <AlertCircle className="h-5 w-5" />
                  <span>Mode hors ligne - Leçons par défaut</span>
                </div>
              )}
              
              {apiLessons && (
                <div className="flex items-center gap-2 text-kid-green bg-green-100 px-4 py-2 rounded-full">
                  <Brain className="h-5 w-5" />
                  <span>API connectée - {apiLessons.length} leçons</span>
                </div>
              )}
            </div>
          </div>
          
          {/* Grille des leçons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {lessons.map((lesson) => (
              <Card key={lesson.id} className="lesson-card overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <div className={`${getColorForCategory(lesson.category)} p-4 flex justify-center`}>
                    {getIconForCategory(lesson.category)}
                  </div>
                  <CardHeader>
                    <CardTitle className="text-kid-blue">{lesson.title}</CardTitle>
                    <CardDescription>
                      <div className="flex justify-between">
                      <Badge className={getDifficultyColor(lesson.difficulty)}>
                        {getDifficultyLabel(lesson.difficulty)}
                      </Badge>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {lesson.estimated_time} min
                      </span>
                      </div>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                  <p className="text-gray-600 text-sm">{lesson.description}</p>
                  </CardContent>
                  <CardFooter>
                    <div className="flex gap-2 w-full">
                      <Link to={`/lessons/${lesson.id}`} className="flex-1">
                        <Button variant="outline" className="w-full rounded-full">
                          Détails
                        </Button>
                      </Link>
                    <Link to={`/lessons/${lesson.id}`} className="flex-1">
                        <Button className="w-full bg-kid-blue hover:bg-blue-500 rounded-full">
                          Commencer
                        </Button>
                      </Link>
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>

          {/* Section des catégories populaires */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-kid-blue mb-6 text-center">
              Explore par catégorie
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['introduction', 'machine-learning', 'neural-networks', 'practical'].map((category) => {
                const categoryLessons = lessons.filter(l => l.category === category);
                if (categoryLessons.length === 0) return null;
                
                return (
                  <Card 
                    key={category} 
                    className="text-center p-4 cursor-pointer hover:shadow-lg transition-shadow"
                  >
                    <div className={`${getColorForCategory(category)} w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2`}>
                      {getIconForCategory(category)}
                    </div>
                    <div className="font-semibold text-gray-800">
                      {category === 'introduction' ? 'Introduction' :
                       category === 'machine-learning' ? 'Machine Learning' :
                       category === 'neural-networks' ? 'Réseaux de Neurones' :
                       'Pratique'}
                    </div>
                    <div className="text-sm text-gray-500">
                      {categoryLessons.length} leçon{categoryLessons.length > 1 ? 's' : ''}
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Lessons;
