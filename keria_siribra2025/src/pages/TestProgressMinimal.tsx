import React from 'react';
import { progressService } from '@/services/progressService';

const TestProgressMinimal: React.FC = () => {
  // Test direct du service
  const defaultProgress = progressService.getDefaultProgress();
  
  console.log('🧪 TestProgressMinimal - Rendu du composant');
  console.log('🧪 defaultProgress:', defaultProgress);
  console.log('🧪 defaultProgress.name:', defaultProgress.name);
  console.log('🧪 defaultProgress.level:', defaultProgress.level);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8">🧪 Test Progress Minimal</h1>
      
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Test du service */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">Test du service</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p><strong>Nom:</strong> {defaultProgress.name}</p>
              <p><strong>Niveau:</strong> {defaultProgress.level}</p>
              <p><strong>XP:</strong> {defaultProgress.xp}/{defaultProgress.xp_to_next_level}</p>
              <p><strong>Leçons:</strong> {defaultProgress.lessons_completed}/{defaultProgress.total_lessons}</p>
            </div>
            <div>
              <p><strong>Badges:</strong> {defaultProgress.badges.length}</p>
              <p><strong>Activités:</strong> {defaultProgress.recent_activities.length}</p>
              <p><strong>Objectifs:</strong> {defaultProgress.goals.length}</p>
              <p><strong>Achievements:</strong> {defaultProgress.achievements.length}</p>
            </div>
          </div>
        </div>

        {/* Données JSON */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">Données JSON</h2>
          <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto max-h-96">
            {JSON.stringify(defaultProgress, null, 2)}
          </pre>
        </div>

        {/* Debug info */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">Debug Info</h2>
          <div className="text-sm text-gray-600">
            <p>• Si cette page affiche les données, le service fonctionne</p>
            <p>• Si cette page ne s'affiche pas, il y a un problème avec le composant</p>
            <p>• Vérifiez la console pour les logs</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestProgressMinimal;
