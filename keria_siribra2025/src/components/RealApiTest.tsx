import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, CheckCircle, XCircle, Globe } from 'lucide-react';
import api from '@/lib/api';

const RealApiTest = () => {
  const [isTesting, setIsTesting] = useState(false);
  const [results, setResults] = useState<any>({});

  const testBackendConnectivity = async () => {
    setIsTesting(true);
    const testResults: any = {};

    try {
      // Test de connectivité de base
      console.log('🌐 Test de connectivité backend...');
      const response = await api.get('/health/');
      testResults.connectivity = { success: true, status: response.status };
      console.log('✅ Backend accessible:', response.status);
    } catch (error: any) {
      testResults.connectivity = { success: false, error: error.message };
      console.error('❌ Erreur connectivité:', error);
    }

    try {
      // Test des leçons
      console.log('📚 Test des leçons...');
      const response = await api.get('/lecon/lessons/');
      testResults.lessons = { success: true, count: response.data?.length || 0 };
      console.log('✅ Leçons récupérées:', response.data?.length || 0);
    } catch (error: any) {
      testResults.lessons = { success: false, error: error.message };
      console.error('❌ Erreur leçons:', error);
    }

    try {
      // Test des jeux
      console.log('🎮 Test des jeux...');
      const response = await api.get('/jeux/games/');
      testResults.games = { success: true, count: response.data?.length || 0 };
      console.log('✅ Jeux récupérés:', response.data?.length || 0);
    } catch (error: any) {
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
          <Globe className="h-5 w-5" />
          Test API Réelle
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button 
          onClick={testBackendConnectivity} 
          disabled={isTesting}
          className="w-full"
        >
          {isTesting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Test en cours...
            </>
          ) : (
            'Tester le Backend'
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
                    {result.count !== undefined ? `${result.count} éléments` : 'OK'}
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

export default RealApiTest;
