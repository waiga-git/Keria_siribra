import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, CheckCircle, XCircle } from 'lucide-react';
import { mockLessonService, mockGameService } from '@/services/mockServices';

const IntegrationTest = () => {
  const [isTesting, setIsTesting] = useState(false);
  const [results, setResults] = useState<any>({});

  const runTest = async () => {
    setIsTesting(true);
    const testResults: any = {};

    try {
      // Test des leçons
      console.log('🧪 Test des services de leçons...');
      const lessons = await mockLessonService.getAllLessons();
      testResults.lessons = { success: true, count: lessons.length };
      console.log('✅ Leçons:', lessons.length);
    } catch (error) {
      testResults.lessons = { success: false, error: error.message };
      console.error('❌ Erreur leçons:', error);
    }

    try {
      // Test des jeux
      console.log('🎮 Test des services de jeux...');
      const games = await mockGameService.getAllGames();
      testResults.games = { success: true, count: games.length };
      console.log('✅ Jeux:', games.length);
    } catch (error) {
      testResults.games = { success: false, error: error.message };
      console.error('❌ Erreur jeux:', error);
    }

    setResults(testResults);
    setIsTesting(false);
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          🧪 Test d'Intégration
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button 
          onClick={runTest} 
          disabled={isTesting}
          className="w-full"
        >
          {isTesting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Test en cours...
            </>
          ) : (
            'Lancer le test'
          )}
        </Button>

        {Object.keys(results).length > 0 && (
          <div className="space-y-2">
            {Object.entries(results).map(([service, result]: [string, any]) => (
              <div key={service} className="flex items-center justify-between">
                <span className="capitalize">{service}:</span>
                {result.success ? (
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    <CheckCircle className="mr-1 h-3 w-3" />
                    {result.count} éléments
                  </Badge>
                ) : (
                  <Badge variant="destructive">
                    <XCircle className="mr-1 h-3 w-3" />
                    Erreur
                  </Badge>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default IntegrationTest;
