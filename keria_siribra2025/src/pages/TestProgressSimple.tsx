import React from 'react';
import { useProgress } from '@/contexts/ProgressContext';
import { useAuth } from '@/contexts/AuthContext';

const TestProgressSimple: React.FC = () => {
  const { userProgress, loading, error, refreshProgress } = useProgress();
  const { user, isAuthenticated } = useAuth();

  console.log('🧪 TestProgressSimple - Rendu du composant');
  console.log('🧪 userProgress:', userProgress);
  console.log('🧪 loading:', loading);
  console.log('🧪 error:', error);
  console.log('🧪 isAuthenticated:', isAuthenticated);
  console.log('🧪 user:', user);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8">🧪 Test Progress Simple</h1>
      
      <div className="max-w-4xl mx-auto space-y-6">
        {/* État du contexte */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">État du contexte</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p><strong>Loading:</strong> {loading ? '🔄 Oui' : '✅ Non'}</p>
              <p><strong>Error:</strong> {error ? `❌ ${error}` : '✅ Aucune'}</p>
              <p><strong>Authentifié:</strong> {isAuthenticated ? '🔐 Oui' : '👤 Non'}</p>
              <p><strong>User:</strong> {user ? user.username : 'Aucun'}</p>
            </div>
            <div>
              <p><strong>userProgress existe:</strong> {userProgress ? '✅ Oui' : '❌ Non'}</p>
              {userProgress && (
                <>
                  <p><strong>ID:</strong> {userProgress.id}</p>
                  <p><strong>Nom:</strong> {userProgress.name}</p>
                  <p><strong>Niveau:</strong> {userProgress.level}</p>
                  <p><strong>XP:</strong> {userProgress.xp}/{userProgress.xp_to_next_level}</p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Données complètes */}
        {userProgress && (
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold mb-4">Données complètes</h2>
            <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto">
              {JSON.stringify(userProgress, null, 2)}
            </pre>
          </div>
        )}

        {/* Boutons de test */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">Actions de test</h2>
          <div className="space-x-4">
            <button 
              onClick={refreshProgress}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
            >
              🔄 Actualiser la progression
            </button>
            <button 
              onClick={() => console.log('🧪 userProgress actuel:', userProgress)}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
            >
              📊 Log userProgress
            </button>
          </div>
        </div>

        {/* Debug info */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">Debug Info</h2>
          <div className="text-sm text-gray-600">
            <p>• Vérifiez la console pour les logs détaillés</p>
            <p>• Si userProgress est null, le problème vient du ProgressContext</p>
            <p>• Si userProgress existe mais la page ne s'affiche pas, le problème vient du rendu</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestProgressSimple;
