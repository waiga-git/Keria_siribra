import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { progressService, UserProgress } from '@/services/progressService';
import { useAuth } from './AuthContext';

interface ProgressContextType {
  userProgress: UserProgress | null;
  loading: boolean;
  error: string | null;
  updateProgress: (progress: Partial<UserProgress>) => Promise<void>;
  refreshProgress: () => Promise<void>;
  completeLesson: (lessonName: string, score: number, timeSpent?: number) => Promise<UserProgress | null>;
  completeGame: (gameName: string, score: number, timeSpent?: number) => Promise<void>;
  addBadge: (badge: { id: number; name: string; icon: string; description: string; unlocked_at: string }) => Promise<void>;
  resetProgress: () => Promise<void>;
  // Nouvelles fonctions pour le suivi automatique
  startLesson: (lessonId: number, lessonName: string) => Promise<void>;
  startQuiz: (lessonId: number, lessonName: string) => Promise<void>;
  startExercise: (lessonId: number, lessonName: string) => Promise<void>;
  startGame: (lessonId: number, gameName: string, gameType: string) => Promise<void>;
  updateTimeSpent: (lessonId: number, timeSpent: number) => Promise<void>;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const { user, isAuthenticated } = useAuth();
  const [userProgress, setUserProgress] = useState<UserProgress | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Charger la progression quand l'utilisateur change
  useEffect(() => {
    console.log('🔄 ProgressContext useEffect - isAuthenticated:', isAuthenticated, 'user:', user);
    
    // Toujours charger les données par défaut d'abord
    const defaultProgress = progressService.getDefaultProgress();
    console.log('📊 Données par défaut chargées:', defaultProgress);
    setUserProgress(defaultProgress);
    setLoading(false);
    
    // Toujours essayer de charger depuis l'API (le backend gère les utilisateurs par défaut)
    console.log('🌐 Tentative de chargement des données API...');
    loadProgress();
  }, []); // Charger seulement au premier rendu

  const loadProgress = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('🔄 ProgressContext.loadProgress() - Début chargement API...');
      
      const progress = await progressService.getUserProgress();
      console.log('📡 ProgressContext.loadProgress() - Réponse reçue:', progress);
      
