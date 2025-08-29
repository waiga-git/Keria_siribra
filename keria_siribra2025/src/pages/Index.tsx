import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import FeaturedLessons from "@/components/FeaturedLessons";
import FeaturedGames from "@/components/FeaturedGames";
import TestimonialSection from "@/components/TestimonialSection";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <FeaturedLessons />
        <FeaturedGames />
        <TestimonialSection />
        
        {/* Test simple */}
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-4xl font-bold text-kid-blue mb-6">
            🎉 KërIA - Test Simple
          </h1>
          <p className="text-xl text-gray-700 mb-8">
            Si vous voyez ce message, la page fonctionne !
          </p>
          <div className="bg-kid-yellow p-8 rounded-3xl">
            <h2 className="text-2xl font-bold text-kid-blue mb-4">
              🚀 Application Fonctionnelle !
            </h2>
            <p className="text-lg text-gray-700">
              Tous les composants de la page d'accueil fonctionnent maintenant !
            </p>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
