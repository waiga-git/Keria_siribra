import { Bot } from "lucide-react";
import logoImage from '../assets/kerIA.png';

const Footer = () => {
  return (
    <footer className="bg-white mt-12 py-6 rounded-t-3xl border-t-4 border-kid-blue">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <img 
              src={logoImage} 
              alt="Kër IAAAA Logo" 
              className="h-8 w-8 animate-bounce-light" 
            />
            <span className="text-xl font-bold text-kid-blue">Kër IA</span>
          </div>
          
          <div className="text-center md:text-right text-sm text-gray-600">
            <p>© 2025 Kër IA - Apprentissage ludique de l'IA pour les enfants</p>
            <p className="mt-1">Conçu avec ❤️ pour les petits génies</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
