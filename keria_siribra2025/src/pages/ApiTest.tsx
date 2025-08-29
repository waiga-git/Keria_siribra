import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, CheckCircle, XCircle, AlertTriangle, Info } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { 
  testBackendConnectivity, 
  testSpecificEndpoints, 
  testAuthEndpoints 
} from '@/utils/apiTest';

const ApiTest = () => {
  const [isTesting, setIsTesting] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const runConnectivityTest = async () => {
    setIsTesting(true);
    setError(null);
    setResults(null);
    
    try {
      console.log('🚀 Démarrage des tests de connectivité...');
      const result = await testBackendConnectivity();
      setResults({ type: 'connectivity', result });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsTesting(false);
    }
  };

  const runEndpointsTest = async () => {
    setIsTesting(true);
    setError(null);
    setResults(null);
    
    try {
      console.log('🔍 Test des endpoints spécifiques...');
      await testSpecificEndpoints();
      setResults({ type: 'endpoints', message: 'Test terminé, vérifiez la console' });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsTesting(false);
    }
  };

  const runAuthTest = async () => {
    setIsTesting(true);
    setError(null);
    setResults(null);
    
    try {
      console.log('🔐 Test des endpoints d\'authentification...');
      await testAuthEndpoints();
      setResults({ type: 'auth', message: 'Test terminé, vérifiez la console' });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsTesting(false);
    }
  };

  const getStatusIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'error':
        return <XCircle className="h-5 w-5 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      default:
        return <Info className="h-5 w-5 text-blue-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              🔍 Test de Connectivité API
            </h1>
            <p className="text-gray-600">
              Cette page permet de tester la connectivité avec votre backend Django et d'identifier 
              les problèmes d'intégration.
            </p>
          </div>

          {/* Configuration actuelle */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5" />
                Configuration Actuelle
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="font-medium">URL de base:</span>
                  <code className="bg-gray-100 px-2 py-1 rounded">http://127.0.0.1:8000/api</code>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Services mock:</span>
                  <Badge variant="outline">Désactivés</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Status backend:</span>
                  <Badge variant="secondary">À tester</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tests disponibles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Test de Connectivité</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Teste la connectivité de base avec le backend Django
                </p>
                <Button 
                  onClick={runConnectivityTest} 
                  disabled={isTesting}
                  className="w-full"
                >
                  {isTesting ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Test en cours...
                    </>
                  ) : (
                    'Lancer le test'
                  )}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Test des Endpoints</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Teste tous les endpoints disponibles
                </p>
                <Button 
                  onClick={runEndpointsTest} 
                  disabled={isTesting}
                  variant="outline"
                  className="w-full"
                >
                  {isTesting ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Test en cours...
                    </>
                  ) : (
                    'Tester endpoints'
                  )}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Test d'Authentification</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Teste les endpoints d'auth avec des données d'exemple
                </p>
                <Button 
                  onClick={runAuthTest} 
                  disabled={isTesting}
                  variant="outline"
                  className="w-full"
                >
                  {isTesting ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Test en cours...
                    </>
                  ) : (
                    'Tester auth'
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Résultats */}
          {error && (
            <Alert className="mb-6">
              <XCircle className="h-4 w-4" />
              <AlertDescription>
                <strong>Erreur:</strong> {error}
              </AlertDescription>
            </Alert>
          )}

          {results && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {getStatusIcon(results.type === 'connectivity' && results.result ? 'success' : 'warning')}
                  Résultats du Test
                </CardTitle>
              </CardHeader>
              <CardContent>
                {results.type === 'connectivity' ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Status:</span>
                      {results.result ? (
                        <Badge variant="default" className="bg-green-100 text-green-800">
                          Connectivité OK
                        </Badge>
                      ) : (
                        <Badge variant="destructive">
                          Problème de connectivité
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">
                      {results.result 
                        ? 'Le backend Django est accessible. Vérifiez la console pour plus de détails.'
                        : 'Impossible de se connecter au backend. Vérifiez que Django est démarré sur le port 8000.'
                      }
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">{results.message}</p>
                    <p className="text-xs text-gray-500">
                      Ouvrez la console du navigateur (F12) pour voir les résultats détaillés.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Instructions de dépannage */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-yellow-500" />
                Dépannage
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-sm">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Si le backend n'est pas accessible:</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-600 ml-4">
                    <li>Vérifiez que Django est démarré: <code className="bg-gray-100 px-1">python manage.py runserver</code></li>
                    <li>Vérifiez le port: <code className="bg-gray-100 px-1">http://127.0.0.1:8000</code></li>
                    <li>Vérifiez que l'API est accessible: <code className="bg-gray-100 px-1">http://127.0.0.1:8000/api/</code></li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Si les endpoints ne correspondent pas:</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-600 ml-4">
                    <li>Vérifiez les URLs dans <code className="bg-gray-100 px-1">src/lib/api.ts</code></li>
                    <li>Vérifiez les endpoints dans <code className="bg-gray-100 px-1">src/services/*.ts</code></li>
                    <li>Adaptez les services aux vrais endpoints de votre backend Django</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Pour utiliser les données mock temporairement:</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-600 ml-4">
                    <li>Changez <code className="bg-gray-100 px-1">USE_MOCK_SERVICES: true</code> dans <code className="bg-gray-100 px-1">src/config/services.ts</code></li>
                    <li>Redémarrez l'application</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ApiTest;
