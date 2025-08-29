import { useEffect } from 'react';
import { progressService } from '@/services/progressService';

interface ProgressTrackerProps {
  lessonName?: string;
  gameName?: string;
  score?: number;
  timeSpent?: number;
  onProgressUpdate?: () => void;
}

/**
 * Composant pour tracker automatiquement les progrès depuis les pages de leçons et de jeux
 * 
 * Utilisation dans une page de leçon :
 * <ProgressTracker lessonName="Qu'est-ce que l'IA ?" score={8} timeSpent={20} />
 * 
 * Utilisation dans une page de jeu :
 * <ProgressTracker gameName="Mémoire des Robots" score={15} timeSpent={10} />
 */
export const ProgressTracker: React.FC<ProgressTrackerProps> = ({
  lessonName,
  gameName,
  score,
  timeSpent = 15,
  onProgressUpdate
}) => {
  useEffect(() => {
    if (lessonName && score !== undefined) {
      // Enregistrer la progression de la leçon
      const updatedProgress = progressService.completeLesson(lessonName, score, timeSpent);
      
      // Notifier le composant parent si nécessaire
      if (onProgressUpdate) {
        onProgressUpdate();
      }

      // Afficher une notification de succès
      console.log(`🎉 Leçon "${lessonName}" terminée ! Score: ${score}/10, XP gagné: ${score * 10}`);
    }

    if (gameName && score !== undefined) {
      // Enregistrer la progression du jeu
      const updatedProgress = progressService.completeGame(gameName, score, timeSpent);
      
      // Notifier le composant parent si nécessaire
      if (onProgressUpdate) {
        onProgressUpdate();
      }

      // Afficher une notification de succès
      console.log(`🎮 Jeu "${gameName}" terminé ! Score: ${score}/20, XP gagné: ${score * 2}`);
    }
  }, [lessonName, gameName, score, timeSpent, onProgressUpdate]);

  // Ce composant ne rend rien visuellement
  return null;
};

/**
 * Hook pour utiliser facilement le service de progrès
 */
export const useProgress = () => {
  const completeLesson = (lessonName: string, score: number, timeSpent: number = 15) => {
    return progressService.completeLesson(lessonName, score, timeSpent);
  };

  const completeGame = (gameName: string, score: number, timeSpent: number = 10) => {
    return progressService.completeGame(gameName, score, timeSpent);
  };

  const addBadge = (badge: { id: number; name: string; icon: string; description: string }) => {
    return progressService.addBadge(badge);
  };

  const getUserProgress = () => {
    return progressService.getUserProgress();
  };

  return {
    completeLesson,
    completeGame,
    addBadge,
    getUserProgress
  };
};