      // Si l'API retourne des données valides, les utiliser
      if (progress && progress.id !== 0) {
        setUserProgress(progress);
        console.log('✅ ProgressContext.loadProgress() - Données API appliquées:', {
          id: progress.id,
          level: progress.level,
          xp: progress.xp,
          lessons: progress.lessons_completed
        });
      } else {
        // Sinon, garder les données par défaut
        console.log('⚠️ ProgressContext.loadProgress() - API retourne des données vides (id=0), garde données par défaut');
      }
    } catch (err) {
      console.error('❌ ProgressContext.loadProgress() - Erreur:', err);
      setError('Impossible de charger la progression depuis l\'API, utilisation des données par défaut');
      // Garder les données par défaut déjà chargées
    } finally {
      setLoading(false);
      console.log('🏁 ProgressContext.loadProgress() - Fin du chargement');
    }
  };

  const updateProgress = async (progressData: Partial<UserProgress>) => {
    if (!userProgress) return;
    
    try {
      setError(null);
      const updatedProgress = await progressService.updateProgress(progressData);
      setUserProgress(updatedProgress);
    } catch (err) {
      console.error('Erreur lors de la mise à jour:', err);
      setError('Impossible de mettre à jour la progression');
    }
  };

  const refreshProgress = async () => {
    console.log('🔄 Actualisation de la progression demandée...');
    try {
      await loadProgress();
      console.log('✅ Progression actualisée avec succès');
    } catch (error) {
      console.error('❌ Erreur lors de l\'actualisation de la progression:', error);
    }
  };

  const completeLesson = async (lessonName: string, score: number, timeSpent: number = 15) => {
    if (!userProgress) return null;
    
    try {
      setError(null);
      const updatedProgress = await progressService.completeLesson(lessonName, score, timeSpent);
      setUserProgress(updatedProgress);
      return updatedProgress; // Retourner la réponse pour que LessonDetail puisse l'utiliser
    } catch (err) {
      console.error('Erreur lors de la completion de la leçon:', err);
      setError('Impossible d\'enregistrer la completion de la leçon');
      throw err; // Propager l'erreur
    }
  };

  const completeGame = async (gameName: string, score: number, timeSpent: number = 10) => {
    if (!userProgress) return;
    
    try {
      setError(null);
      const updatedProgress = await progressService.completeGame(gameName, score, timeSpent);
      setUserProgress(updatedProgress);
    } catch (err) {
      console.error('Erreur lors de la completion du jeu:', err);
      setError('Impossible d\'enregistrer la completion du jeu');
    }
  };

  const addBadge = async (badge: { id: number; name: string; icon: string; description: string; unlocked_at: string }) => {
    if (!userProgress) return;
    
    try {
      setError(null);
      const newBadge = {
        ...badge,
        unlocked_at: new Date().toISOString()
      };
      const updatedProgress = await progressService.updateProgress({
        badges: [...userProgress.badges, newBadge]
      });
      setUserProgress(updatedProgress);
    } catch (err) {
      console.error('Erreur lors de l\'ajout du badge:', err);
      setError('Impossible d\'ajouter le badge');
    }
  };

  // Nouvelles fonctions pour le suivi automatique
  const startLesson = async (lessonId: number, lessonName: string) => {
    if (!userProgress) return;
    
    try {
      setError(null);
      console.log(`🚀 Début de la leçon: ${lessonName} (ID: ${lessonId})`);
      
      // Ajouter l'activité récente
      const newActivity = {
        id: Date.now(),
        name: `A commencé la leçon: ${lessonName}`,
        type: 'lesson' as const,
        score: 0,
        xp: 0,
        date: new Date().toISOString()
      };
      
      // Note: On ne fait plus updateProgress ici car complete-lesson gère déjà les activités récentes
      console.log('📝 Activité enregistrée localement (sera synchronisée par complete-lesson)');
      
      // Démarrer le chronomètre pour cette leçon
      localStorage.setItem(`lesson_${lessonId}_start_time`, Date.now().toString());
      
    } catch (err) {
      console.error('Erreur lors du démarrage de la leçon:', err);
      setError('Impossible d\'enregistrer le début de la leçon');
    }
  };

  const startQuiz = async (lessonId: number, lessonName: string) => {
    if (!userProgress) return;
    
    try {
      setError(null);
      console.log(`🧠 Début du quiz pour: ${lessonName} (ID: ${lessonId})`);
      
      // Ajouter l'activité récente
      const newActivity = {
        id: Date.now(),
        name: `A commencé le quiz: ${lessonName}`,
        type: 'lesson' as const,
        score: 0,
        xp: 0,
        date: new Date().toISOString()
      };
      
      // Note: On ne fait plus updateProgress ici car complete-lesson gère déjà les activités récentes
      console.log('📝 Activité Quiz enregistrée localement');
      
    } catch (err) {
      console.error('Erreur lors du démarrage du quiz:', err);
      setError('Impossible d\'enregistrer le début du quiz');
    }
  };

  const startExercise = async (lessonId: number, lessonName: string) => {
    if (!userProgress) return;
    
    try {
      setError(null);
      console.log(`💪 Début de l'exercice pour: ${lessonName} (ID: ${lessonId})`);
      
      // Ajouter l'activité récente
      const newActivity = {
        id: Date.now(),
        name: `A commencé l'exercice: ${lessonName}`,
        type: 'lesson' as const,
        score: 0,
        xp: 0,
        date: new Date().toISOString()
      };
      
      // Note: On ne fait plus updateProgress ici car complete-lesson gère déjà les activités récentes
      console.log('📝 Activité Quiz enregistrée localement');
      
    } catch (err) {
      console.error('Erreur lors du démarrage de l\'exercice:', err);
      setError('Impossible d\'enregistrer le début de l\'exercice');
    }
  };

  const startGame = async (lessonId: number, gameName: string, gameType: string) => {
    if (!userProgress) return;
    
    try {
      setError(null);
      console.log(`🎮 Début du jeu: ${gameName} (Type: ${gameType}) pour la leçon ${lessonId}`);
      
      // Ajouter l'activité récente
      const newActivity = {
        id: Date.now(),
        name: `A commencé le jeu: ${gameName}`,
        type: 'game' as const,
        score: 0,
        xp: 0,
        date: new Date().toISOString()
      };
      
      // Note: On ne fait plus updateProgress ici car complete-lesson gère déjà les activités récentes
      console.log('📝 Activité Quiz enregistrée localement');
      
      // Démarrer le chronomètre pour ce jeu
      localStorage.setItem(`game_${lessonId}_${gameType}_start_time`, Date.now().toString());
      
    } catch (err) {
      console.error('Erreur lors du démarrage du jeu:', err);
      setError('Impossible d\'enregistrer le début du jeu');
    }
  };

  const updateTimeSpent = async (lessonId: number, timeSpent: number) => {
    if (!userProgress) return;
    
    try {
      setError(null);
      console.log(`⏰ Mise à jour du temps passé pour la leçon ${lessonId}: ${timeSpent} minutes`);
      
      // Mettre à jour le temps total passé
      const newTotalTime = userProgress.time_spent + timeSpent;
      // Note: On ne fait plus updateProgress ici car complete-lesson gère déjà le temps passé
      console.log('⏰ Temps passé sera synchronisé par complete-lesson');
      
    } catch (err) {
      console.error('Erreur lors de la mise à jour du temps:', err);
      setError('Impossible de mettre à jour le temps passé');
    }
  };

  const resetProgress = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('🗑️ Remise à zéro de la progression...');
      
      const resetData = await progressService.resetProgress();
      setUserProgress(resetData);
      console.log('✅ Progression remise à zéro avec succès');
    } catch (err) {
      console.error('❌ Erreur lors de la remise à zéro:', err);
      setError('Impossible de remettre à zéro la progression');
    } finally {
      setLoading(false);
    }
  };

  const value: ProgressContextType = {
    userProgress,
    loading,
    error,
    updateProgress,
    refreshProgress,
    completeLesson,
    completeGame,
    addBadge,
    resetProgress,
    startLesson,
    startQuiz,
    startExercise,
    startGame,
    updateTimeSpent,
  };

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
}
