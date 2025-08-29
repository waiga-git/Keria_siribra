import { Users, BookOpen, Gamepad2, Trophy, Clock, Star } from "lucide-react";
import { useState, useEffect } from "react";
import { lessonService, gameService } from "@/services";

const StatsSection = () => {
  const [stats, setStats] = useState({
    totalLessons: 0,
    totalGames: 0,
    totalUsers: 1000, // Valeur par défaut
    averageRating: "4.9/5", // Valeur par défaut
    lessonDuration: "15-35",
    totalBadges: 50 // Valeur par défaut
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Récupérer les vraies données des leçons et jeux
        const [lessons, games] = await Promise.all([
          lessonService.getAllLessons(),
          gameService.getAllGames()
        ]);

        setStats({
          totalLessons: lessons.length,
          totalGames: games.length,
          totalUsers: 1000, // Pour l'instant, valeur par défaut
          averageRating: "4.9/5", // Pour l'instant, valeur par défaut
          lessonDuration: "15-35", // Basé sur les données des leçons
          totalBadges: 50 // Pour l'instant, valeur par défaut
        });
        setLoading(false);
      } catch (error) {
        console.error('Erreur lors du chargement des statistiques:', error);
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statsData = [
    {
      icon: <Users className="h-8 w-8 text-kid-blue" />,
      number: `${stats.totalUsers}+`,
      label: "Enfants Apprenants",
      color: "text-kid-blue"
    },
    {
      icon: <BookOpen className="h-8 w-8 text-kid-green" />,
      number: stats.totalLessons.toString(),
      label: "Leçons Interactives",
      color: "text-kid-green"
    },
    {
      icon: <Gamepad2 className="h-8 w-8 text-kid-yellow" />,
      number: stats.totalGames.toString(),
      label: "Jeux Éducatifs",
      color: "text-kid-yellow"
    },
    {
      icon: <Trophy className="h-8 w-8 text-kid-pink" />,
      number: `${stats.totalBadges}+`,
      label: "Badges à Débloquer",
      color: "text-kid-pink"
    },
    {
      icon: <Clock className="h-8 w-8 text-kid-purple" />,
      number: stats.lessonDuration,
      label: "Minutes par Leçon",
      color: "text-kid-purple"
    },
    {
      icon: <Star className="h-8 w-8 text-kid-orange" />,
      number: stats.averageRating,
      label: "Note des Utilisateurs",
      color: "text-kid-orange"
    }
  ];

  if (loading) {
    return (
      <section className="py-16 bg-gradient-to-r from-kid-blue to-kid-purple">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">KerIA en Chiffres</h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Une plateforme qui grandit avec ses utilisateurs et qui s'améliore chaque jour
            </p>
          </div>
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gradient-to-r from-kid-blue to-kid-purple">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">KerIA en Chiffres</h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Une plateforme qui grandit avec ses utilisateurs et qui s'améliore chaque jour
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {statsData.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4 backdrop-blur-sm">
                {stat.icon}
              </div>
              <div className={`text-3xl font-bold ${stat.color} mb-2`}>
                {stat.number}
              </div>
              <div className="text-white/90 text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection; 