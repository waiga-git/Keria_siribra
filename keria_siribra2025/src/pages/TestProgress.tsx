import React from 'react';
import { useProgress } from '@/contexts/ProgressContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const TestProgress = () => {
  const { userProgress, loading, error, refreshProgress } = useProgress();
  const { user, isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">🧪 Test du Contexte Progress</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* État du contexte */}
          <Card>
            <CardHeader>
              <CardTitle>État du Contexte</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p><strong>Loading:</strong> {loading ? '🔄 Oui' : '✅ Non'}</p>
                <p><strong>Error:</strong> {error || '❌ Aucune erreur'}</p>
                <p><strong>Authentifié:</strong> {isAuthenticated ? '✅ Oui' : '❌ Non'}</p>
                <p><strong>Utilisateur:</strong> {user ? user.username : 'Aucun'}</p>
                <p><strong>userProgress:</strong> {userProgress ? '✅ Présent' : '❌ Absent'}</p>
              </div>
            </CardContent>
          </Card>

          {/* Données de progression */}
          <Card>
            <CardHeader>
              <CardTitle>Données de Progression</CardTitle>
            </CardHeader>
            <CardContent>
              {userProgress ? (
                <div className="space-y-2">
                  <p><strong>Nom:</strong> {userProgress.name}</p>
                  <p><strong>Niveau:</strong> {userProgress.level}</p>
                  <p><strong>XP:</strong> {userProgress.xp}/{userProgress.xp_to_next_level}</p>
                  <p><strong>Streak:</strong> {userProgress.streak} jours</p>
                  <p><strong>Leçons:</strong> {userProgress.lessons_completed}/{userProgress.total_lessons}</p>
                  <p><strong>Temps:</strong> {userProgress.time_spent} minutes</p>
                  <p><strong>Badges:</strong> {userProgress.badges.length}</p>
                  <p><strong>Activités:</strong> {userProgress.recent_activities.length}</p>
                  <p><strong>Objectifs:</strong> {userProgress.goals.length}</p>
                  <p><strong>Achievements:</strong> {userProgress.achievements.length}</p>
                </div>
              ) : (
                <p className="text-red-500">❌ Aucune donnée de progression</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Actions de test */}
        <div className="text-center space-y-4">
          <Button onClick={refreshProgress} className="bg-blue-500 hover:bg-blue-600">
            🔄 Actualiser la progression
          </Button>
          
          <div className="p-4 bg-gray-200 rounded-lg">
            <h3 className="font-bold mb-2">Instructions de test:</h3>
            <ol className="text-left list-decimal list-inside space-y-1">
              <li>Vérifie que "userProgress" est présent dans l'état du contexte</li>
              <li>Vérifie que les données de progression s'affichent</li>
              <li>Clique sur "Actualiser la progression"</li>
              <li>Vérifie que les données se rechargent</li>
            </ol>
          </div>
        </div>

        {/* Debug complet */}
        {userProgress && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Debug Complet (JSON)</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-auto text-xs">
                {JSON.stringify(userProgress, null, 2)}
              </pre>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default TestProgress;
